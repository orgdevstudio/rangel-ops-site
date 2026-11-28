/**
 * Conteúdo editorial da landing do BiliUp (já disponível na Google Play).
 * Mídia: biliup-media.ts. Fatos de produto (idiomas, pacotes, certificado,
 * conta) conferidos na documentação do app (docs/PRODUCT.md, STATUS.md,
 * CERTIFICATES.md, ACCOUNT_AND_PROFILE.md, ARB de planos).
 */

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.rangel.biliup";

export const biliupLanding = {
  meta: {
    title: "BiliUp | Aprenda idiomas por missões do dia a dia",
    description:
      "BiliUp transforma situações reais em missões de aprendizado: jornadas, lições curtas, progresso claro e certificado de conclusão. Baixe na Google Play.",
  },

  play: {
    href: GOOGLE_PLAY_URL,
    label: "Baixar na Google Play",
    kicker: "Disponível na",
  },

  hero: {
    eyebrow: "Já disponível na Google Play",
    titleBefore: "Aprenda um idioma fazendo o que você faria",
    titleAccent: "na vida real",
    subtitle:
      "Missões curtas com situações do dia a dia, como cumprimentar, pedir um café e fazer compras, para você praticar até conseguir usar o idioma de verdade.",
    secondaryLabel: "Ver como funciona",
    secondaryHref: "#como-funciona",
    notes: ["As 2 primeiras jornadas de inglês são grátis", "Sem moedas", "Seis idiomas"],
    bubbles: [
      { text: "Hello!", className: "left-[-4%] top-[14%]", rot: "-6deg", delay: "0s" },
      { text: "Olá!", className: "right-[-6%] top-[30%]", rot: "5deg", delay: "-2s" },
      { text: "¡Hola!", className: "left-[-8%] bottom-[24%]", rot: "-4deg", delay: "-4s" },
    ],
  },

  story: {
    id: "problema",
    eyebrow: "O ponto de partida",
    title: "Estudar um idioma não é o mesmo que conseguir usá-lo",
    lead: "Você acumula vocabulário e regras e trava na hora de falar. Saber a palavra certa não basta se você não sabe quando, onde e como usá-la.",
    points: [
      {
        title: "Conteúdo sem propósito",
        text: "Listas e capítulos isolados não mostram o que você realmente consegue fazer.",
      },
      {
        title: "Pouco tempo no dia",
        text: "Sessões longas e teóricas cabem mal na rotina de quem estuda pelo celular.",
      },
      {
        title: "Progresso invisível",
        text: "Sem um caminho claro, é difícil sentir evolução e manter a motivação.",
      },
    ],
    imageLabelDark: "Aprendizado no escuro",
    imageLabelLit: "Com uma missão, o caminho aparece",
    resolve: {
      title: "No BiliUp, cada missão é uma situação real",
      text: "Em vez de “hoje é o capítulo 3”, você ouve “hoje você vai aprender a pedir um café”. No fim, sabe dizer o que já consegue fazer.",
    },
  },

  journey: {
    id: "como-funciona",
    eyebrow: "Como funciona",
    title: "Da jornada à habilidade, passo a passo",
    subtitle: "Estas são telas reais do aplicativo.",
    steps: [
      {
        key: "journey",
        title: "Siga a sua jornada",
        text: "A aba Jornada mostra o caminho em ordem: cada missão concluída libera a próxima e o progresso geral fica sempre à vista.",
      },
      {
        key: "mission",
        title: "Entre numa missão",
        text: "Antes de começar, você vê a situação, o que vai praticar e pode manter o áudio das pronúncias ligado.",
      },
      {
        key: "vocabulary",
        title: "Leia a cena e escolha",
        text: "Cada etapa tem uma cena do dia a dia. Você escolhe a fala que combina com a situação.",
      },
      {
        key: "sentence",
        title: "Monte a frase",
        text: "Arraste as palavras para os espaços e veja a resposta ganhar forma na ordem correta.",
      },
      {
        key: "completed",
        title: "Conquiste uma habilidade",
        text: "Ao terminar, você vê o resumo da missão e o que agora consegue fazer no idioma.",
      },
      {
        key: "progress",
        title: "Acompanhe a evolução",
        text: "A aba Progresso mostra os seus idiomas e as habilidades conquistadas em cada um.",
      },
    ],
  },

  features: {
    id: "diferenciais",
    eyebrow: "Diferenciais",
    title: "Feito para aprender com consistência, sem pressão",
    items: [
      {
        key: "journeys",
        title: "Jornadas e missões",
        text: "A primeira jornada, Primeiros passos, reúne Saudações, Apresentações, Pedir um café, Restaurante, Compras e Transporte.",
        size: "wide",
      },
      {
        key: "practice",
        title: "Prática variada",
        text: "Vocabulário, escuta, escolha da resposta, diálogo rápido e construção de frase.",
        size: "normal",
      },
      {
        key: "audio",
        title: "Áudio das expressões",
        text: "Ouça as frases com a voz do aparelho. O app não grava a sua voz.",
        size: "normal",
      },
      {
        key: "progress",
        title: "Progresso por idioma",
        text: "Cada idioma guarda o próprio caminho na sua conta.",
        size: "normal",
      },
      {
        key: "calm",
        title: "Sem moedas, só progresso",
        text: "Nada de moeda virtual para comprar. O foco é o progresso real.",
        size: "wide",
      },
    ],
  },

  languages: {
    id: "idiomas",
    eyebrow: "Idiomas e acesso",
    title: "Seis idiomas. Comece de graça pelo inglês.",
    subtitle:
      "O acesso aos outros idiomas depende do pacote escolhido. Pagamento único pela Google Play, sem mensalidade e sem renovação.",
    items: [
      {
        flag: "🇺🇸",
        name: "Inglês",
        native: "English",
        tier: "free",
        note: "As duas primeiras jornadas de inglês são grátis, com energia para estudar.",
      },
      { flag: "🇫🇷", name: "Francês", native: "Français", tier: "essential" },
      { flag: "🇩🇪", name: "Alemão", native: "Deutsch", tier: "essential" },
      { flag: "🇪🇸", name: "Espanhol", native: "Español", tier: "complete" },
      { flag: "🇮🇳", name: "Hindi", native: "हिन्दी", tier: "complete" },
      { flag: "🇧🇷", name: "Português", native: "Português", tier: "complete" },
    ] as const,
    tiers: {
      free: "Grátis",
      essential: "Essencial",
      complete: "Completo",
    },
    /** Preços conforme D-052 (docs do app). Defina como false para ocultar até conferir na Play Console. */
    showPrices: true,
    packs: [
      {
        key: "free",
        name: "Grátis",
        price: "R$ 0",
        note: "Para começar",
        includes: ["As duas primeiras jornadas de inglês são grátis, com energia para estudar"],
      },
      {
        key: "essential",
        name: "Essencial",
        price: "R$ 19,90",
        note: "Pagamento único",
        includes: ["Inglês, Francês e Alemão", "Todas as missões e jornadas destes idiomas"],
      },
      {
        key: "complete",
        name: "Completo",
        price: "R$ 26,90",
        note: "Pagamento único",
        featured: true,
        includes: ["Os 6 idiomas do BiliUp", "Inclui Espanhol, Hindi e Português"],
      },
    ],
    upgrade: "Já tem o Essencial? O upgrade para o Completo custa só R$ 7,00.",
    fineprint:
      "Os pacotes liberam o catálogo atual de cada idioma, sem vencimento. Valores e disponibilidade seguem a Google Play.",
  },

  certificate: {
    id: "certificado",
    eyebrow: "Certificado de conclusão",
    title: "Concluiu o curso? Leve o certificado.",
    text: "Quando todas as missões disponíveis de um idioma estão concluídas, você pode emitir o certificado de conclusão do curso, com o seu nome, a carga horária e um código de verificação.",
    points: [
      "Emitido só quando você pede, depois de ver uma prévia",
      "CPF é opcional e nunca aparece na página pública de verificação",
      "Código e QR Code permitem conferir o certificado",
    ],
    note: "Certificado de conclusão de curso livre emitido pelo BiliUp. Não substitui certificação oficial.",
    caption: "Exemplo de certificado. O CPF foi ocultado nesta imagem.",
    zoom: "Ampliar certificado",
    close: "Fechar",
  },

  faq: {
    id: "faq",
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
    helpTitle: "Ainda com dúvida?",
    helpText: "Fale com a nossa equipe.",
    helpLabel: "Falar com a equipe",
    helpHref: "/contato",
    items: [
      {
        question: "O que é o BiliUp?",
        answer:
          "É um aplicativo de aprendizado de idiomas baseado em missões. Em vez de capítulos isolados, você pratica situações reais do dia a dia até conseguir usá-las de verdade.",
      },
      {
        question: "Como funciona o aprendizado por missões?",
        answer:
          "Cada missão é uma situação, como cumprimentar alguém ou pedir um café. Você passa por etapas curtas, como vocabulário, escolha da resposta e construção de frase, até concluir a missão e conquistar a habilidade.",
      },
      {
        question: "Quais idiomas posso aprender e quanto custa?",
        answer:
          "Os cursos são Inglês, Francês, Alemão, Espanhol, Hindi e Português. As duas primeiras jornadas de inglês são grátis, com energia para estudar. O pacote Essencial (R$ 19,90) libera Francês e Alemão, e o Completo (R$ 26,90) libera todos os idiomas. São pagamentos únicos pela Google Play, sem assinatura.",
      },
      {
        question: "Preciso criar uma conta para começar?",
        answer:
          "Você pode começar como visitante e criar ou vincular uma conta depois, para proteger o seu progresso. Com conta, o aprendizado acompanha você entre aparelhos.",
      },
      {
        question: "Como funciona o certificado?",
        answer:
          "Ao concluir todas as missões disponíveis de um idioma, você pode emitir o certificado de conclusão desse curso. É um certificado de curso livre emitido pelo BiliUp, com carga horária e código de verificação. Ele não substitui certificação oficial.",
      },
      {
        question: "Como excluo a minha conta e os meus dados?",
        answer:
          "Pelo próprio aplicativo, em Dados pessoais. Se não tiver acesso ao app, use a página de exclusão de conta e dados ou escreva para o suporte.",
      },
    ],
  },

  finalCta: {
    title: "Comece a sua primeira missão hoje",
    subtitle:
      "Baixe o BiliUp na Google Play e aprenda um idioma praticando situações reais.",
    legalTitle: "Documentos",
    legal: [
      { label: "Política de Privacidade", href: "/aplicativos/biliup/politica-de-privacidade" },
      { label: "Exclusão de conta e dados", href: "/aplicativos/biliup/exclusao-de-conta" },
      { label: "Termos de Uso", href: "/legal/termos" },
      { label: "Contato", href: "/contato" },
    ],
    instagram: {
      label: "Instagram",
      soon: "Em breve",
      message: "O Instagram do BiliUp chega em breve.",
    },
  },
} as const;

export type BiliupLanding = typeof biliupLanding;
