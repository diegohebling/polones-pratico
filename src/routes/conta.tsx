import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, KeyRound, LogOut, UserRound } from "lucide-react";
import { useState } from "react";

import {
  claimPremium,
  login,
  logout,
  register,
  resetPassword,
  useAccount,
} from "@/lib/account";
import { PREMIUM_BUY_URL, usePremium } from "@/lib/premium";

const description =
  "Entre com seu e-mail para guardar o Premium do Polonês Prático na sua conta e usar em qualquer aparelho.";

export const Route = createFileRoute("/conta")({
  head: () => ({
    meta: [
      { title: "Minha conta — Polonês Prático" },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ContaPage,
});

const ERROS: Record<string, string> = {
  "email-invalido": "Confira o e-mail digitado.",
  "senha-curta": "A senha precisa de pelo menos 8 caracteres.",
  "email-ja-cadastrado": "Este e-mail já tem conta. Entre com sua senha.",
  credenciais: "E-mail ou senha não conferem.",
  codigo: "Código de recuperação não confere.",
  "sem-config":
    "A conferência automática do pagamento ainda está sendo ligada. Seu Premium neste aparelho continua valendo.",
  "contas-indisponiveis": "Contas temporariamente indisponíveis. Tente de novo em instantes.",
};

function ContaPage() {
  const account = useAccount();
  const premiumLocal = usePremium();
  const [modo, setModo] = useState<"entrar" | "criar" | "recuperar">("entrar");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [novoCodigo, setNovoCodigo] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErro(null);
    setAviso(null);
    try {
      if (modo === "criar") {
        const data = await register(email, password);
        setNovoCodigo(String(data.recoveryCode ?? ""));
      } else if (modo === "recuperar") {
        const data = await resetPassword(email, recoveryCode, password);
        setNovoCodigo(String(data.recoveryCode ?? ""));
      } else {
        await login(email, password);
      }
    } catch (err) {
      const code = err instanceof Error ? err.message : "erro";
      setErro(ERROS[code] ?? "Algo deu errado. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  async function ativarNaConta() {
    setBusy(true);
    setErro(null);
    setAviso(null);
    try {
      const data = await claimPremium();
      setAviso(
        data.claimed
          ? "Premium ativado na sua conta. Agora vale em qualquer aparelho."
          : "Não achei pagamento com este e-mail. Use o mesmo e-mail informado no pagamento.",
      );
    } catch (err) {
      const code = err instanceof Error ? err.message : "erro";
      setErro(ERROS[code] ?? "Algo deu errado. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <h1 className="font-display text-3xl font-semibold">Minha conta</h1>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">
        As 144 frases grátis não precisam de conta. A conta serve para guardar o Premium e usar em
        qualquer aparelho.
      </p>

      {novoCodigo ? (
        <div className="mb-6 rounded-2xl border border-sun bg-sun-soft p-5">
          <p className="flex items-center gap-2 font-semibold">
            <KeyRound className="size-4" aria-hidden="true" /> Guarde seu código de recuperação
          </p>
          <p className="mt-2 font-mono text-lg tracking-widest">{novoCodigo}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ele aparece só agora. Se esquecer a senha, é com ele que você volta para a conta.
          </p>
        </div>
      ) : null}

      {account ? (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <p className="flex items-center gap-2 font-semibold">
            <UserRound className="size-5" aria-hidden="true" /> {account.email}
          </p>
          {account.premium ? (
            <p className="mt-3 flex items-center gap-2 text-sm">
              <Crown className="size-4 text-gold" aria-hidden="true" />
              Premium ativo na conta: 240 frases e 12 diálogos em qualquer aparelho.
            </p>
          ) : (
            <div className="mt-3 space-y-3 text-sm">
              <p className="text-muted-foreground">
                {premiumLocal
                  ? "Premium ativo neste aparelho. Ative na conta para não perder ao trocar de celular."
                  : "Você ainda não tem o Premium na conta."}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={ativarNaConta}
                  className="rounded-full bg-sun px-4 py-2 text-sm font-semibold text-sun-foreground disabled:opacity-60"
                >
                  Já paguei: ativar na conta
                </button>
                <a
                  href={PREMIUM_BUY_URL}
                  className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
                >
                  Comprar Premium, 29 zł uma vez
                </a>
              </div>
              <p className="text-muted-foreground">
                Use na conta o mesmo e-mail informado no pagamento.
              </p>
            </div>
          )}
          {aviso ? <p className="mt-3 text-sm">{aviso}</p> : null}
          {erro ? <p className="mt-3 text-sm text-destructive">{erro}</p> : null}
          <button
            type="button"
            onClick={() => void logout()}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium"
          >
            <LogOut className="size-4" aria-hidden="true" /> Sair
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="mb-5 flex gap-2" role="tablist" aria-label="Entrar ou criar conta">
            {(
              [
                ["entrar", "Entrar"],
                ["criar", "Criar conta"],
                ["recuperar", "Esqueci a senha"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={modo === value}
                onClick={() => setModo(value)}
                className={
                  modo === value
                    ? "rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold"
                    : "rounded-full px-3 py-1.5 text-sm text-muted-foreground"
                }
              >
                {label}
              </button>
            ))}
          </div>
          <form onSubmit={submit} className="space-y-3">
            <label className="block text-sm font-medium">
              E-mail
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </label>
            {modo === "recuperar" ? (
              <label className="block text-sm font-medium">
                Código de recuperação
                <input
                  required
                  value={recoveryCode}
                  onChange={(e) => setRecoveryCode(e.target.value)}
                  className={inputClass}
                />
              </label>
            ) : null}
            <label className="block text-sm font-medium">
              {modo === "recuperar" ? "Nova senha" : "Senha"}
              <input
                type="password"
                required
                minLength={8}
                autoComplete={modo === "entrar" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
              />
            </label>
            {erro ? <p className="text-sm text-destructive">{erro}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {modo === "criar"
                ? "Criar conta grátis"
                : modo === "recuperar"
                  ? "Trocar a senha"
                  : "Entrar"}
            </button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            Já comprou o Premium? Crie a conta com o mesmo e-mail do pagamento e ative na conta.{" "}
            <Link to="/premium" className="font-medium underline">
              Ver o Premium
            </Link>
          </p>
        </div>
      )}
    </main>
  );
}
