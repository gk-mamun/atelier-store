export type Photo = { src: string; alt: string };

/* Unsplash resizes at the source, so the optimizer never fetches full originals. */
export const unsplash = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=80&fm=jpg`;
