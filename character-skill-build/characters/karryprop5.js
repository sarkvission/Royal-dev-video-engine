// Larry prop: rose in right hand for propose action.
export default {
  id: 'karryprop5',
  base: 'karryh11',
  define: (base) => ({
    ...base,
    name: 'Larry',
    heldItemR: () => `
      <g transform="translate(-14 10) rotate(90) scale(1.8)">
        <path d="M 0 16 L 0 -27" stroke="#2e7d32" stroke-width="2" stroke-linecap="round"/>
        <path d="M 0 -20 Q -9 -24 -11 -18 Q -5 -14 0 -16 Z" fill="#43a047"/>
        <path d="M 0 -24 Q 9 -28 11 -22 Q 5 -18 0 -20 Z" fill="#43a047"/>
        <circle cx="0" cy="-32" r="9" fill="#d81b3a"/>
        <circle cx="-5" cy="-35" r="5.5" fill="#ef476f"/>
        <circle cx="5" cy="-35" r="5.5" fill="#ef476f"/>
        <circle cx="0" cy="-30" r="4.5" fill="#b3122e"/>
        <path d="M -2.5 -32 a 2.5 2.5 0 1 1 2.5 2.5" stroke="#7f0d22" stroke-width="1.2" fill="none"/>
        <rect x="-6" y="-14" width="12" height="13" rx="3" fill="#f1c3a0"/>
      </g>`,
    proportions: { ...base.proportions, handSize: 1.05 },
    restPose: { ...base.restPose, handR: 'fist', upperArmR: 24, forearmR: -70 },
  }),
};
