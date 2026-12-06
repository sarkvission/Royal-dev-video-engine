// Larry hero hairstyle 12: swept quiff (temporary preview variant).
export default {
  id: 'larryhero2',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -51 4 Q -56 -34 -34 -52 Q -8 -72 22 -64 Q 44 -58 50 -34 Q 53 -16 50 4 Q 46 -18 30 -26 Q 8 -34 -14 -28 Q -38 -20 -51 4 Z"/>
                <path d="M -30 -52 Q -6 -66 20 -60 Q 6 -50 -12 -46 Q -24 -44 -30 -52 Z" opacity=".55"/>
                </g>`,
  }),
};
