// Larry hero hairstyle 14: side-swept fringe (temporary preview variant).
export default {
  id: 'larryhero4',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -51 6 Q -57 -30 -30 -54 Q 2 -72 32 -54 Q 54 -40 51 6 Q 50 -14 40 -24 Q 18 -34 -6 -28 Q -30 -22 -44 -8 Q -49 0 -51 6 Z"/>
                <path d="M -44 -10 Q -20 -26 8 -28 Q 26 -28 40 -20 Q 22 -14 -2 -12 Q -26 -10 -44 -10 Z" opacity=".5"/>
                </g>`,
  }),
};
