// Larry spike variant E: soft hero spikes (temporary preview variant).
export default {
  id: 'larrysp5',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -55 -27 -45 -43 Q -46 -58 -32 -54 Q -28 -68 -14 -60 Q -6 -74 6 -62 Q 18 -72 26 -58 Q 40 -62 42 -46 Q 54 -30 50 2 Q 44 -21 25 -29 Q 4 -36 -15 -29 Q -36 -22 -50 2 Z"/>
                </g>`,
  }),
};
