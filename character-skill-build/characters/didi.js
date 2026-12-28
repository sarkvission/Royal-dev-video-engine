// Didi — alag IP character (2026-12-28 rebuild): longOval face, almond aankh, longBridge naak, ponytail baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'didi',
  base: 'nurse',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Didi", "body": "adult", "face": "oval", "skin": "wheat", "hairStyle": "bunSide", "hairColor": "#241a12", "outfit": "plainCoat", "top": "#e05a8a", "trousers": "#f4efe4", "emblem": "kurta", "emblemColor": "#e05a8a", "acc": ["dupatta:#f7a8c4"], "faceEx": ["bindi", "earrings", "earSmall"], "shoeStyle": "jutti", "smile": 0.85, "mouthOpen": 0.22, "props": {"torsoWidth": 1.0, "armThickness": 0.68}, "ip": {"faceShape": {"halfWidth": 47.8, "crownHeight": 58.4, "chinLength": 61.1, "widestY": -8, "foreheadSquareness": 0.02, "jawSquareness": -0.04, "foreheadWidth": 1, "chinWidth": 0.96}, "eye": "almond", "nose": "longBridge", "eyeX": 17.05, "eyeY": 0.6, "eyeSize": 1.26, "browX": 17.05, "browY": -12.9, "brows": {"halfLength": 10.8, "thickness": 2.9, "arch": 3.8, "taper": 0.55, "slant": -1}, "mouthY": 31.6, "mouthWidth": 0.91, "lipWidth": 2.11, "lips": "#a84a3f", "noseSize": 1.57, "noseY": 2.4, "cheekX": 27.7, "cheekY": 24.6, "cheekR": 2.2, "earX": 50.1, "iris": "#7a4a1a", "chinY": 61.1, "faceHalf": 47.8, "cheekColor": "#e3ba93"}}),
};
