// Prints dos trabalhos (em src/assets/work). Só imagens reais dos sites, com alt que descreve
// o que aparece na imagem. Capturas do gabi.archive em 27/11/2026, desktop 1440 × 900.
import type { ImageMetadata } from 'astro';
import gabiHome from '../assets/work/gabi-home.png';
import gabiS2 from '../assets/work/gabi-s2-studio.png';
import gabiTrabalhos from '../assets/work/gabi-trabalhos-a-leste.png';

export interface WorkImage {
  src: ImageMetadata;
  kind: 'desktop' | 'mobile';
  alt: { pt: string; en: string };
}

export const workImages: Record<string, WorkImage[]> = {
  'gabi.archive': [
    {
      src: gabiHome,
      kind: 'desktop',
      alt: {
        pt: 'Página inicial do gabi.archive: colagem com foto da Gabi, chaveiros de estrela, o nome Gabi escrito em pérolas e um menu de etiquetas coloridas.',
        en: 'gabi.archive home page: a collage with a photo of Gabi, star keychains, the name Gabi spelled in pearls and a menu of colored tags.',
      },
    },
    {
      src: gabiTrabalhos,
      kind: 'desktop',
      alt: {
        pt: 'Lista de trabalhos selecionados com o cursor sobre A Leste, que abre fotos de flores do projeto em tela cheia.',
        en: 'Selected work list with the cursor over A Leste, which opens full-screen flower photos from the project.',
      },
    },
    {
      src: gabiS2,
      kind: 'desktop',
      alt: {
        pt: 'Página do case S2 Studio: peça de papelaria da marca com adesivos, sobre fundo preto.',
        en: 'S2 Studio case page: the brand’s stationery piece with stickers, on a black background.',
      },
    },
  ],
};
