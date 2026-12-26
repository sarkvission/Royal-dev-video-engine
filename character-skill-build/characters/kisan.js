// Kisan — ORIGINAL farmer hero for Panchi-style moral stories (2026-12-12).
// Built from scratch for our own engine, using the 250+ bought rig sheets
// ONLY as style references (kurta, dhoti, gamchha, moustache, proportions).
// No PNG sheet art is used — clean SVG rig, so he walks, talks, expresses
// and takes props exactly like Larry/Karry.
//
//   · base 'surgeon' + `kit.bodies.adult` — a grown man, not a child
//   · `kit.hair.sidePart()` — neat side-parted black hair
//   · `kit.parts.moustache()` — big farmer moustache
//   · `kit.outfits.plainCoat` as a long white kurta (buttons in accessories)
//   · dhoti in cream, simple brown sandals
//   · red gamchha (scarf) around the neck — the farmer's signature
export default {
  id: 'kisan',
  base: 'surgeon',
  define: (base, kit) => ({
    ...base,
    ...kit.outfits.plainCoat,
    ...kit.bodies.adult,
    name: 'Kisan',
    // White cloth pagdi (turban) — the poor farmer's signature. Rough short
    // hair underneath; the neat side-part looked like a rich seth.
    hat: (p, c) => `
      <g id="${p}-hat" fill="#f2ead6" stroke="#b9a986" stroke-width="1">
        <path d="M -52 -18 Q -58 -58 -20 -66 Q 10 -72 38 -58 Q 56 -46 52 -18 Q 48 -34 30 -42 Q 0 -50 -28 -40 Q -46 -32 -52 -18 Z"/>
        <path d="M -52 -18 Q -20 -30 52 -18" fill="none" stroke="#b9a986" stroke-width="1.2"/>
        <path d="M -30 -58 Q 0 -66 28 -56" fill="none" stroke="#b9a986" stroke-width="1"/>
        <path d="M 44 -30 Q 58 -22 54 -8 Q 48 -2 40 -8 Q 46 -18 44 -30 Z"/>
      </g>`,
    hair: kit.hair.crop(),
    beard: (p, c) => kit.parts.moustache(c, { width: 23 }),
    torsoWidth: 1.1,
    legThickness: 1.05,
    stoop: 0.25,
    restPose: { ...base.restPose, upperArmL: 10, upperArmR: 10, forearmL: -12, forearmR: -12, smile: 0.85, mouthOpen: 0.15 },
    brows: { halfLength: 11, thickness: 4.4, arch: 1.6, taper: 0.4, slant: 0.6 },
    colors: {
      ...base.colors,
      skin: '#e2ac7c',
      hair: '#221a14', hairHighlight: '#4a3527', brows: '#221a14',
      top: '#e9e1cb', topShadow: '#cfc4a4', lineStroke: '#8a7a52', innerShirt: '#e9e1cb',
      trousers: '#e6dcc0', shoes: '#2e2a26', accent: '#c0392b',
    },
    // Kurta placket buttons + red gamchha draped around the neck.
    accessories: (p, c) => `
      <g id="${p}-accessories">
        <path d="M 0 -58 V 38" stroke="${c.lineStroke}" stroke-width="1.1"/>
        ${[-44, -26, -8, 10, 28].map((y) => `<circle cx="3" cy="${y}" r="2.6" fill="#8a7a52" stroke="${c.lineStroke}" stroke-width="0.8"/>`).join('')}
        <path d="M -30 -64 Q 0 -52 30 -64 L 34 -56 Q 0 -42 -34 -56 Z" fill="#c0392b"/>
        <path d="M -24 -56 L -18 -6 L -8 -6 L -12 -54 Z" fill="#c0392b"/>
        <path d="M 24 -56 L 18 -6 L 8 -6 L 12 -54 Z" fill="#c0392b"/>
        <path d="M -24 -56 L -18 -6 L -8 -6 L -12 -54 Z M 24 -56 L 18 -6 L 8 -6 L 12 -54 Z" fill="none" stroke="#922b21" stroke-width="0.8"/>
        <g id="${p}-patch">
          <rect x="14" y="14" width="16" height="12" rx="1.5" fill="#d8cba6" stroke="${c.lineStroke}" stroke-width="0.9" stroke-dasharray="2.5 2"/>
        </g>
      </g>`,
    shoulderAccessories: () => '',
    // Professional closed shoes like the reference Kisaan sheet: dark rounded
    // shoe covering the foot, with a sole — not flat sandals.
    shoes: (p, side, c, ankleY) => `
      <g id="${p}-ban${side}">
        <path d="M -12 ${ankleY - 8} q -2 -6 4 -7 l 4 -1 q 8 -1 12 4 q 4 4 3 10 v 4 q 0 6 -6 6 h -11 q -6 0 -6 -6 z" fill="${c.shoes}"/>
        <path d="M -12 ${ankleY + 8} q 12 3 24 0 v 2 q 0 4 -4 4 h -16 q -4 0 -4 -4 z" fill="#17130f"/>
        <path d="M -11 ${ankleY - 2} q 11 2 22 0" stroke="#4a4238" stroke-width="1.2" fill="none"/>
      </g>`,
  }),
};
