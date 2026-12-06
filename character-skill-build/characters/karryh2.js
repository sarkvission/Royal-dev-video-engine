// Karry beauty preview 1: reference look — long open hair, pink headband,
// pink jacket, blue cargo pants, pink-white sneakers, clasped hands.
export default {
  id: 'karryh2',
  base: 'karry',
  define: (base, kit) => ({
    ...base,
    name: 'Karry',
    hair: kit.hair.ponytail(),
    colors: {
      ...base.colors,
      hair: '#3a2418', hairHighlight: '#6a4530',
      top: '#f23d8e', topShadow: '#d12a74', lineStroke: '#a81e5c',
      trousers: '#2f6db3', shoes: '#ffffff', accent: '#f23d8e',
      ma: '#f28ba8',
    },
    faceExtras: () => `
      <path d="M -34 -18 A 38 38 0 0 1 34 -18" stroke="#f23d8e" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    restPose: { ...base.restPose, upperArmL: 18, forearmL: -85, upperArmR: 18, forearmR: -85, handL: 'nam', handR: 'nam', smile: 1.0, mouthOpen: 0.35 },
  }),
};
