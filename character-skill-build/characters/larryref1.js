// Larry reference hairstyle: swept hero spikes (from user's reference image).
export default {
  id: 'larryref1',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `<g id="${p}-hair-front" fill="${c.hair}">
                <path d="M -50 4 Q -58 -22 -50 -38 L -56 -52 L -38 -46 L -34 -66 L -18 -54 L -6 -76 L 6 -60 L 24 -78 L 30 -58 L 48 -66 L 48 -46 L 58 -52 L 52 -32 Q 56 -16 50 4 Q 46 -18 30 -26 Q 10 -33 -10 -27 Q -34 -20 -50 4 Z"/>
                <path d="M -30 -52 Q -8 -64 16 -60" stroke="${c.hairHighlight || c.hair}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
                </g>`,
  }),
};
