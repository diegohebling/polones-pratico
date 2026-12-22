export type AppVideo = {
  id: string;
  title: string;
  phrasePl: string;
  phrasePt: string;
  youtubeId: string;
  free: boolean;
};

/**
 * Biblioteca de vídeos (YouTube Shorts do canal @polonespratico).
 * Para adicionar um vídeo novo, basta acrescentar um item a esta lista.
 * Os vídeos Premium seguem o desbloqueio local existente: o cadeado é
 * visual, sem promessa de proteção no servidor.
 */
export const appVideos: AppVideo[] = [
  {
    id: "video-farmacia",
    title: "Na farmácia: dor de garganta",
    phrasePl: "Czy mogę dostać coś na ból gardła?",
    phrasePt: "Posso pegar algo para dor de garganta?",
    youtubeId: "5Q4maefPkZY",
    free: true,
  },
  {
    id: "video-bilhete",
    title: "Transporte: um bilhete, por favor",
    phrasePl: "Jeden bilet, proszę",
    phrasePt: "Um bilhete, por favor",
    youtubeId: "zY8mDNjn920",
    free: true,
  },
  {
    id: "video-cartao",
    title: "Pagando: posso pagar com cartão?",
    phrasePl: "Czy mogę zapłacić kartą?",
    phrasePt: "Posso pagar com cartão?",
    youtubeId: "RxGbYYJ1e9I",
    free: false,
  },
  {
    id: "video-mercado",
    title: "No caixa do mercado: falar mais devagar",
    phrasePl: "Przepraszam, nie mówię dobrze po polsku. Czy może Pani mówić wolniej?",
    phrasePt: "Desculpe, não falo bem polonês. Pode falar mais devagar?",
    youtubeId: "fAbxSayl9tg",
    free: false,
  },
  {
    id: "video-trabalho",
    title: "Trabalho: procurando vagas",
    phrasePl: "Szukam pracy. Czy macie wolne stanowiska?",
    phrasePt: "Procuro trabalho. Vocês têm vagas abertas?",
    youtubeId: "wY3PZ6yoxIA",
    free: false,
  },
];

export const freeVideos = appVideos.filter((v) => v.free);
export const premiumVideos = appVideos.filter((v) => !v.free);
