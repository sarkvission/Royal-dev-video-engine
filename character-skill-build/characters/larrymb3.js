// Larry man bun variant 3: messy man bun (temporary preview variant).
export default {
  id: 'larrymb3',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <g id="${p}-hair-bun">
                  <ellipse cx="2" cy="-76" rx="16" ry="12"/>
                  <path d="M -6 -86 Q 2 -92 12 -84 M 14 -78 Q 20 -74 18 -68" stroke="${c.hairHighlight || c.hair}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
                </g>
                <path d="M -50 2 Q -57 -28 -44 -46 Q -30 -60 -12 -58 L -6 -48 L 2 -60 L 10 -49 Q 30 -58 42 -44 Q 56 -26 50 2 Q 44 -19 25 -26 Q 3 -32 -15 -26 Q -36 -19 -50 2 Z"/>
                </g>`,
  }),
};
