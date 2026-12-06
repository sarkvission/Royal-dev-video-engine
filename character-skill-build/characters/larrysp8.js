// Larry spike variant H: fan spikes up (temporary preview variant).
export default {
  id: 'larrysp8',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -54 -24 -44 -40 L -38 -66 L -22 -50 L -12 -76 L 0 -56 L 12 -78 L 22 -52 L 38 -68 L 44 -42 Q 54 -25 50 2 Q 44 -21 25 -29 Q 4 -36 -15 -29 Q -36 -22 -50 2 Z"/>
                </g>`,
  }),
};
