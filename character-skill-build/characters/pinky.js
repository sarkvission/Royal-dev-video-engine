// Pinky — alag IP character (2026-12-28 rebuild): wideRound face, bead aankh, button naak, curlyBob baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'pinky',
  base: 'girl',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Pinky", "body": "child", "face": "round", "skin": "fair", "hairStyle": "curlyBob", "hairColor": "#8a4a2a", "outfit": "hoodie", "top": "#f7a8c4", "trousers": "#7a9cc9", "faceEx": ["dimples", "earRound"], "shoeStyle": "sneaker", "soleColor": "#f27ba7", "smile": 1, "mouthOpen": 0.4, "props": {"torsoWidth": 1.24, "torsoScale": 0.84, "legThickness": 1.2}, "ip": {"faceShape": {"halfWidth": 58.8, "crownHeight": 46.4, "chinLength": 45.1, "widestY": 2, "foreheadSquareness": 0.1, "jawSquareness": -0.12, "foreheadWidth": 1, "chinWidth": 0.88}, "eye": "bead", "nose": "button", "eyeX": 20.9, "eyeY": -3.0, "eyeSize": 1.26, "browX": 20.9, "browY": -18.3, "brows": {"halfLength": 9, "thickness": 2.8, "arch": 4.6, "taper": 0.5, "slant": -3}, "mouthY": 35.4, "mouthWidth": 1.235, "lipWidth": 1.85, "lips": "#a84a3f", "noseSize": 0.94, "noseY": 1.6, "cheekX": 34.1, "cheekY": 28.4, "cheekR": 2.2, "earX": 62.9, "iris": "#7a4a1a", "chinY": 45.1, "faceHalf": 58.8, "cheekColor": "#efd1b3"}}),
};
