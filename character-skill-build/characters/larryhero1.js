// Larry hero hairstyle 11: tall hero spikes (temporary preview variant).
export default {
  id: 'larryhero1',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 2 Q -56 -30 -46 -48 L -44 -74 L -30 -60 L -20 -86 L -8 -66 L 3 -92 L 13 -66 L 27 -84 L 33 -60 L 46 -72 L 46 -46 Q 56 -28 50 2 Q 44 -22 26 -30 Q 6 -37 -14 -30 Q -35 -23 -50 2 Z"/>
                </g>`,
  }),
};
