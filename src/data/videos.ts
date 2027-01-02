export type AppVideo = {
  id: string;
  slug: string;
  title: string;
  phrasePl: string;
  phrasePt: string;
  free: boolean;
};

/**
 * Biblioteca de vídeos v2 (mini-cenas profissionais), servidos da Cloudflare
 * pela rota /api/videos/<slug>.mp4. Versão biblioteca sem o final de venda.
 * Vídeo novo publicado nas redes entra aqui e no armazenamento (regra 22/12/2026).
 * Os dois primeiros vídeos simples ficam fora, por decisão do Diego.
 */
export const appVideos: AppVideo[] = [
  {
    id: "video-farmacia-garganta",
    slug: "farmacia-dor-de-garganta",
    title: "Na farmácia: dor de garganta",
    phrasePl: "Czy mogę dostać coś na ból gardła?",
    phrasePt: "Posso pegar algo para dor de garganta?",
    free: true,
  },
  {
    id: "video-mercado-devagar",
    slug: "mercado-falar-devagar",
    title: "No caixa do mercado: falar mais devagar",
    phrasePl: "Przepraszam, nie mówię dobrze po polsku. Czy może Pani mówić wolniej?",
    phrasePt: "Desculpe, não falo bem polonês. Pode falar mais devagar?",
    free: false,
  },
  {
    id: "video-trabalho-vagas",
    slug: "trabalho-procurando-vagas",
    title: "Trabalho: procurando vagas",
    phrasePl: "Szukam pracy. Czy macie wolne stanowiska?",
    phrasePt: "Procuro trabalho. Vocês têm vagas abertas?",
    free: false,
  },
  {
    id: "video-pesel",
    slug: "pesel-reparticao",
    title: "PESEL na repartição",
    phrasePl: "Dzień dobry, chciałbym wyrobić numer PESEL. Jakie dokumenty są potrzebne?",
    phrasePt: "Bom dia, gostaria de tirar o número PESEL. Quais documentos são necessários?",
    free: false,
  },
  {
    id: "video-farmacia-mais-proxima",
    slug: "farmacia-mais-proxima",
    title: "Na rua: farmácia mais próxima",
    phrasePl: "Gdzie jest najbliższa apteka?",
    phrasePt: "Onde fica a farmácia mais próxima?",
    free: false,
  },
  {
    id: "video-conta-restaurante",
    slug: "conta-restaurante",
    title: "No restaurante: pedir a conta",
    phrasePl: "Poproszę rachunek.",
    phrasePt: "A conta, por favor.",
    free: false,
  },
  {
    id: "video-wesolych-swiat",
    slug: "wesolych-swiat",
    title: "Natal: desejar Feliz Natal",
    phrasePl: "Wesołych Świąt!",
    phrasePt: "Feliz Natal!",
    free: false,
  },
  {
    id: "video-dor-preciso-de-medico",
    slug: "dor-preciso-de-medico",
    title: "No médico: estou com dor",
    phrasePl: "Bardzo mnie boli. Potrzebuję lekarza.",
    phrasePt: "Está doendo muito. Preciso de um médico.",
    free: false,
  },
  {
    id: "video-feliz-ano-novo",
    slug: "feliz-ano-novo",
    title: "Ano Novo: desejar Feliz Ano Novo",
    phrasePl: "Szczęśliwego Nowego Roku",
    phrasePt: "Feliz Ano Novo",
    free: false,
  },
];

export const freeVideos = appVideos.filter((v) => v.free);
export const premiumVideos = appVideos.filter((v) => !v.free);
