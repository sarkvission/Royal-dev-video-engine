// Larry reference hairstyle 2: swept hero hair from user's hair-shape image.
export default {
  id: 'larryref2',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M 50 6 Q 58 -14 52 -30 L 60 -34 L 50 -44 Q 54 -62 34 -70 L 40 -84 Q 20 -80 8 -70 Q -8 -82 -22 -70 L -44 -74 Q -36 -60 -40 -50 L -58 -46 Q -48 -36 -50 -24 L -60 -16 Q -50 -8 -50 4 Q -48 16 -42 26 L -38 12 L -30 24 L -28 8 Q -16 -2 2 -4 Q 22 -6 36 2 L 42 20 L 46 6 Q 49 4 50 6 Z"/>
                <path d="M -24 -62 Q 2 -72 24 -62" stroke="${c.hairHighlight || c.hair}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
                </g>`,
  }),
};
