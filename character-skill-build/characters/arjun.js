// Arjun — alag IP character (2026-12-28 rebuild): squareJaw face, sharp aankh, aquiline naak, quiff baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'arjun',
  base: 'surgeon',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Arjun", "body": "tall", "face": "square", "skin": "wheat", "hairStyle": "quiff", "hairColor": "#1d140d", "outfit": "shirt", "top": "#232833", "trousers": "#2f4b7c", "emblem": "leatherJacket", "emblemColor": "#2a2f38", "beardStyle": "stubble", "shoeStyle": "formal", "smile": 0.5, "props": {"torsoWidth": 1.22, "armThickness": 0.95, "legThickness": 1.08}, "faceEx": ["jawLine", "earSmall"], "mouthOpen": 0.08, "ip": {"faceShape": {"halfWidth": 52.2, "crownHeight": 50.4, "chinLength": 52.2, "widestY": -4, "foreheadSquareness": 0.14, "jawSquareness": 0.3, "foreheadWidth": 1.02, "chinWidth": 1.18}, "eye": "sharp", "nose": "aquiline", "eyeX": 19.8, "eyeY": 0.6, "eyeSize": 0.82, "browX": 18.2, "browY": -18.3, "brows": {"halfLength": 12, "thickness": 4.6, "arch": 1, "taper": 0.3, "slant": 3}, "mouthY": 32.55, "mouthWidth": 1.43, "lipWidth": 0.81, "lips": "#b45a4a", "noseSize": 1.48, "noseY": -1.6, "cheekX": 30.3, "cheekY": 25.5, "cheekR": 2.2, "earX": 56.3, "iris": "#241a12", "chinY": 52.2, "faceHalf": 52.2, "cheekColor": "#e7bd96"}}),
};
