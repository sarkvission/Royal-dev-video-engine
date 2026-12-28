// Guddi — alag IP character (2026-12-28 rebuild): wideRound face, bead aankh, button naak, twinBraids baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'guddi',
  base: 'girl',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Guddi", "body": "child", "face": "round", "skin": "fair", "hairStyle": "ponyHigh", "hairColor": "#6b3a1a", "outfit": "dress", "top": "#f27ba7", "trousers": "#f6d7b8", "lower": {"length": 0.85, "flare": 7}, "faceEx": ["dimples", "freckles", "earRound"], "shoeStyle": "sneaker", "soleColor": "#ffffff", "smile": 1, "mouthOpen": 0.45, "props": {"headSize": 1.74, "torsoScale": 0.72, "legScale": 0.42, "torsoWidth": 1.18}, "ip": {"faceShape": {"halfWidth": 55.2, "crownHeight": 46.4, "chinLength": 44.2, "widestY": 2, "foreheadSquareness": 0.1, "jawSquareness": -0.12, "foreheadWidth": 1, "chinWidth": 0.88}, "eye": "bead", "nose": "button", "eyeX": 17.05, "eyeY": 3.3, "eyeSize": 1.095, "browX": 15.45, "browY": -16.5, "brows": {"halfLength": 8.8, "thickness": 2.7, "arch": 4.8, "taper": 0.5, "slant": -3}, "mouthY": 31.6, "mouthWidth": 0.78, "lipWidth": 1.72, "lips": "#c25a6b", "noseSize": 0.85, "noseY": -1.6, "cheekX": 32.0, "cheekY": 24.6, "cheekR": 4.3, "earX": 58.4, "iris": "#6b3a2a", "chinY": 44.2, "faceHalf": 55.2, "cheekColor": "#edcfb1"}}),
};
