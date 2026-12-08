import site from "./site.module.css";

// Each release gets a flat colour block, in shelf order.
const blocks = [site.blockOrange, site.blockBlue, site.blockInk];

export function blockClass(index: number) {
  return blocks[index % blocks.length];
}
