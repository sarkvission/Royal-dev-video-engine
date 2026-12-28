// Larry Detective Coat — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_detective_coat',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Detective Coat", "outfit": "plainCoat", "top": "#8a7a5e", "trousers": "#4a4034", "hat": "deerstalker", "emblem": "belt", "prop": "magnifier", "ex": ["cape:#6b5a42"], "hatColor": "#6b5a42", "emblemColor": "#4a3226", "pattern": "checks", "patternColor": "#6b5a42", "propColor": "#8a5a2b", "lower": {"length": 1.1, "flare": 5}, "skirtColor": "#8a7a5e", "shoes": "#3a2a22", "clean": 1}),
};
