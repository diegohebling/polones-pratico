import { describe, expect, it } from "vitest";

import { handleAuthRequest, stripePaidForEmail, type D1Like } from "@/lib/auth-server";

// D1 falso em memória, só o suficiente para as consultas do auth.
function fakeDb(): D1Like {
  return fakeDbImpl() as unknown as D1Like;
}
function fakeDbImpl() {
  const users = new Map<string, Record<string, unknown>>();
  const sessions = new Map<string, Record<string, unknown>>();
  return {
    prepare(sql: string) {
      return {
        bind(...v: unknown[]) {
          return {
            async first() {
              if (sql.includes("FROM sessions")) {
                const s = sessions.get(String(v[0]));
                if (!s || Number(s['expires_at']) <= Number(v[1])) return null;
                return [...users.values()].find((u) => u['id'] === s['user_id']) ?? null;
              }
              if (sql.includes("FROM users")) {
                return users.get(String(v[0])) ?? null;
              }
              return null;
            },
            async run() {
              if (sql.startsWith("INSERT INTO users")) {
                users.set(String(v[1]), {
                  id: v[0], email: v[1], pass_hash: v[2], salt: v[3],
                  recovery_hash: v[4], premium: 0,
                });
              } else if (sql.startsWith("INSERT INTO sessions")) {
                sessions.set(String(v[0]), { user_id: v[1], expires_at: v[2] });
              } else if (sql.startsWith("DELETE FROM sessions WHERE token_hash")) {
                sessions.delete(String(v[0]));
              } else if (sql.startsWith("DELETE FROM sessions WHERE user_id")) {
                for (const [k, s] of sessions) if (s['user_id'] === v[0]) sessions.delete(k);
              } else if (sql.includes("SET premium = 1")) {
                for (const u of users.values()) if (u['id'] === v[0]) u['premium'] = 1;
              } else if (sql.includes("SET pass_hash")) {
                for (const u of users.values())
                  if (u['id'] === v[3]) Object.assign(u, { pass_hash: v[0], salt: v[1], recovery_hash: v[2] });
              }
              return {};
            },
          };
        },
      };
    },
  };
}

function req(action: string, body?: unknown, cookie?: string) {
  return new Request(`https://polonespratico.pl/api/auth/${action}`, {
    method: body ? "POST" : "GET",
    headers: { "content-type": "application/json", ...(cookie ? { cookie } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}

describe("contas", () => {
  it("cadastra, entra, reconhece sessão e recupera senha", async () => {
    const env = { DB: fakeDb() };
    const reg = await handleAuthRequest(
      req("register", { email: "Ana@Exemplo.com", password: "senha-forte-1" }),
      env,
    );
    expect(reg.status).toBe(201);
    const cookie = reg.headers.get("set-cookie")!.split(";")[0];
    const regBody = await reg.json();
    expect(regBody.user).toEqual({ email: "ana@exemplo.com", premium: false });
    expect(regBody.recoveryCode).toBeTruthy();

    const me = await handleAuthRequest(req("me", undefined, cookie), env);
    expect((await me.json()).user.email).toBe("ana@exemplo.com");

    const dup = await handleAuthRequest(
      req("register", { email: "ana@exemplo.com", password: "outra-senha-1" }),
      env,
    );
    expect(dup.status).toBe(409);

    const bad = await handleAuthRequest(
      req("login", { email: "ana@exemplo.com", password: "errada-123" }),
      env,
    );
    expect(bad.status).toBe(401);

    const reset = await handleAuthRequest(
      req("reset", {
        email: "ana@exemplo.com",
        recoveryCode: regBody.recoveryCode,
        password: "nova-senha-2",
      }),
      env,
    );
    expect(reset.status).toBe(200);

    const login = await handleAuthRequest(
      req("login", { email: "ana@exemplo.com", password: "nova-senha-2" }),
      env,
    );
    expect(login.status).toBe(200);
  });

  it("claim sem chave Stripe responde sem-config, sem liberar Premium", async () => {
    const env = { DB: fakeDb() };
    const reg = await handleAuthRequest(
      req("register", { email: "bob@exemplo.com", password: "senha-forte-1" }),
      env,
    );
    const cookie = reg.headers.get("set-cookie")!.split(";")[0];
    const claim = await handleAuthRequest(req("claim-premium", {}, cookie), env);
    expect(claim.status).toBe(501);
    expect((await claim.json()).claimed).toBe(false);
  });

  it("stripePaidForEmail só aceita 29 zł pago no mesmo e-mail", async () => {
    const fakeFetch = async () =>
      new Response(
        JSON.stringify({
          data: [
            { payment_status: "paid", amount_total: 2900, currency: "pln", customer_details: { email: "Ana@Exemplo.com" } },
            { payment_status: "unpaid", amount_total: 2900, currency: "pln", customer_details: { email: "bob@exemplo.com" } },
          ],
        }),
        { status: 200 },
      );
    expect(await stripePaidForEmail("sk_test", "ana@exemplo.com", fakeFetch as typeof fetch)).toBe(true);
    expect(await stripePaidForEmail("sk_test", "bob@exemplo.com", fakeFetch as typeof fetch)).toBe(false);
  });
});
