// Larry spike variant D: flame spikes (temporary preview variant).
export default {
  id: 'larrysp4',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -57 -30 -46 -48 Q -52 -66 -36 -64 Q -34 -82 -18 -72 Q -14 -92 0 -80 Q 8 -94 18 -78 Q 34 -84 34 -66 Q 50 -66 46 -48 Q 56 -28 50 2 Q 44 -22 25 -29 Q 4 -36 -15 -29 Q -36 -22 -50 2 Z"/>
                </g>`,
  }),
};
