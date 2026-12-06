// Larry spike variant A: anime tall spikes (temporary preview variant).
export default {
  id: 'larrysp1',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -56 -28 -47 -44 L -46 -68 L -32 -54 L -24 -82 L -10 -62 L 0 -90 L 10 -62 L 24 -80 L 31 -56 L 45 -66 L 46 -42 Q 55 -26 50 2 Q 44 -21 25 -29 Q 4 -36 -15 -29 Q -36 -22 -50 2 Z"/>
                </g>`,
  }),
};
