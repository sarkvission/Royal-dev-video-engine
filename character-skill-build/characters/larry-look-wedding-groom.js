// Larry Wedding Groom — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_wedding_groom',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Wedding Groom", "outfit": "plainCoat", "top": "#a32436", "trousers": "#f2ead6", "hat": "sehra", "emblem": "sherwani", "prop": "none", "ex": ["garland"], "hatColor": "#f2b33d", "emblemColor": "#a32436", "shoes": "#8a5a2b", "lower": {"length": 1.15, "flare": 5}, "skirtColor": "#a32436", "clean": 1}),
};
