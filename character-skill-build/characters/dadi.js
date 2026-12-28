// Dadi — alag IP character (2026-12-28 rebuild): smallRound face, droopy aankh, flatLine naak, greyBun baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'dadi',
  base: 'nurse',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Dadi", "body": "adult", "face": "round", "skin": "wheat", "hairStyle": "greyBun", "hairColor": "#e8e8e2", "outfit": "shirt", "top": "#7a5a9e", "trousers": "#eec39a", "lower": {"length": 1.5, "flare": 7}, "acc": ["dupatta:#9a7ab8"], "faceEx": ["glassesSq:#7a5a9e", "bindi:#7a5a9e", "crowFeet", "cheekLines", "earSmall"], "stoop": 0.45, "shoeStyle": "sandal", "smile": 0.85, "browColor": "#cfcfc8", "mouthOpen": 0.26, "props": {"torsoWidth": 1.18, "torsoScale": 0.88, "legThickness": 1.1}, "ip": {"faceShape": {"halfWidth": 45.2, "crownHeight": 48.4, "chinLength": 46.2, "widestY": -2, "foreheadSquareness": 0.04, "jawSquareness": -0.06, "foreheadWidth": 1.02, "chinWidth": 0.95}, "eye": "droopy", "nose": "flatLine", "eyeX": 20.9, "eyeY": -0.3, "eyeSize": 1.095, "browX": 19.3, "browY": -14.7, "brows": {"halfLength": 9.6, "thickness": 2.4, "arch": 4, "taper": 0.6, "slant": -2}, "mouthY": 35.4, "mouthWidth": 1.105, "lipWidth": 1.46, "lips": "#c25a6b", "noseSize": 1.03, "noseY": -2.4, "cheekX": 26.2, "cheekY": 28.4, "cheekR": 4.3, "earX": 50.2, "iris": "#6b3a2a", "chinY": 46.2, "faceHalf": 45.2, "cheekColor": "#e9bf97"}}),
};
