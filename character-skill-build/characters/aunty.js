// Aunty — alag IP character (2026-12-28 rebuild): wideRound face, droopy aankh, snub naak, bun baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'aunty',
  base: 'nurse',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Aunty", "body": "adult", "face": "round", "skin": "medium", "hairStyle": "bun", "hairColor": "#4a2a1a", "outfit": "shirt", "top": "#8c2a4a", "trousers": "#e2ac7c", "lower": {"length": 1.5, "flare": 7}, "acc": ["dupatta:#c94a6b"], "faceEx": ["bindi", "jhumka", "moleL", "cheekLines", "earLong"], "shoeStyle": "heel", "smile": 0.8, "props": {"torsoWidth": 1.36, "torsoScale": 0.92, "legThickness": 1.24}, "hairOpts": {"size": 1.05}, "mouthOpen": 0.24, "ip": {"faceShape": {"halfWidth": 56.1, "crownHeight": 46.4, "chinLength": 47.8, "widestY": 2, "foreheadSquareness": 0.1, "jawSquareness": -0.12, "foreheadWidth": 1, "chinWidth": 0.88}, "eye": "droopy", "nose": "snub", "eyeX": 23.1, "eyeY": -3.0, "eyeSize": 1.205, "browX": 23.9, "browY": -19.2, "brows": {"halfLength": 10.4, "thickness": 3.2, "arch": 3.4, "taper": 0.5, "slant": -1}, "mouthY": 28.75, "mouthWidth": 0.975, "lipWidth": 0.68, "lips": "#d98a7a", "noseSize": 1.39, "noseY": 0.8, "cheekX": 32.5, "cheekY": 21.8, "cheekR": 4.3, "earX": 59.3, "iris": "#3a5a3a", "chinY": 47.8, "faceHalf": 56.1, "cheekColor": "#daa677"}}),
};
