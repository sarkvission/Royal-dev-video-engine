// Larry spike variant F: side-swept spikes (temporary preview variant).
export default {
  id: 'larrysp6',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -56 -26 -46 -44 L -30 -62 L -24 -48 L -6 -70 L -2 -52 L 16 -72 L 22 -54 L 40 -66 L 44 -44 Q 55 -27 50 2 Q 44 -21 25 -29 Q 4 -36 -15 -29 Q -36 -22 -50 2 Z"/>
                </g>`,
  }),
};
