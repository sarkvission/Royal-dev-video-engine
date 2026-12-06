// Larry hero hairstyle 15: wavy volume (temporary preview variant).
export default {
  id: 'larryhero5',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -51 4 Q -60 -26 -44 -46 Q -48 -62 -30 -66 Q -26 -80 -8 -76 Q 2 -88 16 -76 Q 34 -80 38 -64 Q 54 -58 50 -42 Q 58 -24 50 4 Q 44 -20 26 -28 Q 4 -34 -16 -28 Q -37 -21 -51 4 Z"/>
                </g>`,
  }),
};
