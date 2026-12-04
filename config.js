/* ===== CONVITE DE CASAMENTO: edite só este ficheiro para cada casal ===== */
const CONFIG = {
  tema: "creme",                     // "terracota" | "creme" | "verde"
  musica: "musica.mp3",                  // "gerada" = melodia romântica criada no navegador | "musica.mp3" = o seu ficheiro | "" = sem música
  whatsapp: "258870236227",          // 1.º número que recebe as confirmações: a noiva (com 258)
  whatsappNome: "Gloria",             // nome de quem tem o 1.º número. Vazio = botão genérico
  whatsapp2: "258844151635",         // 2.º número: o noivo (com 258). Vazio = só aparece o 1.º botão
  whatsapp2Nome: "Sergio",            // nome de quem tem o 2.º número
  agenda: "Casamento Gilda & Félix",
  dataHora: "2026-12-25T14:00:00+02:00",
  movimento: { fundo: true, faixas: true },   // fundo = fotos fixas que trocam ao rolar | faixas = fotos em loop entre as secções (false = desliga)

  abertura: {
    monograma: "G&F",
    ola: "Tem um convite à sua espera",       // se o link tiver ?convidado=Maria, mostra "Olá, Maria"
    texto: "Segure para revelar o nosso convite",
    dica: "Mantenha o dedo pressionado no ecrã",
    duracao: 1.8                              // segundos a segurar
  },

  capa: {
    pre: "Vamos casar",
    titulo: ["Gilda", "Félix"],
    cidade: "Inhassoro, Moçambique",
    fotos: ["fotos/1.jpg", "fotos/2.jpg"]     // passam devagar, em ecrã inteiro
  },

  boasvindas: {
    frase: "Com a bênção de Deus e de nossas famílias, temos a alegria de convidar você para celebrar o nosso casamento. A sua presença tornará este dia ainda mais especial.",
    assinatura: "Gilda & Félix"
  },

  /* Famílias (aparecem logo a seguir às boas-vindas) */
  familias: [
    { titulo: "De Ramos", pais: "Gloria Bandane e Dionisio De Ramos" },
    { titulo: "Gotine",   pais: "Regina Ernesto e Paulo Cipriano" }
  ],

  /* A história só aparece se tiver capítulos. Deixe a lista vazia para a esconder. */
  historia: {
    titulo: "A nossa história",
    capitulos: []
  },

  /* Local e dress code (aparecem a seguir ao programa) */
  local: {
    nome: "Inhambane - Inhassoro",
    morada: "Hotel Seta",
    mapa: "https://share.google/yJksp10I4bO3zIDjy",
    //dresscode: "Traje social em tons terrosos e neutros"
  },

  programa: {
    titulo: "O grande dia",
    itens: [
      { hora: "09:00", titulo: "Registro Civil" },
      { hora: "10:00", titulo: "Igreja" },
      { hora: "14:30", titulo: "Salão" }
    ]
  },

  galeria: {
    titulo: "Momentos",
    fotos: [
      { src: "fotos/1.jpg", legenda: "Ao pôr do sol" },
      { src: "fotos/2.jpg", legenda: "Junto ao mar" }
    ]
  },

  rsvp: {
    titulo: "Confirme a sua presença",
    texto: "Por favor confirme!",
    evento: "casamento da Gilda e do Félix",
    maxPessoas: 5
  },

  presentes: {
    titulo: "Presentes",
    texto: "A sua presença é o nosso maior presente. Se desejar presentear-nos:",
    sugestoes: [],                   // ideias dos noivos, para o convidado tocar e escolher. Ex.: ["Jogo de panelas", "Jogo de toalhas"]
    itens: [
      { metodo: "M-Pesa", numero: "84 674 0311", nome: " Felix Paulo Gotine" },
      { metodo: "Emola", numero: "87 961 0273", nome: "Gilda da Gloria Feliciano" }
    ]
  },

  final: { mensagem: "Com amor,", assinatura: "Gilda & Félix" },
  rodape: "Convite digital interativo by Keen Alfaica"
};