import { describe, expect, it } from "vitest";

import { handleVideoRequest } from "@/lib/videos-server";

const kv = { get: async () => new Uint8Array([1, 2, 3, 4]).buffer };

describe("vídeos no servidor", () => {
  it("amostra grátis abre sem login", async () => {
    const res = await handleVideoRequest(
      new Request("https://polonespratico.pl/api/videos/farmacia-dor-de-garganta.mp4"),
      { VIDEOS: kv },
    );
    expect(res.status).toBe(200);
  });

  it("Premium sem login não abre", async () => {
    const res = await handleVideoRequest(
      new Request("https://polonespratico.pl/api/videos/pesel-reparticao.mp4"),
      { VIDEOS: kv },
    );
    expect(res.status).toBe(401);
  });
});
