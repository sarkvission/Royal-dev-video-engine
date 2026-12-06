// Larry hero hairstyle 13: mohawk hero (temporary preview variant).
export default {
  id: 'larryhero3',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 0 Q -54 -24 -46 -38 Q -30 -48 -16 -46 L -14 -70 L -4 -56 L 2 -80 L 10 -58 L 20 -74 L 24 -50 Q 40 -46 47 -36 Q 54 -22 50 0 Q 44 -20 26 -27 Q 4 -33 -16 -27 Q -36 -21 -50 0 Z"/>
                </g>`,
  }),
};
