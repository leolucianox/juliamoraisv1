// Atmosphere photography (hero, process, studio) — separate from the work
// gallery in lib/work.ts. Unsplash License, no attribution required.
//
// id                                    | credit
// 1564426622559-5af68da63b96            | Collins Lesulie
// 1542744383-8c330d91f4b1               | Thomas Despeyroux
// 1546432635-c2476e6a2a25               | Andrew Leu
// 1526893299283-37e82b1e4da5            | Andrej Lišakov
// 1583213261205-63258746ed4c            | Fallon Michael
// 1516008684536-605574d804ce            | Sherman Yang
// 1704345910291-49168c7631b6            | Farshid Jhm.Moghadam

function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}?q=80&w=1400&auto=format&fit=crop`;
}

export const photos = {
  heroProcess: unsplash("1564426622559-5af68da63b96"),
  aboutPortrait: unsplash("1542744383-8c330d91f4b1"),
  handDetail: unsplash("1546432635-c2476e6a2a25"),
  studioBench: unsplash("1526893299283-37e82b1e4da5"),
  studioInk: unsplash("1583213261205-63258746ed4c"),
  studioSign: unsplash("1516008684536-605574d804ce"),
  aboutAtWork: unsplash("1704345910291-49168c7631b6"),
} as const;
