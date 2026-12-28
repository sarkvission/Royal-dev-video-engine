// Billa — alag IP character (2026-12-28 rebuild): diamond face, sharp aankh, pointed naak, undercut baal.
// Larry/Karry se match nahi; same rig: 624 actions + 110 expressions auto apply.
import familyKit from './family-kit.js';
export default {
  id: 'billa',
  base: 'boy',
  define: (base, kit) => familyKit.make(base, kit, {"name": "Billa", "body": "teen", "face": "square", "skin": "brown", "hairStyle": "undercut", "hairColor": "#1d3a5a", "outfit": "hoodie", "top": "#5a2a7a", "trousers": "#232833", "emblem": "chain", "emblemColor": "#f2b33d", "hat": "capBack", "hatColor": "#232833", "faceEx": ["scar", "earPointy"], "shoeStyle": "sneaker", "soleColor": "#5a2a7a", "smile": 0.4, "mouthOpen": 0.14, "props": {"torsoWidth": 1.02, "armThickness": 0.76}, "ip": {"faceShape": {"halfWidth": 51.1, "crownHeight": 54.4, "chinLength": 59.8, "widestY": -2, "foreheadSquareness": -0.12, "jawSquareness": -0.18, "foreheadWidth": 0.94, "chinWidth": 0.82}, "eye": "sharp", "nose": "pointed", "eyeX": 19.25, "eyeY": 0.6, "eyeSize": 1.205, "browX": 20.05, "browY": -13.8, "brows": {"halfLength": 10.8, "thickness": 4.4, "arch": 0.6, "taper": 0.4, "slant": 6}, "mouthY": 24.95, "mouthWidth": 1.625, "lipWidth": 0.94, "lips": "#d98a7a", "noseSize": 1.21, "noseY": 1.6, "cheekX": 29.6, "cheekY": 17.9, "cheekR": 4.3, "earX": 52.5, "iris": "#3a5a3a", "chinY": 59.8, "faceHalf": 51.1, "cheekColor": "#c58758"}}),
};
