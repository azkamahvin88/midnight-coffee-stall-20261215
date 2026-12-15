// differences.js — the registry of all 44 differences.
// Coordinates are panel-local (604 x 520). `r` is the generous click
// radius; `alt` gives a second accepted spot for props that move
// (a curtain or broom that leans the other way).

export const SCENES = [
  {
    id: 'stall',
    name: 'Stall Front',
    blurb: 'The whole warung under a midnight sky.',
    differences: [
      { x: 520, y: 62, r: 44, label: 'A cloud crosses the moon' },
      { x: 178, y: 96, r: 40, label: 'Sign emblem: cup becomes a star' },
      { x: 466, y: 172, r: 40, label: 'One awning stripe repainted coral' },
      { x: 302, y: 232, r: 42, label: 'The middle lamp goes dark' },
      { x: 132, y: 338, r: 42, label: 'Menu swaps indomie for milk' },
      { x: 292, y: 268, r: 40, label: 'Coffee jar becomes sugar' },
      { x: 480, y: 248, r: 42, label: 'Kettle steam thins out' },
      { x: 84, y: 428, r: 42, label: 'The cat trades scarf colours' },
      { x: 302, y: 402, r: 42, label: 'Two blossoms drop from the plant' },
      { x: 548, y: 428, r: 44, label: 'The bicycle basket vanishes' },
    ],
  },
  {
    id: 'counter',
    name: 'Counter Close-Up',
    blurb: 'Jars, mugs and one very busy kettle.',
    differences: [
      { x: 140, y: 66, r: 42, label: 'Lamp shade swaps teal for coral' },
      { x: 64, y: 132, r: 44, label: 'Calendar date jumps to the 25th' },
      { x: 312, y: 100, r: 46, label: "Tonight's special changes" },
      { x: 516, y: 86, r: 44, label: 'The clock slips past midnight' },
      { x: 236, y: 176, r: 40, label: 'Second mug turns purple' },
      { x: 158, y: 210, r: 42, label: 'A jar loses its red lid' },
      { x: 520, y: 202, r: 44, label: 'Shelf plant bursts into blossom' },
      { x: 140, y: 238, r: 42, label: 'Kettle steam thins out' },
      { x: 330, y: 292, r: 42, label: 'Two spoons go missing' },
      { x: 414, y: 336, r: 42, label: 'Sugar cubes: three become one' },
      { x: 510, y: 292, r: 44, label: 'Cup stack shrinks by one' },
    ],
  },
  {
    id: 'seating',
    name: 'Seating Corner',
    blurb: 'Where the regulars watch the night go by.',
    differences: [
      { x: 71, y: 168, r: 46, alt: { x: 231, y: 168 }, label: 'Curtain slides to the other side' },
      { x: 392, y: 58, r: 46, label: 'Ceiling fan gains a blade' },
      { x: 338, y: 168, r: 48, label: 'Sunrise poster turns to night' },
      { x: 448, y: 150, r: 42, label: 'Wall clock jumps an hour' },
      { x: 549, y: 282, r: 40, label: 'A green book turns red' },
      { x: 172, y: 340, r: 40, label: 'The coffee stops steaming' },
      { x: 222, y: 356, r: 40, label: 'Tote bag loses its pocket' },
      { x: 322, y: 434, r: 42, label: 'Stool cushion turns purple' },
      { x: 240, y: 486, r: 46, label: 'Rug stripe changes colour' },
      { x: 58, y: 400, r: 44, label: 'Corner plant flowers' },
      { x: 420, y: 438, r: 44, label: 'Cat blanket swaps colour' },
    ],
  },
  {
    id: 'kitchen',
    name: 'Back Kitchen',
    blurb: 'Pots, pans, plates and plumbing. Good luck.',
    differences: [
      { x: 64, y: 70, r: 44, label: 'Valve wheel turns teal' },
      { x: 364, y: 86, r: 42, label: 'Full moon shrinks to a crescent' },
      { x: 162, y: 198, r: 46, label: 'The big steel pan is gone' },
      { x: 414, y: 164, r: 44, label: 'Plate stack loses two plates' },
      { x: 540, y: 162, r: 42, label: 'A jar is nearly empty' },
      { x: 517, y: 254, r: 44, label: 'Fridge note is rewritten' },
      { x: 112, y: 280, r: 40, label: 'Pot lid knob changes colour' },
      { x: 384, y: 312, r: 40, label: 'The tap starts dripping' },
      { x: 88, y: 438, r: 40, label: 'One bottle turns amber' },
      { x: 244, y: 470, r: 44, label: 'Sack label: coffee becomes tea' },
      { x: 430, y: 344, r: 42, alt: { x: 470, y: 344 }, label: 'Broom leans the other way' },
      { x: 356, y: 486, r: 42, label: 'A fish lands in the cat bowl' },
    ],
  },
];

export const TOTAL_DIFFERENCES = SCENES.reduce(
  (sum, scene) => sum + scene.differences.length,
  0,
);

// Returns the index of the difference a panel-local click lands on,
// or -1 when the click misses every unfound difference.
export function hitDifference(scene, found, px, py) {
  for (let i = 0; i < scene.differences.length; i++) {
    if (found.has(i)) continue;
    const d = scene.differences[i];
    if (Math.hypot(px - d.x, py - d.y) <= d.r) return i;
    if (d.alt && Math.hypot(px - d.alt.x, py - d.alt.y) <= d.r) return i;
  }
  return -1;
}
