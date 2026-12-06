// Larry spike variant I: spiky fringe down (temporary preview variant).
export default {
  id: 'larrysp9',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 4 Q -56 -28 -44 -46 L -42 -62 L -28 -52 L -18 -70 L -6 -56 L 4 -74 L 14 -56 L 26 -68 L 32 -50 L 45 -58 L 46 -40 Q 55 -22 50 4 Q 46 -12 38 -18 L 30 -8 L 20 -20 L 10 -9 L 0 -21 L -10 -10 L -20 -20 L -30 -9 L -39 -17 Q -47 -8 -50 4 Z"/>
                </g>`,
  }),
};
