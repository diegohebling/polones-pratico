export type Phrase = {
  id: string;
  categorySlug: string;
  pt: string;
  pl: string;
  pron: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  tip?: string;
  phrases: Phrase[];
};

type Row = [pt: string, pl: string, pron: string];
type RawCategory = {
  slug: string;
  name: string;
  description: string;
  tip?: string;
  rows: Row[];
};

const raw: RawCategory[] = [
  {
    slug: "essencial",
    name: "Essencial",
    description: "Cumprimentos e o básico do dia a dia",
    rows: [
      ["Bom dia / Olá (formal)", "Dzień dobry", "djénh DÓ-brê"],
      ["Boa noite (ao chegar)", "Dobry wieczór", "DÓ-brê VIÉ-tchur"],
      ["Tchau / Até logo", "Do widzenia", "do vi-DZÉ-nha"],
      ["Por favor / De nada", "Proszę", "PRÓ-che"],
      ["Obrigado(a)", "Dziękuję", "djen-KU-ie"],
      ["Desculpe / Com licença", "Przepraszam", "pche-PRA-cham"],
      ["Sim / Não", "Tak / Nie", "tak / nhé"],
      ["Não entendo.", "Nie rozumiem.", "nhé ro-ZU-miem"],
      ["Não falo polonês.", "Nie mówię po polsku.", "nhé MU-vie po PÓL-sku"],
      ["Alguém aqui fala inglês?", "Czy ktoś tutaj mówi po angielsku?", "tchê ktoch TU-tai MU-vi po an-GUIÉL-sku"],
      ["Pode repetir mais devagar, por favor?", "Proszę powtórzyć wolniej.", "PRÓ-che pof-TU-jêtch VÓL-nhei"],
      ["Pode escrever isso, por favor?", "Proszę to napisać.", "PRÓ-che to na-PI-satch"],
      ["Sou do Brasil.", "Jestem z Brazylii.", "IÉS-tem z bra-ZÊ-lii"],
      ["Onde fica o banheiro?", "Gdzie jest toaleta?", "gdjé iést to-a-LÉ-ta"],
      ["Quanto custa?", "Ile to kosztuje?", "Í-le to koch-TU-ie"],
      ["Posso pedir uma ajuda?", "Czy mogę prosić o pomoc?", "tchê MÓ-gue PRÓ-chitch o PÓ-mots"],
    ],
  },
  {
    slug: "medico-e-farmacia",
    name: "Médico e farmácia",
    description: "Consultas, sintomas e remédios",
    rows: [
      ["Preciso de um médico.", "Potrzebuję lekarza.", "po-tche-BU-ie le-KA-ja"],
      ["Estou com dor aqui.", "Boli mnie tutaj.", "BÓ-li mnhé TU-tai"],
      ["Estou com febre.", "Mam gorączkę.", "mam go-RONTCH-ke"],
      ["Estou com dor de cabeça.", "Boli mnie głowa.", "BÓ-li mnhé GUÓ-va"],
      ["Estou com dor de garganta e tosse.", "Boli mnie gardło i mam kaszel.", "BÓ-li mnhé GAR-duo i mam KA-chel"],
      ["Estou com enjoo.", "Mam nudności.", "mam nud-NÓCH-tchi"],
      ["Tenho alergia a...", "Mam alergię na...", "mam a-LÉR-guie na"],
      ["Tomo estes remédios.", "Biorę te leki.", "BIÓ-re te LÉ-ki"],
      ["Quero marcar uma consulta.", "Chcę się umówić na wizytę.", "rrtse chien u-MU-vitch na vi-ZÊ-te"],
      ["Queria algo para dor.", "Poproszę coś na ból.", "po-PRÓ-che tsoch na bul"],
      ["Isto precisa de receita?", "Czy to jest na receptę?", "tchê to iést na re-TSÉP-te"],
      ["Quantas vezes por dia devo tomar?", "Ile razy dziennie mam to brać?", "Í-le RA-zê DJÉN-nhe mam to bratch"],
      ["Onde fica a farmácia mais próxima?", "Gdzie jest najbliższa apteka?", "gdjé iést nai-BLIJ-cha ap-TÉ-ka"],
      ["Não tenho seguro de saúde.", "Nie mam ubezpieczenia.", "nhé mam u-bes-pie-TCHÉ-nha"],
      ["Estou grávida.", "Jestem w ciąży.", "IÉS-tem f TCHON-jê"],
    ],
  },
  {
    slug: "mercado-e-compras",
    name: "Mercado e compras",
    description: "Supermercado, lojas e pagamento",
    rows: [
      ["Onde encontro...?", "Gdzie znajdę...?", "gdjé ZNAI-de"],
      ["Quanto custa isto?", "Ile to kosztuje?", "Í-le to koch-TU-ie"],
      ["Posso pagar com cartão?", "Czy mogę zapłacić kartą?", "tchê MÓ-gue za-PUA-tchitch KAR-ton"],
      ["Vou pagar em dinheiro.", "Zapłacę gotówką.", "za-PUA-tse go-TUF-kon"],
      ["Uma sacola, por favor.", "Poproszę reklamówkę.", "po-PRÓ-che re-kla-MUF-ke"],
      ["Não preciso de sacola.", "Nie potrzebuję reklamówki.", "nhé po-tche-BU-ie re-kla-MUF-ki"],
      ["O recibo, por favor.", "Poproszę paragon.", "po-PRÓ-che pa-RA-gon"],
      ["Tem um tamanho maior?", "Czy jest większy rozmiar?", "tchê iést VIENK-chê RÓZ-miar"],
      ["Tem um tamanho menor?", "Czy jest mniejszy rozmiar?", "tchê iést MNHÉI-chê RÓZ-miar"],
      ["Posso experimentar?", "Czy mogę przymierzyć?", "tchê MÓ-gue pchê-MIÉ-jêtch"],
      ["Quero devolver isto.", "Chcę to zwrócić.", "rrtse to ZVRU-tchitch"],
      ["Meio quilo, por favor.", "Poproszę pół kilo.", "po-PRÓ-che puu KI-lo"],
      ["Só estou olhando, obrigado(a).", "Tylko oglądam, dziękuję.", "TÊL-ko o-GLON-dam, djen-KU-ie"],
      ["Isto está em promoção?", "Czy to jest w promocji?", "tchê to iést f pro-MÓ-tsii"],
      ["Onde fica o caixa?", "Gdzie jest kasa?", "gdjé iést KA-sa"],
    ],
  },
  {
    slug: "restaurante",
    name: "Restaurante",
    description: "Pedir, pagar e avisar restrições",
    rows: [
      ["Uma mesa para duas pessoas, por favor.", "Poproszę stolik dla dwóch osób.", "po-PRÓ-che STÓ-lik dla dvurr Ó-sup"],
      ["O cardápio, por favor.", "Poproszę menu.", "po-PRÓ-che mé-ni"],
      ["Tem cardápio em inglês?", "Czy jest menu po angielsku?", "tchê iést mé-ni po an-GUIÉL-sku"],
      ["O que vocês recomendam?", "Co państwo polecają?", "tso PANH-stfo po-le-TSA-ion"],
      ["Vou querer isto.", "Poproszę to.", "po-PRÓ-che to"],
      ["Uma água sem gás, por favor.", "Poproszę wodę niegazowaną.", "po-PRÓ-che VÓ-de nhe-ga-zo-VA-non"],
      ["Uma cerveja, por favor.", "Poproszę piwo.", "po-PRÓ-che PI-vo"],
      ["Não como carne.", "Nie jem mięsa.", "nhé iém MIEN-sa"],
      ["Isto é sem glúten?", "Czy to jest bez glutenu?", "tchê to iést bes glu-TÉ-nu"],
      ["Para viagem, por favor.", "Na wynos, poproszę.", "na VÊ-nos, po-PRÓ-che"],
      ["Este não é o meu pedido.", "To nie moje zamówienie.", "to nhé MÓ-ie za-mu-VIÉ-nhe"],
      ["Estava delicioso!", "Było pyszne!", "BÊ-uo PÊCH-ne"],
      ["A conta, por favor.", "Poproszę rachunek.", "po-PRÓ-che ra-RRU-nek"],
      ["Podemos pagar separado?", "Czy możemy zapłacić osobno?", "tchê mo-JÉ-mê za-PUA-tchitch o-SÓB-no"],
    ],
  },
  {
    slug: "transporte",
    name: "Transporte",
    description: "Trem, ônibus, bonde e táxi",
    rows: [
      ["Uma passagem para Cracóvia, por favor.", "Poproszę bilet do Krakowa.", "po-PRÓ-che BI-let do kra-KÓ-va"],
      ["Onde posso comprar a passagem?", "Gdzie mogę kupić bilet?", "gdjé MÓ-gue KU-pitch BI-let"],
      ["Um bilhete mensal, por favor.", "Poproszę bilet miesięczny.", "po-PRÓ-che BI-let mie-CHENTCH-nê"],
      ["De qual plataforma sai o trem?", "Z którego peronu odjeżdża pociąg?", "s ktu-RÉ-go pe-RÓ-nu od-IÉJ-dja PÓ-tchonk"],
      ["A que horas sai?", "O której godzinie odjeżdża?", "o KTU-rei go-DJI-nhe od-IÉJ-dja"],
      ["O trem está atrasado?", "Czy pociąg jest opóźniony?", "tchê PÓ-tchonk iést o-puj-NHÓ-nê"],
      ["Este ônibus vai para o centro?", "Czy ten autobus jedzie do centrum?", "tchê ten au-TÓ-bus IÉ-dje do TSÉN-trum"],
      ["Onde fica o ponto de ônibus?", "Gdzie jest przystanek autobusowy?", "gdjé iést pchês-TA-nek au-to-bu-SÓ-vê"],
      ["Onde fica a estação de trem?", "Gdzie jest dworzec kolejowy?", "gdjé iést DVÓ-jets ko-le-IÓ-vê"],
      ["Onde devo descer?", "Gdzie mam wysiąść?", "gdjé mam VÊ-chonchtch"],
      ["Este lugar está livre?", "Czy to miejsce jest wolne?", "tchê to MIÉIS-tse iést VÓL-ne"],
      ["Por favor, me leve a este endereço.", "Proszę mnie zawieźć pod ten adres.", "PRÓ-che mnhé ZA-viechtch pod ten A-dres"],
      ["Quanto vai custar a corrida?", "Ile będzie kosztować kurs?", "Í-le BEN-dje koch-TÓ-vatch kurs"],
      ["Pode parar aqui, por favor.", "Proszę się tutaj zatrzymać.", "PRÓ-che chien TU-tai za-TCHÊ-match"],
    ],
  },
  {
    slug: "aluguel-e-casa",
    name: "Aluguel e casa",
    description: "Alugar, contrato e problemas em casa",
    rows: [
      ["Procuro um apartamento para alugar.", "Szukam mieszkania do wynajęcia.", "CHU-kam miech-KA-nha do vê-na-IEN-tcha"],
      ["Quanto é o aluguel por mês?", "Ile wynosi czynsz za miesiąc?", "Í-le vê-NÓ-chi tchênch za MIÉ-chonts"],
      ["As contas estão incluídas no preço?", "Czy opłaty są wliczone w cenę?", "tchê o-PUA-tê son vli-TCHÓ-ne f TSÉ-ne"],
      ["Qual é o valor da caução?", "Ile wynosi kaucja?", "Í-le vê-NÓ-chi KAU-tsia"],
      ["Posso ver o apartamento?", "Czy mogę obejrzeć mieszkanie?", "tchê MÓ-gue o-BÉI-jetch miech-KA-nhe"],
      ["O apartamento é mobiliado?", "Czy mieszkanie jest umeblowane?", "tchê miech-KA-nhe iést u-me-blo-VA-ne"],
      ["Preciso de um contrato de aluguel por escrito.", "Potrzebuję pisemnej umowy najmu.", "po-tche-BU-ie pi-SÉM-nei u-MÓ-vê NAI-mu"],
      ["Posso registrar meu endereço aqui?", "Czy mogę się tu zameldować?", "tchê MÓ-gue chien tu za-mel-DÓ-vatch"],
      ["Quando posso me mudar?", "Kiedy mogę się wprowadzić?", "KIÉ-dê MÓ-gue chien fpro-VA-djitch"],
      ["O aquecimento não funciona.", "Ogrzewanie nie działa.", "og-je-VA-nhe nhé DJA-ua"],
      ["Não tem água quente.", "Nie ma ciepłej wody.", "nhé ma TCHÉ-puei VÓ-dê"],
      ["A torneira está vazando.", "Cieknie kran.", "TCHÉK-nhe kran"],
      ["A internet não funciona.", "Internet nie działa.", "in-TÉR-net nhé DJA-ua"],
      ["Onde jogo o lixo?", "Gdzie wyrzucać śmieci?", "gdjé vê-JU-tsatch CHMIÉ-tchi"],
    ],
  },
  {
    slug: "trabalho",
    name: "Trabalho",
    description: "Procurar emprego e o dia a dia no serviço",
    rows: [
      ["Procuro trabalho.", "Szukam pracy.", "CHU-kam PRA-tsê"],
      ["Tenho experiência em...", "Mam doświadczenie w...", "mam do-chfiat-TCHÉ-nhe v"],
      ["Tenho autorização de trabalho.", "Mam zezwolenie na pracę.", "mam zez-vo-LÉ-nhe na PRA-tse"],
      ["Qual é o salário líquido?", "Ile wynosi wynagrodzenie netto?", "Í-le vê-NÓ-chi vê-na-gro-DZÉ-nhe NÉ-to"],
      ["Que tipo de contrato é?", "Jaki to rodzaj umowy?", "IA-ki to RÓ-dzai u-MÓ-vê"],
      ["A que horas eu começo?", "O której zaczynam?", "o KTU-rei za-TCHÊ-nam"],
      ["Quantas horas por semana?", "Ile godzin w tygodniu?", "Í-le GÓ-djin f tê-GÓD-nhu"],
      ["As horas extras são pagas?", "Czy nadgodziny są płatne?", "tchê nad-go-DJI-nê son PUAT-ne"],
      ["Quando recebo o pagamento?", "Kiedy dostanę wypłatę?", "KIÉ-dê dos-TA-ne vê-PUA-te"],
      ["Não estou bem, não vou trabalhar hoje.", "Źle się czuję, nie przyjdę dziś do pracy.", "jle chien TCHU-ie, nhé PCHÊI-de djich do PRA-tsê"],
      ["Preciso de um dia de folga.", "Potrzebuję dnia wolnego.", "po-tche-BU-ie dnha vol-NÉ-go"],
      ["Pode me mostrar como se faz?", "Proszę mi pokazać, jak to zrobić.", "PRÓ-che mi po-KA-zatch, iak to ZRÓ-bitch"],
      ["Pronto, terminei.", "Gotowe.", "go-TÓ-ve"],
      ["Onde eu assino?", "Gdzie mam podpisać?", "gdjé mam pod-PI-satch"],
    ],
  },
  {
    slug: "reparticao-e-documentos",
    name: "Repartição e documentos",
    description: "Urząd, PESEL, cartão de residência",
    rows: [
      ["Quero dar entrada no cartão de residência.", "Chcę złożyć wniosek o kartę pobytu.", "rrtse ZUÓ-jêtch VNHÓ-sek o KAR-te po-BÊ-tu"],
      ["Quero obter o número PESEL.", "Chcę uzyskać numer PESEL.", "rrtse u-ZÊS-katch NU-mer PÉ-sel"],
      ["Quero registrar meu endereço.", "Chcę się zameldować.", "rrtse chien za-mel-DÓ-vatch"],
      ["Quais documentos são necessários?", "Jakie dokumenty są potrzebne?", "IA-kie do-ku-MÉN-tê son po-TCHÉB-ne"],
      ["Onde pego a senha de atendimento?", "Gdzie mogę pobrać numerek?", "gdjé MÓ-gue PÓ-bratch nu-MÉ-rek"],
      ["Tenho horário marcado.", "Mam umówioną wizytę.", "mam u-mu-VIÓ-non vi-ZÊ-te"],
      ["Aqui está o meu passaporte.", "Oto mój paszport.", "Ó-to mui PACH-port"],
      ["Preciso de ajuda para preencher este formulário.", "Potrzebuję pomocy przy wypełnieniu tego formularza.", "po-tche-BU-ie po-MÓ-tsê pchê vê-peu-NHÉ-nhu TÉ-go for-mu-LA-ja"],
      ["É preciso tradução juramentada?", "Czy potrzebne jest tłumaczenie przysięgłe?", "tchê po-TCHÉB-ne iést tuu-ma-TCHÉ-nhe pchê-CHENG-ue"],
      ["Quanto é a taxa?", "Ile wynosi opłata?", "Í-le vê-NÓ-chi o-PUA-ta"],
      ["Quanto tempo demora?", "Jak długo to potrwa?", "iak DUU-go to PÓ-trfa"],
      ["Quando fica pronto?", "Kiedy będzie gotowe?", "KIÉ-dê BEN-dje go-TÓ-ve"],
      ["Um comprovante, por favor.", "Poproszę potwierdzenie.", "po-PRÓ-che po-tfier-DZÉ-nhe"],
      ["Onde eu assino?", "Gdzie mam podpisać?", "gdjé mam pod-PI-satch"],
    ],
  },
  {
    slug: "emergencia",
    name: "Emergência",
    description: "Pedir socorro rápido",
    tip: "Em qualquer emergência na Polônia, ligue 112.",
    rows: [
      ["Socorro!", "Pomocy!", "po-MÓ-tsê"],
      ["Chame uma ambulância!", "Proszę wezwać karetkę!", "PRÓ-che VÉZ-vatch ka-RÉT-ke"],
      ["Chame a polícia!", "Proszę wezwać policję!", "PRÓ-che VÉZ-vatch po-LI-tsie"],
      ["Fogo!", "Pali się!", "PA-li chien"],
      ["Aconteceu um acidente.", "Był wypadek.", "bêu vê-PA-dek"],
      ["Fui roubado(a).", "Okradziono mnie.", "o-kra-DJÓ-no mnhé"],
      ["Meu passaporte sumiu.", "Zginął mi paszport.", "ZGUI-nou mi PACH-port"],
      ["Não sei onde estou.", "Nie wiem, gdzie jestem.", "nhé viém, gdjé IÉS-tem"],
      ["Preciso ir ao hospital.", "Muszę jechać do szpitala.", "MU-che IÉ-rratch do chpi-TA-la"],
      ["Não consigo respirar.", "Nie mogę oddychać.", "nhé MÓ-gue od-DÊ-rratch"],
      ["Alguém está passando mal.", "Ktoś źle się czuje.", "ktoch jle chien TCHU-ie"],
      ["Por favor, ligue para este número.", "Proszę zadzwonić pod ten numer.", "PRÓ-che za-DZVÓ-nitch pod ten NU-mer"],
      ["Onde fica a delegacia?", "Gdzie jest komisariat policji?", "gdjé iést ko-mi-SA-riat po-LI-tsii"],
      ["Me deixe em paz!", "Proszę mnie zostawić!", "PRÓ-che mnhé zos-TA-vitch"],
    ],
  },
  {
    slug: "oficina-e-carro",
    name: "Oficina e carro",
    description: "Mecânico, pneus e posto",
    rows: [
      ["Meu carro quebrou.", "Zepsuł mi się samochód.", "ZÉP-suu mi chien sa-MÓ-rrut"],
      ["O carro não liga.", "Samochód nie odpala.", "sa-MÓ-rrut nhé od-PA-la"],
      ["A bateria descarregou.", "Rozładował się akumulator.", "roz-ua-DÓ-vau chien a-ku-mu-LA-tor"],
      ["Estou com um pneu furado.", "Mam przebitą oponę.", "mam pche-BI-ton o-PÓ-ne"],
      ["Preciso de um guincho.", "Potrzebuję lawety.", "po-tche-BU-ie la-VÉ-tê"],
      ["Quero trocar o óleo.", "Chcę wymienić olej.", "rrtse vê-MIÉ-nitch Ó-lei"],
      ["Os freios estão fazendo barulho.", "Hamulce hałasują.", "rra-MUL-tse rra-ua-SU-ion"],
      ["Acendeu uma luz no painel.", "Świeci się kontrolka.", "CHFIÉ-tchi chien kon-TRÓL-ka"],
      ["Quero trocar os pneus pelos de inverno.", "Chcę wymienić opony na zimowe.", "rrtse vê-MIÉ-nitch o-PÓ-nê na ji-MÓ-ve"],
      ["Quero fazer a inspeção veicular.", "Chcę zrobić przegląd techniczny.", "rrtse ZRÓ-bitch PCHÉ-glont terr-NHITCH-nê"],
      ["Quanto vai custar o conserto?", "Ile będzie kosztować naprawa?", "Í-le BEN-dje koch-TÓ-vatch na-PRA-va"],
      ["Para quando fica pronto?", "Na kiedy będzie gotowy?", "na KIÉ-dê BEN-dje go-TÓ-vê"],
      ["Tanque cheio, por favor.", "Do pełna, poproszę.", "do PÉU-na, po-PRÓ-che"],
      ["Onde fica o posto de gasolina mais próximo?", "Gdzie jest najbliższa stacja benzynowa?", "gdjé iést nai-BLIJ-cha STA-tsia ben-zê-NÓ-va"],
    ],
  },
];

export const categories: Category[] = raw.map((c) => ({
  slug: c.slug,
  name: c.name,
  description: c.description,
  ...(c.tip ? { tip: c.tip } : {}),
  phrases: c.rows.map(([pt, pl, pron], i) => ({
    id: `${c.slug}-${i + 1}`,
    categorySlug: c.slug,
    pt,
    pl,
    pron,
  })),
}));

export const allPhrases: Phrase[] = categories.flatMap((c) => c.phrases);

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

/** Minúsculas e sem acentos, para a busca aceitar "farmacia" ou "dziekuje". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function searchPhrases(query: string): Phrase[] {
  const q = normalize(query);
  if (!q) return [];
  return allPhrases.filter((p) => normalize(p.pt).includes(q) || normalize(p.pl).includes(q));
}

/** A mesma frase durante o dia inteiro, mudando a cada dia. */
export function phraseOfTheDay(date: Date): Phrase {
  const day = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000,
  );
  const phrase = allPhrases[day % allPhrases.length];
  if (!phrase) throw new Error("Sem frases cadastradas");
  return phrase;
}

/** Atalhos da tela inicial: cada um abre a categoria gratuita correspondente. */
export const quickSituations = [
  { slug: "transporte", label: "Tram e ônibus" },
  { slug: "mercado-e-compras", label: "Mercado" },
  { slug: "medico-e-farmacia", label: "Farmácia e médico" },
  { slug: "trabalho", label: "Trabalho" },
  { slug: "reparticao-e-documentos", label: "Repartição e documentos" },
  { slug: "emergencia", label: "Emergência" },
] as const;
