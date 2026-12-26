// Mantri Ji — fictional cartoon politician for Neta Series (2026-12-19).
// No real leader's name/face. Grandpa base (bald crown, moustache, glasses),
// white kurta (innerShirt) + black jacket (top), stocky build / big belly.
export default {
  id: 'mantri',
  base: 'grandpa',
  define: (base, kit) => ({
    ...base,
    ...kit.bodies.stocky,
    name: 'Mantri Ji',
    torsoWidth: 1.45,
    stoop: 0.15,
    colors: {
      ...base.colors,
      hair: '#e8e8e4', brows: '#cfcfc8',
      top: '#23232b', topShadow: '#101016', lineStroke: '#000000',
      innerShirt: '#ffffff', trousers: '#f2efe6', shoes: '#2a2018', accent: '#c0392b',
    },
    restPose: { upperArmL: 14, upperArmR: 14, forearmL: -20, forearmR: -20, smile: 0.8 },
  }),
};
