import type { Category, Phrase } from "./phrases";

type Row = [pt: string, pl: string, pron: string];
type RawCategory = { slug: string; name: string; description: string; rows: Row[] };

const raw: RawCategory[] = [
  {
    slug: "premium-banco",
    name: "Banco",
    description: "Conta, cartão, saque e câmbio",
    rows: [
      ["Quero abrir uma conta.", "Chcę otworzyć konto.", "rrtse ot-FÓ-jêtch KÓN-to"],
      ["Quais documentos são necessários para abrir a conta?", "Jakie dokumenty są potrzebne do otwarcia konta?", "IA-kie do-ku-MÉN-tê son po-TCHÉB-ne do ot-FAR-tcha KÓN-ta"],
      ["A conta tem tarifa de manutenção?", "Czy są opłaty za prowadzenie konta?", "tchê son o-PUA-tê za pro-va-DZÉ-nhe KÓN-ta"],
      ["Quero sacar dinheiro.", "Chcę wypłacić pieniądze.", "rrtse vê-PUA-tchitch pie-NHON-dze"],
      ["Quero depositar dinheiro.", "Chcę wpłacić pieniądze.", "rrtse FPUA-tchitch pie-NHON-dze"],
      ["Quero fazer uma transferência.", "Chcę zrobić przelew.", "rrtse ZRÓ-bitch PCHÉ-lef"],
      ["Quero enviar dinheiro para o exterior.", "Chcę wysłać pieniądze za granicę.", "rrtse VÊ-suatch pie-NHON-dze za gra-NI-tse"],
      ["O caixa eletrônico reteve meu cartão.", "Bankomat zatrzymał moją kartę.", "ban-KÓ-mat za-TCHÊ-mau MÓ-ion KAR-te"],
      ["Quero bloquear meu cartão.", "Chcę zablokować kartę.", "rrtse za-blo-KÓ-vatch KAR-te"],
      ["Onde fica o caixa eletrônico mais próximo?", "Gdzie jest najbliższy bankomat?", "gdjé iést nai-BLIJ-chê ban-KÓ-mat"],
      ["Qual é a taxa de câmbio?", "Jaki jest kurs wymiany?", "IA-ki iést kurs vê-MIA-nê"],
      ["Quero trocar euros por zlotys.", "Chcę wymienić euro na złote.", "rrtse vê-MIÉ-nitch É-u-ro na ZUÓ-te"],
    ],
  },
  {
    slug: "premium-correios",
    name: "Correios e encomendas",
    description: "Enviar, retirar e reclamar de pacotes",
    rows: [
      ["Quero enviar esta carta para o Brasil.", "Chcę wysłać ten list do Brazylii.", "rrtse VÊ-suatch ten list do bra-ZÊ-lii"],
      ["Quero despachar este pacote.", "Chcę nadać tę paczkę.", "rrtse NA-datch te PATCH-ke"],
      ["Quanto custa o envio?", "Ile kosztuje wysyłka?", "Í-le koch-TU-ie vê-SÊU-ka"],
      ["Quanto tempo demora para chegar?", "Jak długo idzie przesyłka?", "iak DUU-go Í-dje pche-SÊU-ka"],
      ["Carta registrada, por favor.", "Poproszę list polecony.", "po-PRÓ-che list po-le-TSÓ-nê"],
      ["Um selo, por favor.", "Poproszę znaczek.", "po-PRÓ-che ZNA-tchek"],
      ["Vim retirar uma encomenda.", "Chcę odebrać paczkę.", "rrtse o-DÉ-bratch PATCH-ke"],
      ["Tenho um aviso de entrega.", "Mam awizo.", "mam a-VI-zo"],
      ["Aqui está o código de retirada.", "Oto kod odbioru.", "Ó-to kot od-BIÓ-ru"],
      ["Onde fica o armário de encomendas (paczkomat) mais próximo?", "Gdzie jest najbliższy paczkomat?", "gdjé iést nai-BLIJ-chê patch-KÓ-mat"],
      ["A encomenda não chegou.", "Paczka nie dotarła.", "PATCH-ka nhé do-TAR-ua"],
      ["A encomenda chegou danificada.", "Paczka przyszła uszkodzona.", "PATCH-ka PCHÊ-chua uch-ko-DZÓ-na"],
    ],
  },
  {
    slug: "premium-escola",
    name: "Escola e creche",
    description: "Matrícula, horários e conversa com professores",
    rows: [
      ["Quero matricular meu filho ou filha na escola.", "Chcę zapisać dziecko do szkoły.", "rrtse za-PI-satch DJÉ-tsko do CHKÓ-uê"],
      ["Quero matricular meu filho ou filha na pré-escola.", "Chcę zapisać dziecko do przedszkola.", "rrtse za-PI-satch DJÉ-tsko do pchet-CHKÓ-la"],
      ["Quero uma vaga na creche.", "Chcę zapisać dziecko do żłobka.", "rrtse za-PI-satch DJÉ-tsko do JUÓP-ka"],
      ["A criança ainda não fala polonês.", "Moje dziecko nie mówi jeszcze po polsku.", "MÓ-ie DJÉ-tsko nhé MU-vi IÉCH-tche po PÓL-sku"],
      ["A que horas começam as aulas?", "O której zaczynają się lekcje?", "o KTU-rei za-tchê-NA-ion chien LÉK-tsie"],
      ["A que horas devo buscar a criança?", "O której mam odebrać dziecko?", "o KTU-rei mam o-DÉ-bratch DJÉ-tsko"],
      ["A criança está doente e não vai hoje.", "Dziecko jest chore i dziś nie przyjdzie.", "DJÉ-tsko iést RRÓ-re i djich nhé PCHÊI-dje"],
      ["A criança tem alergia a...", "Dziecko ma alergię na...", "DJÉ-tsko ma a-LÉR-guie na"],
      ["Tem almoço na escola?", "Czy w szkole są obiady?", "tchê f CHKÓ-le son o-BIA-dê"],
      ["Quanto custa por mês?", "Ile to kosztuje miesięcznie?", "Í-le to koch-TU-ie mie-CHENTCH-nhe"],
      ["Quando é a reunião de pais?", "Kiedy jest zebranie rodziców?", "KIÉ-dê iést ze-BRA-nhe ro-DJI-tsuf"],
      ["Tem aulas extras de polonês?", "Czy są dodatkowe lekcje polskiego?", "tchê son do-dat-KÓ-ve LÉK-tsie pol-SKIÉ-go"],
    ],
  },
  {
    slug: "premium-celular",
    name: "Celular e internet",
    description: "Chip, recarga, Wi-Fi e contrato",
    rows: [
      ["Um chip pré-pago, por favor.", "Poproszę starter na kartę.", "po-PRÓ-che STAR-ter na KAR-te"],
      ["Quero colocar crédito no celular.", "Chcę doładować telefon.", "rrtse do-ua-DÓ-vatch te-LÉ-fon"],
      ["Quanto custa o plano por mês?", "Ile kosztuje abonament miesięcznie?", "Í-le koch-TU-ie a-bo-NA-ment mie-CHENTCH-nhe"],
      ["Quantos gigas de internet tem?", "Ile jest gigabajtów internetu?", "Í-le iést gui-ga-BAI-tuf in-ter-NÉ-tu"],
      ["Preciso registrar o chip.", "Muszę zarejestrować kartę SIM.", "MU-che za-re-ies-TRÓ-vatch KAR-te sim"],
      ["Meu celular não funciona.", "Mój telefon nie działa.", "mui te-LÉ-fon nhé DJA-ua"],
      ["Estou com a tela quebrada.", "Mam zbity ekran.", "mam ZBI-tê É-kran"],
      ["Tem Wi-Fi aqui?", "Czy jest tu wi-fi?", "tchê iést tu UI-fi"],
      ["Qual é a senha do Wi-Fi?", "Jakie jest hasło do wi-fi?", "IA-kie iést RRA-suo do UI-fi"],
      ["Quero instalar internet em casa.", "Chcę założyć internet w domu.", "rrtse za-UÓ-jêtch in-TÉR-net v DÓ-mu"],
      ["Quero cancelar o contrato.", "Chcę rozwiązać umowę.", "rrtse roz-VION-zatch u-MÓ-ve"],
      ["Posso carregar o celular aqui?", "Czy mogę tu naładować telefon?", "tchê MÓ-gue tu na-ua-DÓ-vatch te-LÉ-fon"],
    ],
  },
];

export const premiumCategories: Category[] = raw.map((c) => ({
  slug: c.slug,
  name: c.name,
  description: c.description,
  phrases: c.rows.map(([pt, pl, pron], i) => ({
    id: `${c.slug}-${i + 1}`,
    categorySlug: c.slug,
    pt,
    pl,
    pron,
  })),
}));

export const premiumPhrases: Phrase[] = premiumCategories.flatMap((c) => c.phrases);

export type DialogueLine = {
  id: string;
  /** Quem fala; "Você" é a pessoa usando o app. */
  speaker: string;
  isYou: boolean;
  pl: string;
  pt: string;
  pron: string;
};

export type Dialogue = {
  id: string;
  title: string;
  situation: string;
  lines: DialogueLine[];
};

const YOU = "Você";
type RawLine = [speaker: string, pl: string, pt: string, pron: string];
type RawDialogue = { id: string; title: string; situation: string; lines: RawLine[] };

const rawDialogues: RawDialogue[] = [
  {
    id: "dialogo-farmacia",
    title: "Na farmácia",
    situation: "Você pede um remédio para dor de garganta.",
    lines: [
      [YOU, "Dzień dobry, poproszę coś na ból gardła.", "Bom dia, queria algo para dor de garganta.", "djénh DÓ-brê, po-PRÓ-che tsoch na bul GAR-dua"],
      ["Farmacêutico", "Tabletki czy syrop?", "Comprimidos ou xarope?", "ta-BLÉT-ki tchê SÊ-rop"],
      [YOU, "Tabletki, poproszę.", "Comprimidos, por favor.", "ta-BLÉT-ki, po-PRÓ-che"],
      ["Farmacêutico", "Proszę brać trzy razy dziennie.", "Tome três vezes por dia.", "PRÓ-che bratch tchê RA-zê DJÉN-nhe"],
      [YOU, "Ile płacę?", "Quanto eu pago?", "Í-le PUA-tse"],
      ["Farmacêutico", "Dwadzieścia złotych.", "Vinte zlotys.", "dva-DJÉCH-tcha ZUÓ-têrr"],
    ],
  },
  {
    id: "dialogo-restaurante",
    title: "No restaurante",
    situation: "Você faz o pedido e depois paga a conta.",
    lines: [
      ["Garçom", "Dzień dobry, co podać?", "Bom dia, o que vai querer?", "djénh DÓ-brê, tso PÓ-datch"],
      [YOU, "Poproszę pierogi i wodę niegazowaną.", "Quero pierogi e uma água sem gás.", "po-PRÓ-che pie-RÓ-gui i VÓ-de nhe-ga-zo-VA-non"],
      ["Garçom", "Coś jeszcze?", "Mais alguma coisa?", "tsoch IÉCH-tche"],
      [YOU, "Nie, dziękuję.", "Não, obrigado(a).", "nhé, djen-KU-ie"],
      [YOU, "Poproszę rachunek.", "A conta, por favor.", "po-PRÓ-che ra-RRU-nek"],
      ["Garçom", "Kartą czy gotówką?", "Cartão ou dinheiro?", "KAR-ton tchê go-TUF-kon"],
      [YOU, "Kartą.", "Cartão.", "KAR-ton"],
    ],
  },
  {
    id: "dialogo-trem",
    title: "Comprando passagem de trem",
    situation: "Você compra uma passagem para Varsóvia no guichê.",
    lines: [
      [YOU, "Poproszę bilet do Warszawy na dzisiaj.", "Uma passagem para Varsóvia para hoje, por favor.", "po-PRÓ-che BI-let do var-CHA-vê na DJI-chai"],
      ["Atendente", "W jedną stronę czy powrotny?", "Só ida ou ida e volta?", "v IÉD-non STRÓ-ne tchê po-VRÓT-nê"],
      [YOU, "W jedną stronę.", "Só ida.", "v IÉD-non STRÓ-ne"],
      ["Atendente", "Pociąg odjeżdża o piętnastej z peronu drugiego.", "O trem sai às 15h da plataforma 2.", "PÓ-tchonk od-IÉJ-dja o pient-NAS-tei s pe-RÓ-nu dru-GUIÉ-go"],
      [YOU, "Dziękuję. Ile płacę?", "Obrigado(a). Quanto eu pago?", "djen-KU-ie. Í-le PUA-tse"],
      ["Atendente", "Sześćdziesiąt złotych.", "Sessenta zlotys.", "chechtch-DJÉ-chont ZUÓ-têrr"],
    ],
  },
  {
    id: "dialogo-apartamento",
    title: "Ligando sobre um apartamento",
    situation: "Você liga para o proprietário para marcar uma visita.",
    lines: [
      [YOU, "Dzień dobry, dzwonię w sprawie mieszkania.", "Bom dia, estou ligando por causa do apartamento.", "djénh DÓ-brê, DZVÓ-nhe f SPRA-vie miech-KA-nha"],
      ["Proprietário", "Tak, jest jeszcze wolne.", "Sim, ainda está disponível.", "tak, iést IÉCH-tche VÓL-ne"],
      [YOU, "Czy mogę je dzisiaj obejrzeć?", "Posso ver hoje?", "tchê MÓ-gue ie DJI-chai o-BÉI-jetch"],
      ["Proprietário", "Tak, o osiemnastej.", "Sim, às 18h.", "tak, o o-chem-NAS-tei"],
      [YOU, "Ile wynosi czynsz z opłatami?", "Quanto é o aluguel com as contas?", "Í-le vê-NÓ-chi tchênch z o-pua-TA-mi"],
      ["Proprietário", "Trzy tysiące złotych miesięcznie.", "Três mil zlotys por mês.", "tchê tê-CHON-tse ZUÓ-têrr mie-CHENTCH-nhe"],
    ],
  },
  {
    id: "dialogo-reparticao",
    title: "Na repartição",
    situation: "Você entrega os documentos e descobre que falta a foto.",
    lines: [
      [YOU, "Dzień dobry, mam umówioną wizytę na dziesiątą.", "Bom dia, tenho horário marcado para as 10h.", "djénh DÓ-brê, mam u-mu-VIÓ-non vi-ZÊ-te na dje-CHON-ton"],
      ["Atendente", "Poproszę paszport i wniosek.", "O passaporte e o requerimento, por favor.", "po-PRÓ-che PACH-port i VNHÓ-sek"],
      [YOU, "Proszę. Czy czegoś brakuje?", "Aqui está. Falta alguma coisa?", "PRÓ-che. tchê TCHÉ-goch bra-KU-ie"],
      ["Atendente", "Brakuje zdjęcia.", "Falta a foto.", "bra-KU-ie ZDIEN-tcha"],
      [YOU, "Czy mogę je donieść jutro?", "Posso trazer amanhã?", "tchê MÓ-gue ie DÓ-nhechtch IÚ-tro"],
      ["Atendente", "Tak, proszę przyjść do tego samego okienka.", "Sim, venha ao mesmo guichê.", "tak, PRÓ-che pchêichtch do TÉ-go sa-MÉ-go o-KIÉN-ka"],
    ],
  },
  {
    id: "dialogo-medico",
    title: "No médico",
    situation: "Você explica os sintomas e pergunta sobre o atestado.",
    lines: [
      ["Médico", "Co się dzieje?", "O que está acontecendo?", "tso chien DJÉ-ie"],
      [YOU, "Od trzech dni mam gorączkę i kaszel.", "Há três dias estou com febre e tosse.", "od tcherr dnhi mam go-RONTCH-ke i KA-chel"],
      ["Médico", "Czy coś boli?", "Dói alguma coisa?", "tchê tsoch BÓ-li"],
      [YOU, "Boli mnie gardło.", "Minha garganta dói.", "BÓ-li mnhé GAR-duo"],
      ["Médico", "Wypiszę receptę. Proszę dużo pić i odpoczywać.", "Vou passar uma receita. Beba bastante líquido e descanse.", "vê-PI-che re-TSÉP-te. PRÓ-che DU-jo pitch i ot-po-TCHÊ-vatch"],
      [YOU, "Czy dostanę zwolnienie lekarskie?", "Vou receber atestado médico?", "tchê dos-TA-ne zvol-NHÉ-nhe le-KAR-skie"],
    ],
  },
];

export const premiumDialogues: Dialogue[] = rawDialogues.map((d) => ({
  id: d.id,
  title: d.title,
  situation: d.situation,
  lines: d.lines.map(([speaker, pl, pt, pron], i) => ({
    id: `${d.id}-${i + 1}`,
    speaker,
    isYou: speaker === YOU,
    pl,
    pt,
    pron,
  })),
}));
