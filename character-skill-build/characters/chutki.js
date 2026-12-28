// Chutki — alag IP character (2026-12-28 rebuild): smallRound face, dot aankh, dotPair naak, bunSide baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'chutki',
  base: 'girl',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Chutki", "body": "child", "face": "round", "skin": "wheat", "hairStyle": "bunSide", "hairColor": "#241a12", "outfit": "dress", "top": "#f2d13d", "trousers": "#eec39a", "lower": {"length": 0.8, "flare": 7}, "faceEx": ["freckles", "gapTeeth", "earBig"], "shoeStyle": "sneaker", "soleColor": "#d63a3a", "smile": 1, "props": {"headSize": 1.88, "torsoScale": 0.64, "legScale": 0.34}, "mouthOpen": 0.5, "ip": {"faceShape": {"halfWidth": 47.0, "crownHeight": 48.4, "chinLength": 48.9, "widestY": -2, "foreheadSquareness": 0.04, "jawSquareness": -0.06, "foreheadWidth": 1.02, "chinWidth": 0.95}, "eye": "dot", "nose": "dotPair", "eyeX": 23.1, "eyeY": -0.3, "eyeSize": 1.04, "browX": 22.3, "browY": -15.6, "brows": {"halfLength": 8.4, "thickness": 2.9, "arch": 5, "taper": 0.45, "slant": -4}, "mouthY": 28.75, "mouthWidth": 0.845, "lipWidth": 2.11, "lips": "#8a3f36", "noseSize": 1.48, "noseY": 2.4, "cheekX": 27.3, "cheekY": 21.8, "cheekR": 2.2, "earX": 51.1, "iris": "#2a2a33", "chinY": 48.9, "faceHalf": 47.0, "cheekColor": "#e7bd96"}}),
};
