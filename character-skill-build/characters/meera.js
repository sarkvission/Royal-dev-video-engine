// Meera — alag IP character (2026-12-28 rebuild): longOval face, almondSoft aankh, longBridge naak, centreLong baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'meera',
  base: 'nurse',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Meera", "body": "adult", "face": "oval", "skin": "wheat", "hairStyle": "centreLong", "hairColor": "#1d140d", "outfit": "shirt", "top": "#1d5a8a", "trousers": "#eec39a", "lower": {"length": 1.5, "flare": 7}, "acc": ["dupatta:#2a7ab5"], "faceEx": ["bindi", "jhumka", "earSmall"], "shoeStyle": "heel", "smile": 0.75, "mouthOpen": 0.18, "props": {"torsoWidth": 0.98, "armThickness": 0.66}, "ip": {"faceShape": {"halfWidth": 46.0, "crownHeight": 58.4, "chinLength": 62.9, "widestY": -8, "foreheadSquareness": 0.02, "jawSquareness": -0.04, "foreheadWidth": 1, "chinWidth": 0.96}, "eye": "almondSoft", "nose": "longBridge", "eyeX": 20.35, "eyeY": -1.2, "eyeSize": 1.04, "browX": 19.55, "browY": -14.7, "brows": {"halfLength": 10.8, "thickness": 2.7, "arch": 4.2, "taper": 0.6, "slant": -1}, "mouthY": 27.8, "mouthWidth": 0.845, "lipWidth": 1.33, "lips": "#8a3f36", "noseSize": 1.21, "noseY": 0.0, "cheekX": 26.7, "cheekY": 20.8, "cheekR": 2.2, "earX": 50.1, "iris": "#2a2a33", "chinY": 62.9, "faceHalf": 46.0, "cheekColor": "#e3ba93"}}),
};
