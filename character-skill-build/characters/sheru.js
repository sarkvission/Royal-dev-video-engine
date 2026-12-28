// Sheru — alag IP character (2026-12-28 rebuild): trapezoid face, narrow aankh, crooked naak, shaggy baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'sheru',
  base: 'surgeon',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Sheru", "body": "stocky", "face": "square", "skin": "brown", "hairStyle": "dreadShort", "hairColor": "#15151c", "outfit": "plainCoat", "top": "#232833", "trousers": "#39445a", "emblem": "kurta", "emblemColor": "#232833", "beardStyle": "fullBeard", "faceEx": ["scar", "jawLine", "earPointy"], "acc": ["goldChain"], "shoeStyle": "formal", "smile": 0.2, "mouthOpen": 0.06, "props": {"torsoWidth": 1.5, "torsoScale": 0.96, "legThickness": 1.36, "armThickness": 1.22}, "ip": {"faceShape": {"halfWidth": 48.2, "crownHeight": 52.4, "chinLength": 56.2, "widestY": -6, "foreheadSquareness": -0.08, "jawSquareness": 0.28, "foreheadWidth": 0.94, "chinWidth": 1.16}, "eye": "narrow", "nose": "crooked", "eyeX": 22.55, "eyeY": 1.5, "eyeSize": 0.82, "browX": 20.95, "browY": -12.0, "brows": {"halfLength": 12, "thickness": 5.4, "arch": 0.4, "taper": 0.25, "slant": 6}, "mouthY": 33.5, "mouthWidth": 1.43, "lipWidth": 1.59, "lips": "#b45a4a", "noseSize": 0.94, "noseY": 0.8, "cheekX": 28.0, "cheekY": 26.5, "cheekR": 2.2, "earX": 52.3, "iris": "#241a12", "chinY": 56.2, "faceHalf": 48.2, "cheekColor": "#c08456"}}),
};
