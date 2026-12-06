// Larry prop preview: sunglasses (temporary preview variant).
export default {
  id: 'karryprop1',
  base: 'karryh11',
  define: (base) => ({
    ...base,
    name: 'Larry',
    heldItemR: (p, c) => `
      <g transform="translate(0 8) rotate(100)">
        <path d="M -16 -4 Q -14 -7 -6 -5 Q -2 -3 -2 1 Q -2 6 -8 7 Q -15 7 -16 2 Q -17 -2 -16 -4 Z" fill="#14181f" stroke="#f02486" stroke-width="1.6"/>
        <path d="M 16 -4 Q 14 -7 6 -5 Q 2 -3 2 1 Q 2 6 8 7 Q 15 7 16 2 Q 17 -2 16 -4 Z" fill="#14181f" stroke="#f02486" stroke-width="1.6"/>
        <path d="M -2 -2 Q 0 -3 2 -2" stroke="#f02486" stroke-width="1.6" fill="none"/>
      </g>`,
    restPose: { ...base.restPose, handR: 'fist' },
    faceExtras: (p, c) => `
      <g id="${p}-sunglasses">
        <defs><linearGradient id="${p}-lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a4a5f"/><stop offset="1" stop-color="#10141c"/>
        </linearGradient></defs>
        <path d="M -44 -8 L -50 -14 M 44 -8 L 50 -14" stroke="#1a1a1a" stroke-width="3" stroke-linecap="round"/>
        <path d="M -44 -10 Q -38 -16 -18 -12 Q -4 -8 -4 0 Q -4 12 -16 14 Q -36 14 -42 4 Q -46 -4 -44 -10 Z" fill="url(#${p}-lens)" stroke="#f02486" stroke-width="2.4"/>
        <path d="M 44 -10 Q 38 -16 18 -12 Q 4 -8 4 0 Q 4 12 16 14 Q 36 14 42 4 Q 46 -4 44 -10 Z" fill="url(#${p}-lens)" stroke="#f02486" stroke-width="2.4"/>
        <path d="M -4 -2 Q 0 -4 4 -2" stroke="#1a1a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M -36 -4 l 10 12 M 10 -4 l 10 12" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>
        <path d="M -44 -10 Q -30 -16 -14 -12 M 14 -12 Q 30 -16 44 -10" stroke="#f02486" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".5"/>
      </g>`,
  }),
};
