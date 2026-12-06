// Larry spike variant C: zigzag spikes (temporary preview variant).
export default {
  id: 'larrysp3',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 L -52 -30 L -40 -44 L -42 -64 L -26 -50 L -18 -72 L -6 -54 L 4 -76 L 14 -54 L 28 -70 L 32 -48 L 46 -58 L 46 -40 L 52 -24 L 50 2 Q 43 -20 24 -27 Q 2 -33 -18 -27 Q -38 -20 -50 2 Z"/>
                </g>`,
  }),
};
