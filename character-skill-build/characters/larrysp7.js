// Larry spike variant G: messy hero spikes (temporary preview variant).
export default {
  id: 'larrysp7',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -58 -24 -48 -40 L -54 -58 L -36 -50 L -30 -74 L -14 -56 L -2 -84 L 8 -58 L 24 -76 L 28 -52 L 48 -60 L 44 -38 Q 56 -22 50 2 Q 43 -20 24 -27 Q 2 -33 -18 -27 Q -38 -20 -50 2 Z"/>
                </g>`,
  }),
};
