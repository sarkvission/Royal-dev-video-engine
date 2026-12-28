// Mami — alag IP character (2026-12-28 rebuild): heartSoft face, lashy aankh, tinyCurve naak, long baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'mami',
  base: 'nurse',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Mami", "body": "adult", "face": "heart", "skin": "fair", "hairStyle": "wavyLong", "hairColor": "#2a1c12", "outfit": "shirt", "top": "#1d7a4a", "trousers": "#f6d7b8", "lower": {"length": 1.5, "flare": 7}, "acc": ["dupatta:#2f9e5f", "mangalsutra"], "faceEx": ["bindi", "sindoor", "jhumka", "moleL", "earSmall"], "shoeStyle": "heel", "smile": 0.85, "mouthOpen": 0.24, "props": {"torsoWidth": 1.06, "armThickness": 0.7}, "ip": {"faceShape": {"halfWidth": 52.8, "crownHeight": 54.4, "chinLength": 57.1, "widestY": -10, "foreheadSquareness": 0.04, "jawSquareness": -0.2, "foreheadWidth": 1.08, "chinWidth": 0.85}, "eye": "lashy", "nose": "tinyCurve", "eyeX": 18.7, "eyeY": 2.4, "eyeSize": 0.985, "browX": 18.7, "browY": -17.4, "brows": {"halfLength": 10.6, "thickness": 2.7, "arch": 4.4, "taper": 0.6, "slant": -2}, "mouthY": 29.7, "mouthWidth": 1.235, "lipWidth": 2.24, "lips": "#e09a8a", "noseSize": 1.48, "noseY": 0.0, "cheekX": 30.6, "cheekY": 22.7, "cheekR": 4.3, "earX": 54.2, "iris": "#8a5a2a", "chinY": 57.1, "faceHalf": 52.8, "cheekColor": "#edcfb1"}}),
};
