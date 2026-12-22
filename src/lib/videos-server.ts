// Vídeos da biblioteca: armazenamento privado (KV) servido só por esta rota.
// Amostra grátis abre para todos; Premium exige conta paga conferida no servidor.
import { currentUser, type AuthEnv } from "./auth-server";
import { appVideos } from "../data/videos";

export interface VideosEnv extends AuthEnv {
  VIDEOS?: {
    get(key: string, type: "arrayBuffer"): Promise<ArrayBuffer | null>;
  };
}

export async function handleVideoRequest(request: Request, env: VideosEnv): Promise<Response> {
  const name = new URL(request.url).pathname.replace("/api/videos/", "");
  const match = name.match(/^([a-z0-9-]+)\.(mp4|jpg)$/);
  const video = match ? appVideos.find((v) => v.slug === match[1]) : undefined;
  if (!match || !video) return new Response("nao-encontrado", { status: 404 });
  if (!env.VIDEOS) return new Response("videos-indisponiveis", { status: 503 });

  if (!video.free) {
    const user = env.DB ? await currentUser(env.DB, request) : null;
    if (!user) return new Response("sem-login", { status: 401 });
    if (user.premium !== 1) return new Response("premium-necessario", { status: 403 });
  }

  const data = await env.VIDEOS.get(`video:${name}`, "arrayBuffer");
  if (!data) return new Response("nao-encontrado", { status: 404 });

  const type = match[2] === "mp4" ? "video/mp4" : "image/jpeg";
  const headers: Record<string, string> = {
    "content-type": type,
    "accept-ranges": "bytes",
    "cache-control": video.free ? "public, max-age=86400" : "private, no-store",
  };
  const range = request.headers.get("range")?.match(/^bytes=(\d+)-(\d*)$/);
  if (range && match[2] === "mp4") {
    const start = Number(range[1]);
    const end = Math.min(range[2] ? Number(range[2]) : data.byteLength - 1, data.byteLength - 1);
    if (start > end) return new Response(null, { status: 416 });
    headers["content-range"] = `bytes ${start}-${end}/${data.byteLength}`;
    headers["content-length"] = String(end - start + 1);
    return new Response(data.slice(start, end + 1), { status: 206, headers });
  }
  headers["content-length"] = String(data.byteLength);
  return new Response(request.method === "HEAD" ? null : data, { headers });
}
