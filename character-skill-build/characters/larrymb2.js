// Larry man bun variant 2: hero man bun with spiky sides (temporary preview variant).
export default {
  id: 'larrymb2',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <g id="${p}-hair-bun">
                  <ellipse cx="0" cy="-80" rx="18" ry="14"/>
                  <path d="M -8 -88 L -4 -78 M 6 -89 L 4 -79" stroke="${c.hairHighlight || c.hair}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
                </g>
                <path d="M -50 2 Q -56 -26 -46 -42 L -44 -58 L -30 -48 L -18 -62 Q 0 -70 18 -62 L 30 -48 L 44 -58 L 46 -40 Q 55 -24 50 2 Q 44 -20 25 -27 Q 4 -33 -15 -27 Q -36 -20 -50 2 Z"/>
                </g>`,
  }),
};
