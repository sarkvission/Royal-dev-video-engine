// Larry spike variant B: front spikes sweep (temporary preview variant).
export default {
  id: 'larrysp2',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -55 -26 -45 -42 L -40 -60 L -26 -50 L -14 -68 L -2 -54 L 10 -70 L 20 -52 L 34 -62 L 40 -44 Q 53 -28 50 2 Q 42 -24 22 -32 Q -2 -40 -22 -31 Q -40 -22 -50 2 Z"/>
                </g>`,
  }),
};
