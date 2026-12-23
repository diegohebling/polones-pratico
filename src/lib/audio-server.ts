// Áudios Premium: armazenamento privado (KV) servido só por esta rota,
// para conta paga conferida no servidor (mesma trava da biblioteca de vídeos).
// Os áudios grátis são arquivos públicos em /audio e não passam por aqui.
import { currentUser, type AuthEnv } from "./auth-server";
import { PREMIUM_AUDIO_HASHES } from "../data/audio-manifest";

export interface AudioEnv extends AuthEnv {
  AUDIOS?: {
    get(key: string, type: "arrayBuffer"): Promise<ArrayBuffer | null>;
  };
}

export async function handleAudioRequest(request: Request, env: AudioEnv): Promise<Response> {
  const name = new URL(request.url).pathname.replace("/api/audio/", "");
  const match = name.match(/^([fm])\/([0-9a-f]{14})\.mp3$/);
  if (!match || !PREMIUM_AUDIO_HASHES.has(match[2] as string)) {
    return new Response("nao-encontrado", { status: 404 });
  }
  if (!env.AUDIOS) return new Response("audios-indisponiveis", { status: 503 });

  const user = env.DB ? await currentUser(env.DB, request) : null;
  if (!user) return new Response("sem-login", { status: 401 });
  if (user.premium !== 1) return new Response("premium-necessario", { status: 403 });

  const data = await env.AUDIOS.get(`audio:${match[1]}:${match[2]}`, "arrayBuffer");
  if (!data) return new Response("nao-encontrado", { status: 404 });

  return new Response(request.method === "HEAD" ? null : data, {
    headers: {
      "content-type": "audio/mpeg",
      "content-length": String(data.byteLength),
      "cache-control": "private, max-age=86400",
    },
  });
}
