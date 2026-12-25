/* Placeholder editorial content for the homepage. Products live in the database. */

import { unsplash, type Photo } from "./photos";

export const heroPhoto: Photo = {
  src: unsplash("1724713845952-43c77121cbc2", 2880),
  alt: "Woman in a dark wool coat against a deep red wall",
};

export const outerwearPhoto: Photo = {
  src: unsplash("1560080146-ba5bc1880522", 2880),
  alt: "Woman in a russet wool coat and patterned scarf under a pale sky",
};

/* Product ids for the homepage. The first new arrival is shown large. */
export const newArrivalIds = [
  "pleated-tote",
  "structured-satchel",
  "pointed-slingback",
  "low-lace-up",
  "top-handle-bag",
];
export const coatIds = ["full-length-coat", "check-overcoat"];
export const tailoringIds = ["two-button-suit", "long-belted-jacket", "relaxed-suit"];

export const collections: { category: string; photo: Photo }[] = [
  {
    category: "women",
    photo: {
      src: unsplash("1668952135120-7d997b1b3778", 1600),
      alt: "Woman in a belted camel coat turning toward the camera",
    },
  },
  {
    category: "men",
    photo: {
      src: unsplash("1743097765277-78afd0de6af2", 1600),
      alt: "Man in a black double-breasted suit leaning on a brick wall",
    },
  },
];

export const atelierPhoto: Photo = {
  src: unsplash("1546450658-04cd1b7dfddf", 1600),
  alt: "Hands stitching a small piece of red leather",
};

export const atelierSteps = [
  {
    name: "Pattern",
    line: "Every piece starts as a paper template, traced by hand onto the hide.",
  },
  {
    name: "Cut",
    line: "One person cuts all the panels for a bag, so the grain matches.",
  },
  {
    name: "Stitch",
    line: "Seams are closed with waxed thread that can be opened and repaired.",
  },
];
