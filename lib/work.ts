// Tattoo gallery — curated, professionally licensed photography (Unsplash License,
// no attribution required). Credits kept here for internal traceability only.
//
// id                                    | credit
// 1570168983832-8989dae1522e            | Agathè Lov
// 1675621992781-991ec29f9131            | Shashi Chaturvedula
// 1675622086392-3d93006444c0            | Shashi Chaturvedula
// 1629933026668-4c2fe906ba2b            | Samuel Regan-Asante
// 1539487759015-f02dd1a33d6a            | Benedict Tahjar
// 1562379825-415aea84ebcf               | Steven Erixon
// 1566360897115-7c6bf96cea01            | Mee Nee
// 1627960630431-270d04164a22            | Thamara Maura
// 1531951829979-d658d7e5e8a6            | Paul Pastourmatzis
// 1651692883249-ed36b3523419            | Graham Mansfield
// 1704345911745-f2524e8b76f6            | Farshid Jhm.Moghadam

export type BodyRegion = "pulso" | "antebraco" | "mao" | "braco";

export interface WorkPiece {
  slug: string;
  src: string;
  alt: string;
  region: BodyRegion;
  style: string;
  /** Shown in the home preview grid. */
  featured: boolean;
}

function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}?q=80&w=1200&auto=format&fit=crop`;
}

export const works: WorkPiece[] = [
  {
    slug: "linha-fina-antebraco-01",
    src: unsplash("1570168983832-8989dae1522e"),
    alt: "Tatuagem fine line em tom de cinza no antebraço",
    region: "antebraco",
    style: "Fine line",
    featured: true,
  },
  {
    slug: "minimalista-pulso-01",
    src: unsplash("1675621992781-991ec29f9131"),
    alt: "Tatuagem minimalista delicada no pulso",
    region: "pulso",
    style: "Fine line",
    featured: true,
  },
  {
    slug: "minimalista-pulso-02",
    src: unsplash("1675622086392-3d93006444c0"),
    alt: "Mão com tatuagem delicada no pulso",
    region: "pulso",
    style: "Fine line",
    featured: false,
  },
  {
    slug: "preto-branco-pulso-01",
    src: unsplash("1629933026668-4c2fe906ba2b"),
    alt: "Tatuagem preto e branco fine line no pulso",
    region: "pulso",
    style: "Fine line",
    featured: true,
  },
  {
    slug: "delicada-pulso-01",
    src: unsplash("1539487759015-f02dd1a33d6a"),
    alt: "Pessoa mostrando tatuagem delicada no pulso",
    region: "pulso",
    style: "Pontilhismo",
    featured: false,
  },
  {
    slug: "floral-braco-01",
    src: unsplash("1562379825-415aea84ebcf"),
    alt: "Tatuagem floral fine line no braço",
    region: "braco",
    style: "Fine line floral",
    featured: true,
  },
  {
    slug: "delicada-mao-01",
    src: unsplash("1566360897115-7c6bf96cea01"),
    alt: "Tatuagem delicada na mão",
    region: "mao",
    style: "Fine line",
    featured: true,
  },
  {
    slug: "preto-pulso-02",
    src: unsplash("1627960630431-270d04164a22"),
    alt: "Tatuagem preta fine line no pulso",
    region: "pulso",
    style: "Fine line",
    featured: false,
  },
  {
    slug: "minimalista-mao-02",
    src: unsplash("1531951829979-d658d7e5e8a6"),
    alt: "Mão com tatuagem minimalista delicada",
    region: "mao",
    style: "Pontilhismo",
    featured: true,
  },
  {
    slug: "fine-line-braco-02",
    src: unsplash("1651692883249-ed36b3523419"),
    alt: "Tatuagens fine line no braço",
    region: "braco",
    style: "Fine line",
    featured: false,
  },
  {
    slug: "fine-line-braco-03",
    src: unsplash("1704345911745-f2524e8b76f6"),
    alt: "Tatuagem fine line no braço",
    region: "braco",
    style: "Fine line",
    featured: false,
  },
];

export function getFeaturedWorks(): WorkPiece[] {
  return works.filter((w) => w.featured);
}

export function getRegions(): BodyRegion[] {
  return Array.from(new Set(works.map((w) => w.region)));
}
