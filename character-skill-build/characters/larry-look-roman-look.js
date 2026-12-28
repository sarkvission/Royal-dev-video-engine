// Larry Roman Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_roman_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Roman Look", "outfit": "plainCoat", "top": "#ffffff", "trousers": "#e8dcbc", "hat": "laurel", "emblem": "toga", "prop": "none", "ex": [], "hatColor": "#2fbf71", "emblemColor": "#b23a3a", "lower": {"length": 1.15, "flare": 6}, "skirtColor": "#ffffff", "shoes": "#8a5a2b", "clean": 1}),
};
