// Larry spike variant J: double-layer spikes (temporary preview variant).
export default {
  id: 'larrysp10',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -56 -27 -46 -44 L -44 -66 L -30 -54 L -21 -78 L -8 -60 L 2 -84 L 12 -60 L 25 -76 L 32 -54 L 45 -64 L 46 -42 Q 55 -26 50 2 Q 44 -21 25 -29 Q 4 -36 -15 -29 Q -36 -22 -50 2 Z"/>
                <path d="M -34 -34 L -26 -50 L -16 -38 L -6 -54 L 4 -40 L 14 -52 L 24 -38 L 32 -48 L 34 -32 Q 16 -26 -2 -27 Q -20 -28 -34 -34 Z" opacity=".45"/>
                </g>`,
  }),
};
