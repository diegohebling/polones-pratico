import { normalize, type Category, type Phrase } from "./phrases";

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
      ["Quero pedir um cartão de débito.", "Chcę zamówić kartę debetową.", "rrtse za-MU-vitch KAR-te de-be-TÓ-von"],
      ["Não consigo entrar no aplicativo do banco.", "Nie mogę się zalogować do aplikacji banku.", "nhé MÓ-gue chien za-lo-GÓ-vatch do a-pli-KA-tsii BAN-ku"],
      ["Preciso de um comprovante da conta.", "Potrzebuję zaświadczenia o posiadaniu konta.", "po-tche-BU-ie za-chviat-TCHÉ-nha o po-cha-DA-nhu KÓN-ta"],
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
      ["Quero enviar com rastreamento.", "Chcę wysłać z numerem śledzenia.", "rrtse VÊ-suatch z nu-MÉ-rem chle-DZÉ-nha"],
      ["Preciso preencher algum formulário?", "Czy muszę wypełnić jakiś formularz?", "tchê MU-che vê-PÉU-nitch IA-kich for-MU-laj"],
      ["Quero devolver esta encomenda.", "Chcę zwrócić tę paczkę.", "rrtse ZVRU-tchitch te PATCH-ke"],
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
      ["Quais documentos são necessários para a matrícula?", "Jakie dokumenty są potrzebne do zapisu?", "IA-kie do-ku-MÉN-tê son po-TCHÉB-ne do za-PI-su"],
      ["Como a criança está indo na escola?", "Jak dziecko radzi sobie w szkole?", "iak DJÉ-tsko RA-dji SÓ-bie f CHKÓ-le"],
      ["Hoje outra pessoa vai buscar a criança.", "Dzisiaj dziecko odbierze ktoś inny.", "DJI-chai DJÉ-tsko od-BIÉ-je ktoch Í-nê"],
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
      ["Quero manter o meu número.", "Chcę zachować swój numer.", "rrtse za-RRÓ-vatch sfui NU-mer"],
      ["A internet está muito lenta.", "Internet działa bardzo wolno.", "in-TÉR-net DJA-ua BAR-dzo VÓL-no"],
      ["Quero uma oferta sem fidelidade.", "Poproszę ofertę bez zobowiązań.", "po-PRÓ-che o-FÉR-te bez zo-bo-VION-zanh"],
    ],
  },
  {
    slug: "premium-moradia",
    name: "Moradia e aluguel",
    description: "Contrato, caução, registro de endereço e saída",
    rows: [
      ["Quero assinar o contrato de aluguel.", "Chcę podpisać umowę najmu.", "rrtse pot-PI-satch u-MÓ-ve NAI-mu"],
      ["Posso pagar a caução em duas parcelas?", "Czy mogę zapłacić kaucję w dwóch ratach?", "tchê MÓ-gue za-PUA-tchitch KAU-tsie v dvurr RA-tarr"],
      ["Quando a caução é devolvida?", "Kiedy kaucja zostanie zwrócona?", "KIÉ-dê KAU-tsia zos-TA-nhe zvru-TSÓ-na"],
      ["O aluguel inclui água e aquecimento?", "Czy czynsz obejmuje wodę i ogrzewanie?", "tchê tchênch o-bei-MU-ie VÓ-de i og-je-VA-nhe"],
      ["Preciso do registro de endereço (meldunek).", "Potrzebuję meldunku.", "po-tche-BU-ie mel-DUN-ku"],
      ["Qual é o prazo de aviso para sair?", "Jaki jest okres wypowiedzenia?", "IA-ki iést Ó-kres vê-po-vie-DZÉ-nha"],
      ["Quero encerrar o contrato de aluguel.", "Chcę wypowiedzieć umowę najmu.", "rrtse vê-po-VIÉ-djetch u-MÓ-ve NAI-mu"],
      ["Onde ficam os medidores?", "Gdzie są liczniki?", "gdjé son litch-NI-ki"],
      ["Posso ter animal de estimação?", "Czy mogę mieć zwierzę?", "tchê MÓ-gue miétch ZVIÉ-je"],
    ],
  },
  {
    slug: "premium-saude",
    name: "Saúde e exames",
    description: "Encaminhamento, exames, resultados e NFZ",
    rows: [
      ["Preciso de um encaminhamento para o especialista.", "Potrzebuję skierowania do specjalisty.", "po-tche-BU-ie skie-ro-VA-nha do spe-tsia-LIS-tê"],
      ["Quero marcar um exame de sangue.", "Chcę się zapisać na badanie krwi.", "rrtse chien za-PI-satch na ba-DA-nhe krfi"],
      ["Preciso estar em jejum?", "Czy muszę być na czczo?", "tchê MU-che bêtch na TCHTCHO"],
      ["Quando ficam prontos os resultados?", "Kiedy będą wyniki?", "KIÉ-dê BEN-don vê-NI-ki"],
      ["Vim buscar os resultados dos exames.", "Chcę odebrać wyniki badań.", "rrtse o-DÉ-bratch vê-NI-ki BA-danh"],
      ["Tenho seguro público de saúde (NFZ).", "Mam ubezpieczenie w NFZ.", "mam u-bes-pie-TCHÉ-nhe v en-ef-ZET"],
      ["Quanto custa a consulta particular?", "Ile kosztuje wizyta prywatna?", "Í-le koch-TU-ie vi-ZÊ-ta prê-VAT-na"],
      ["Tenho encaminhamento para raio-X.", "Mam skierowanie na rentgen.", "mam skie-ro-VA-nhe na RENT-guen"],
      ["Preciso renovar a receita.", "Potrzebuję przedłużenia recepty.", "po-tche-BU-ie pche-duu-JÉ-nha re-TSÉP-tê"],
    ],
  },
  {
    slug: "premium-multas",
    name: "Transporte e multas",
    description: "Fiscal, multa, passe mensal e carro guinchado",
    rows: [
      ["Tenho uma multa.", "Mam mandat.", "mam MAN-dat"],
      ["Por que é esta multa?", "Za co jest ten mandat?", "za tso iést ten MAN-dat"],
      ["Onde posso pagar a multa?", "Gdzie mogę zapłacić mandat?", "gdjé MÓ-gue za-PUA-tchitch MAN-dat"],
      ["Eu tenho passagem, aqui está.", "Mam bilet, proszę.", "mam BI-let, PRÓ-che"],
      ["O validador não estava funcionando.", "Kasownik nie działał.", "ka-SÓV-nik nhé DJA-uau"],
      ["Quero recorrer desta multa.", "Chcę się odwołać od tej kary.", "rrtse chien od-VÓ-uatch ot tei KA-rê"],
      ["Posso pagar a multa com cartão?", "Czy mogę zapłacić mandat kartą?", "tchê MÓ-gue za-PUA-tchitch MAN-dat KAR-ton"],
      ["Onde compro o passe mensal?", "Gdzie kupię bilet miesięczny?", "gdjé KU-pie BI-let mie-CHENTCH-nê"],
      ["Meu carro foi guinchado.", "Mój samochód został odholowany.", "mui sa-MÓ-rrut ZÓS-tau od-rro-lo-VA-nê"],
    ],
  },
  {
    slug: "premium-entrevista",
    name: "Trabalho e entrevista",
    description: "Entrevista, salário, contrato e horas",
    rows: [
      ["Tenho uma entrevista de emprego marcada.", "Mam umówioną rozmowę o pracę.", "mam u-mu-VIÓ-non roz-MÓ-ve o PRA-tse"],
      ["Tenho experiência neste trabalho.", "Mam doświadczenie w tej pracy.", "mam do-chviat-TCHÉ-nhe f tei PRA-tsê"],
      ["Posso começar imediatamente.", "Mogę zacząć od zaraz.", "MÓ-gue ZA-tchontch od ZA-ras"],
      ["Qual é o salário líquido?", "Jakie jest wynagrodzenie netto?", "IA-kie iést vê-na-gro-DZÉ-nhe NÉ-to"],
      ["O contrato é por tempo indeterminado?", "Czy umowa jest na czas nieokreślony?", "tchê u-MÓ-va iést na tchas nhe-o-krech-LÓ-nê"],
      ["Quantas horas por semana?", "Ile godzin tygodniowo?", "Í-le GÓ-djin tê-god-NHÓ-vo"],
      ["Posso trabalhar legalmente na Polônia.", "Mogę legalnie pracować w Polsce.", "MÓ-gue le-GAL-nhe pra-TSÓ-vatch f PÓL-stse"],
      ["Estou aprendendo polonês.", "Uczę się polskiego.", "U-tche chien pol-SKIÉ-go"],
      ["Quando terei uma resposta?", "Kiedy dostanę odpowiedź?", "KIÉ-dê dos-TA-ne ot-PÓ-vietch"],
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
  {
    id: "dialogo-banco",
    title: "Abrindo conta no banco",
    situation: "Você abre uma conta e pergunta sobre a tarifa e o cartão.",
    lines: [
      [YOU, "Dzień dobry, chcę otworzyć konto.", "Bom dia, quero abrir uma conta.", "djénh DÓ-brê, rrtse ot-FÓ-jêtch KÓN-to"],
      ["Atendente", "Poproszę paszport i kartę pobytu.", "O passaporte e o cartão de residência, por favor.", "po-PRÓ-che PACH-port i KAR-te po-BÊ-tu"],
      [YOU, "Proszę. Czy konto jest bezpłatne?", "Aqui está. A conta é gratuita?", "PRÓ-che. tchê KÓN-to iést bes-PUAT-ne"],
      ["Atendente", "Tak, przy wpływach tysiąc złotych miesięcznie.", "Sim, com entradas de mil zlotys por mês.", "tak, pchê FPUÊ-varr TÊ-chonts ZUÓ-têrr mie-CHENTCH-nhe"],
      [YOU, "Czy dostanę kartę od razu?", "Recebo o cartão na hora?", "tchê dos-TA-ne KAR-te od RA-zu"],
      ["Atendente", "Karta przyjdzie pocztą w ciągu tygodnia.", "O cartão chega pelo correio em até uma semana.", "KAR-ta PCHÊI-dje PÓTCH-ton f TCHON-gu tê-GÓD-nha"],
    ],
  },
  {
    id: "dialogo-encomenda",
    title: "Retirando uma encomenda",
    situation: "Você retira um pacote no correio com o número e um documento.",
    lines: [
      [YOU, "Dzień dobry, chcę odebrać paczkę.", "Bom dia, vim retirar uma encomenda.", "djénh DÓ-brê, rrtse o-DÉ-bratch PATCH-ke"],
      ["Atendente", "Poproszę awizo albo numer przesyłki.", "O aviso ou o número da encomenda, por favor.", "po-PRÓ-che a-VI-zo AL-bo NU-mer pche-SÊU-ki"],
      [YOU, "Proszę, tu jest numer.", "Aqui está o número.", "PRÓ-che, tu iést NU-mer"],
      ["Atendente", "Poproszę dokument ze zdjęciem.", "Um documento com foto, por favor.", "po-PRÓ-che do-KU-ment ze ZDIEN-tchem"],
      [YOU, "Proszę, to mój paszport.", "Aqui está, é o meu passaporte.", "PRÓ-che, to mui PACH-port"],
      ["Atendente", "Proszę tutaj podpisać.", "Assine aqui, por favor.", "PRÓ-che TU-tai pot-PI-satch"],
    ],
  },
  {
    id: "dialogo-escola",
    title: "Matriculando o filho na escola",
    situation: "Você faz a matrícula na secretaria e pergunta sobre aulas de polonês.",
    lines: [
      [YOU, "Dzień dobry, chcę zapisać dziecko do szkoły.", "Bom dia, quero matricular meu filho ou filha na escola.", "djénh DÓ-brê, rrtse za-PI-satch DJÉ-tsko do CHKÓ-uê"],
      ["Secretária", "Ile dziecko ma lat?", "Quantos anos a criança tem?", "Í-le DJÉ-tsko ma lat"],
      [YOU, "Osiem lat.", "Oito anos.", "Ó-chem lat"],
      ["Secretária", "Poproszę akt urodzenia i potwierdzenie adresu.", "A certidão de nascimento e o comprovante de endereço, por favor.", "po-PRÓ-che akt u-ro-DZÉ-nha i po-tfier-DZÉ-nhe a-DRÉ-su"],
      [YOU, "Dziecko słabo mówi po polsku. Czy są dodatkowe lekcje?", "A criança fala pouco polonês. Tem aulas extras?", "DJÉ-tsko SUA-bo MU-vi po PÓL-sku. tchê son do-dat-KÓ-ve LÉK-tsie"],
      ["Secretária", "Tak, dwa razy w tygodniu. Lekcje zaczynają się o ósmej.", "Sim, duas vezes por semana. As aulas começam às 8h.", "tak, dva RA-zê f tê-GÓD-nhu. LÉK-tsie za-tchê-NA-ion chien o US-mei"],
    ],
  },
  {
    id: "dialogo-celular",
    title: "Contratando um plano de celular",
    situation: "Você pergunta o preço, os gigas e se existe oferta sem contrato.",
    lines: [
      [YOU, "Dzień dobry, szukam abonamentu z internetem.", "Bom dia, procuro um plano com internet.", "djénh DÓ-brê, CHU-kam a-bo-na-MÉN-tu z in-ter-NÉ-tem"],
      ["Vendedor", "Mamy ofertę za czterdzieści złotych miesięcznie.", "Temos uma oferta de quarenta zlotys por mês.", "MA-mê o-FÉR-te za tchter-DJÉCH-tchi ZUÓ-têrr mie-CHENTCH-nhe"],
      [YOU, "Ile jest gigabajtów?", "Quantos gigas tem?", "Í-le iést gui-ga-BAI-tuf"],
      ["Vendedor", "Pięćdziesiąt. Umowa jest na dwa lata.", "Cinquenta. O contrato é de dois anos.", "pientch-DJÉ-chont. u-MÓ-va iést na dva LA-ta"],
      [YOU, "Czy jest oferta bez umowy?", "Tem oferta sem contrato?", "tchê iést o-FÉR-ta bez u-MÓ-vê"],
      ["Vendedor", "Tak, na kartę. Poproszę paszport do rejestracji.", "Sim, pré-pago. O passaporte para o registro, por favor.", "tak, na KAR-te. po-PRÓ-che PACH-port do re-ies-TRA-tsii"],
    ],
  },
  {
    id: "dialogo-problema-apartamento",
    title: "Problema no apartamento",
    situation: "Você avisa o proprietário de um defeito e combina a visita do técnico.",
    lines: [
      [YOU, "Dzień dobry, mam problem w mieszkaniu.", "Bom dia, estou com um problema no apartamento.", "djénh DÓ-brê, mam PRÓ-blem v miech-KA-nhu"],
      ["Proprietário", "Co się stało?", "O que aconteceu?", "tso chien STA-uo"],
      [YOU, "Nie działa ogrzewanie i cieknie kran.", "O aquecimento não funciona e a torneira está pingando.", "nhé DJA-ua og-je-VA-nhe i TCHÉK-nhe kran"],
      ["Proprietário", "Od kiedy?", "Desde quando?", "ot KIÉ-dê"],
      [YOU, "Od wczoraj. Kiedy może przyjść fachowiec?", "Desde ontem. Quando o técnico pode vir?", "ot FTCHÓ-rai. KIÉ-dê MÓ-je pchêichtch fa-RRÓ-viets"],
      ["Proprietário", "Jutro rano, między ósmą a dziesiątą.", "Amanhã de manhã, entre 8h e 10h.", "IÚ-tro RA-no, MIEN-dzê US-mon a dje-CHON-ton"],
    ],
  },
  {
    id: "dialogo-entrevista",
    title: "Entrevista de emprego simples",
    situation: "Você se apresenta, fala da experiência e pergunta sobre o salário.",
    lines: [
      ["Entrevistador", "Dzień dobry. Proszę powiedzieć coś o sobie.", "Bom dia. Fale um pouco sobre você.", "djénh DÓ-brê. PRÓ-che po-VIÉ-djetch tsoch o SÓ-bie"],
      [YOU, "Jestem z Brazylii. Mieszkam w Polsce od roku.", "Sou do Brasil. Moro na Polônia há um ano.", "IÉS-tem z bra-ZÊ-lii. MIÉCH-kam f PÓL-stse od RÓ-ku"],
      ["Entrevistador", "Proszę opowiedzieć o swoim doświadczeniu.", "Fale sobre a sua experiência.", "PRÓ-che o-po-VIÉ-djetch o SFÓ-im do-chviat-TCHÉ-nhu"],
      [YOU, "Mam trzy lata doświadczenia w magazynie.", "Tenho três anos de experiência em armazém.", "mam tchê LA-ta do-chviat-TCHÉ-nha v ma-ga-ZÊ-nhe"],
      ["Entrevistador", "Od kiedy można zacząć pracę?", "A partir de quando pode começar?", "ot KIÉ-dê MÓJ-na ZA-tchontch PRA-tse"],
      [YOU, "Od poniedziałku. Jakie jest wynagrodzenie?", "A partir de segunda-feira. Qual é o salário?", "ot po-nhe-DJAU-ku. IA-kie iést vê-na-gro-DZÉ-nhe"],
      ["Entrevistador", "Trzydzieści złotych brutto za godzinę.", "Trinta zlotys brutos por hora.", "tchê-DJÉCH-tchi ZUÓ-têrr BRU-to za go-DJI-ne"],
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

/** Este diálogo fica aberto para todo mundo, como amostra grátis. */
export const SAMPLE_DIALOGUE_ID = "dialogo-farmacia";

export function getPremiumCategory(slug: string): Category | undefined {
  return premiumCategories.find((c) => c.slug === slug);
}

/** Categoria gratuita em que cada tema Premium aparece como prévia bloqueada. */
const relatedFree: Record<string, string> = {
  "premium-banco": "mercado-e-compras",
  "premium-correios": "reparticao-e-documentos",
  "premium-moradia": "aluguel-e-casa",
  "premium-saude": "medico-e-farmacia",
  "premium-multas": "transporte",
  "premium-entrevista": "trabalho",
};

export function premiumForFreeCategory(freeSlug: string): Phrase[] {
  return premiumCategories
    .filter((c) => relatedFree[c.slug] === freeSlug)
    .flatMap((c) => c.phrases);
}

/** Bloqueado, a busca só olha o português: o polonês escondido não pode ser adivinhado pela busca. */
export function searchPremiumPhrases(query: string, unlocked: boolean): Phrase[] {
  const q = normalize(query);
  if (!q) return [];
  return premiumPhrases.filter(
    (p) => normalize(p.pt).includes(q) || (unlocked && normalize(p.pl).includes(q)),
  );
}

/** Troca as letras por outras, para a prévia borrada não entregar a frase real na página. */
export function maskPolish(text: string): string {
  const filler = "polskiwpraktyce";
  let i = 0;
  return text.replace(/\p{L}/gu, () => filler[i++ % filler.length] ?? "a");
}
