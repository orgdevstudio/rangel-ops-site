/**
 * Mídia real do BiliUp: capturas do aplicativo, ícone, mascote e certificado.
 * Os arquivos originais do projeto do app não são tocados: estas são cópias
 * (capturas) ou derivados (certificado com o CPF mascarado, mascote otimizado).
 */

export type BiliupImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const shot = (name: string, alt: string, width: number, height: number): BiliupImage => ({
  src: `/images/apps/biliup/screenshots/${name}.png`,
  alt,
  width,
  height,
});

export const biliupMedia = {
  icon: {
    src: "/images/apps/biliup/icon-512.png",
    alt: "Ícone do BiliUp: raposa roxa de óculos",
    width: 512,
    height: 512,
  },
  /** Mascote em "Aprendizado no escuro" (tratado em CSS: cinza → cor). */
  mascotNight: {
    src: "/images/apps/biliup/mascote-noite.jpg",
    alt: "Raposa roxa do BiliUp pensativa, estudando à noite diante de um livro aberto",
    width: 1000,
    height: 1095,
  },
  certificate: {
    src: "/images/apps/biliup/certificado.png",
    alt: "Exemplo de certificado de conclusão BiliUp: curso livre de Inglês, nível básico ao intermediário, 40 horas, com código de verificação",
    width: 2860,
    height: 1907,
  },
  screens: {
    journey: shot("jornada", "Aba Jornada do BiliUp com a lista de missões e o progresso geral", 465, 1045),
    mission: shot("missao-intro", "Apresentação da missão Saudações antes de começar", 464, 1046),
    vocabulary: shot("exercicio-vocabulario", "Exercício de vocabulário: ler a cena e escolher a fala certa", 471, 1045),
    sentence: shot("exercicio-frase", "Exercício de construção de frase: arrastar as palavras na ordem correta", 465, 1042),
    completed: shot("missao-concluida", "Tela de missão concluída com a nova habilidade conquistada", 462, 1043),
    journeyAfter: shot("jornada-evolucao", "Jornada após concluir a primeira missão, com a próxima liberada", 470, 1043),
    progress: shot("progresso", "Aba Progresso com os idiomas e as habilidades conquistadas", 463, 1047),
    languages: shot("idiomas", "Seletor de idiomas do BiliUp", 464, 1047),
  },
} as const;

export type BiliupMedia = typeof biliupMedia;
