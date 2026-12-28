// Mama — alag IP character (2026-12-28 rebuild): trapezoid face, narrow aankh, wide naak, slickBack baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'mama',
  base: 'surgeon',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Mama", "body": "stocky", "face": "square", "skin": "medium", "hairStyle": "slickBack", "hairColor": "#241a12", "outfit": "suit", "top": "#39445a", "trousers": "#39445a", "inner": "#ffffff", "emblemColor": "#b23a3a", "beardStyle": "bigMoustache", "acc": ["goldChain"], "shoeStyle": "formal", "smile": 0.55, "faceEx": ["foreheadLines", "earRound"], "mouthOpen": 0.12, "props": {"torsoWidth": 1.44, "torsoScale": 0.94, "legThickness": 1.3, "armThickness": 1.1}, "ip": {"faceShape": {"halfWidth": 50.0, "crownHeight": 52.4, "chinLength": 58.9, "widestY": -6, "foreheadSquareness": -0.08, "jawSquareness": 0.28, "foreheadWidth": 0.94, "chinWidth": 1.16}, "eye": "narrow", "nose": "wide", "eyeX": 19.8, "eyeY": 6.0, "eyeSize": 1.04, "browX": 19.0, "browY": -11.1, "brows": {"halfLength": 11.6, "thickness": 5, "arch": 0.7, "taper": 0.3, "slant": 2}, "mouthY": 33, "mouthWidth": 1.17, "lipWidth": 1.85, "lips": "#8a3f36", "noseSize": 0.85, "noseY": 1.6, "cheekX": 29.0, "cheekY": 25, "cheekR": 2.2, "earX": 50.5, "iris": "#2a2a33", "chinY": 58.9, "faceHalf": 50.0, "cheekColor": "#d8a476"}}),
};
