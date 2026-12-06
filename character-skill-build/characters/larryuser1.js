// Larry user hair code test (temporary preview variant).
export default {
  id: 'larryuser1',
  base: 'larry',
  define: (base) => ({
    ...base,
    name: 'Larry',
    hair: (p, c) => `
<g id="${p}-hair-front" fill="${c.hair}">
  <path d="
    M -52 20
    Q -65 5 -58 -12
    Q -72 -25 -54 -39
    Q -65 -55 -43 -58
    Q -35 -78 -12 -70
    Q 0 -88 16 -78
    Q 34 -87 43 -65
    Q 62 -55 52 -34
    Q 66 -16 52 2
    L 44 20
    L 36 4
    Q 18 -5 0 0
    Q -18 4 -30 20
    L -38 30
    L -39 10
    Z
  "/>
  <g fill="none"
     stroke="${c.hairHighlight || '#634333'}"
     stroke-width="3"
     stroke-linecap="round"
     opacity=".65">
    <path d="M -48 -42 Q -24 -70 4 -66"/>
    <path d="M -32 -54 Q 0 -77 28 -62"/>
    <path d="M -22 -27 Q 8 -49 37 -44"/>
  </g>
</g>`,
  }),
};
