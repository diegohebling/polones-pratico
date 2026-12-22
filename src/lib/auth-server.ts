// Login por e-mail + senha, Premium preso à conta.
// Roda só no servidor (Cloudflare Pages + D1, planos grátis).
// Sem serviço de e-mail: a recuperação usa um código mostrado uma vez no cadastro.

export interface D1Like {
  prepare(sql: string): {
    bind(...values: unknown[]): {
      first<T = Record<string, unknown>>(): Promise<T | null>;
      run(): Promise<unknown>;
    };
  };
}

export interface AuthEnv {
  DB?: D1Like;
  STRIPE_SECRET_KEY?: string;
}

interface UserRow {
  id: string;
  email: string;
  pass_hash: string;
  salt: string;
  recovery_hash: string;
  premium: number;
}

const SESSION_DAYS = 90;
const COOKIE = "pp_session";
const enc = new TextEncoder();

function b64(bytes: Uint8Array): string {
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function randomToken(bytes = 32): string {
  return b64(crypto.getRandomValues(new Uint8Array(bytes)));
}

async function sha256(text: string): Promise<string> {
  return b64(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(text))));
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100_000 },
    key,
    256,
  );
  return b64(new Uint8Array(bits));
}

function normalizeEmail(email: unknown): string | null {
  if (typeof email !== "string") return null;
  const e = email.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254 ? e : null;
}

function json(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...extraHeaders },
  });
}

function sessionCookie(token: string): string {
  return `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`;
}

async function createSession(db: D1Like, userId: string): Promise<string> {
  const token = randomToken();
  await db
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .bind(await sha256(token), userId, Date.now() + SESSION_DAYS * 86400_000)
    .run();
  return token;
}

export async function currentUser(db: D1Like, request: Request): Promise<UserRow | null> {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!match) return null;
  const row = await db
    .prepare(
      "SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?",
    )
    .bind(await sha256(match[1] ?? ""), Date.now())
    .first<UserRow>();
  return row ?? null;
}

function publicUser(u: UserRow) {
  return { email: u.email, premium: u.premium === 1 };
}

/**
 * Confere na Stripe se o e-mail pagou o Premium (29 zł = 2900, PLN).
 * Exige STRIPE_SECRET_KEY no servidor; sem ela, devolve "sem-config".
 */
export async function stripePaidForEmail(
  secretKey: string,
  email: string,
  fetchFn: typeof fetch = fetch,
): Promise<boolean> {
  const res = await fetchFn(
    "https://api.stripe.com/v1/checkout/sessions?limit=100&status=complete",
    { headers: { authorization: `Bearer ${secretKey}` } },
  );
  if (!res.ok) throw new Error(`stripe ${res.status}`);
  const data = (await res.json()) as {
    data?: Array<{
      payment_status?: string;
      amount_total?: number;
      currency?: string;
      customer_details?: { email?: string | null };
      customer_email?: string | null;
    }>;
  };
  return (data.data ?? []).some(
    (s) =>
      s.payment_status === "paid" &&
      s.amount_total === 2900 &&
      s.currency === "pln" &&
      (s.customer_details?.email ?? s.customer_email ?? "").toLowerCase() === email,
  );
}

export async function handleAuthRequest(request: Request, env: AuthEnv): Promise<Response> {
  const url = new URL(request.url);
  const action = url.pathname.replace("/api/auth/", "");
  if (!env.DB) return json({ error: "contas-indisponiveis" }, 503);
  const db = env.DB;

  if (action === "me" && request.method === "GET") {
    const user = await currentUser(db, request);
    return json({ user: user ? publicUser(user) : null });
  }

  if (request.method !== "POST") return json({ error: "metodo" }, 405);
  let body: { email?: unknown; password?: unknown; recoveryCode?: unknown } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ error: "json" }, 400);
  }

  if (action === "logout") {
    const cookie = request.headers.get("cookie") ?? "";
    const match = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
    if (match) {
      await db
        .prepare("DELETE FROM sessions WHERE token_hash = ?")
        .bind(await sha256(match[1] ?? ""))
        .run();
    }
    return json({ ok: true }, 200, {
      "set-cookie": `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
    });
  }

  if (action === "claim-premium") {
    const user = await currentUser(db, request);
    if (!user) return json({ error: "sem-login" }, 401);
    if (user.premium === 1) return json({ user: publicUser(user), claimed: true });
    if (!env.STRIPE_SECRET_KEY) return json({ error: "sem-config", claimed: false }, 501);
    const paid = await stripePaidForEmail(env.STRIPE_SECRET_KEY, user.email);
    if (!paid) return json({ user: publicUser(user), claimed: false });
    await db
      .prepare("UPDATE users SET premium = 1, premium_source = 'stripe' WHERE id = ?")
      .bind(user.id)
      .run();
    return json({ user: { email: user.email, premium: true }, claimed: true });
  }

  const email = normalizeEmail(body.email);
  if (!email) return json({ error: "email-invalido" }, 400);

  if (action === "register") {
    const password = typeof body.password === "string" ? body.password : "";
    if (password.length < 8) return json({ error: "senha-curta" }, 400);
    const existing = await db
      .prepare("SELECT id FROM users WHERE email = ?")
      .bind(email)
      .first();
    if (existing) return json({ error: "email-ja-cadastrado" }, 409);
    const salt = randomToken(16);
    const recoveryCode = randomToken(9).toUpperCase();
    const id = crypto.randomUUID();
    await db
      .prepare(
        "INSERT INTO users (id, email, pass_hash, salt, recovery_hash, premium, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)",
      )
      .bind(
        id,
        email,
        await hashPassword(password, salt),
        salt,
        await sha256(recoveryCode),
        Date.now(),
      )
      .run();
    const token = await createSession(db, id);
    return json(
      { user: { email, premium: false }, recoveryCode },
      201,
      { "set-cookie": sessionCookie(token) },
    );
  }

  if (action === "login") {
    const password = typeof body.password === "string" ? body.password : "";
    const user = await db
      .prepare("SELECT * FROM users WHERE email = ?")
      .bind(email)
      .first<UserRow>();
    if (!user || (await hashPassword(password, user.salt)) !== user.pass_hash) {
      return json({ error: "credenciais" }, 401);
    }
    const token = await createSession(db, user.id);
    return json({ user: publicUser(user) }, 200, { "set-cookie": sessionCookie(token) });
  }

  if (action === "reset") {
    const code = typeof body.recoveryCode === "string" ? body.recoveryCode.trim().toUpperCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (password.length < 8) return json({ error: "senha-curta" }, 400);
    const user = await db
      .prepare("SELECT * FROM users WHERE email = ?")
      .bind(email)
      .first<UserRow>();
    if (!user || (await sha256(code)) !== user.recovery_hash) {
      return json({ error: "codigo" }, 401);
    }
    const salt = randomToken(16);
    const recoveryCode = randomToken(9).toUpperCase();
    await db
      .prepare("UPDATE users SET pass_hash = ?, salt = ?, recovery_hash = ? WHERE id = ?")
      .bind(await hashPassword(password, salt), salt, await sha256(recoveryCode), user.id)
      .run();
    await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
    const token = await createSession(db, user.id);
    return json({ user: publicUser(user), recoveryCode }, 200, {
      "set-cookie": sessionCookie(token),
    });
  }

  return json({ error: "rota" }, 404);
}
