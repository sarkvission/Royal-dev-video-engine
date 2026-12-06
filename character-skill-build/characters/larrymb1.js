// Larry man bun variant 1: classic top knot (temporary preview variant).
export default {
  id: 'larrymb1',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <g id="${p}-hair-bun">
                  <ellipse cx="0" cy="-78" rx="17" ry="13"/>
                  <path d="M -10 -84 Q 0 -90 10 -84" stroke="${c.hairHighlight || c.hair}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
                </g>
                <path d="M -50 2 Q -55 -30 -34 -48 Q -16 -62 0 -62 Q 16 -62 34 -48 Q 55 -30 50 2 Q 45 -20 28 -27 Q 8 -33 -12 -27 Q -34 -20 -50 2 Z"/>
                </g>`,
  }),
};
