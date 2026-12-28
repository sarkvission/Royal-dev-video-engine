// Larry Wizard Robe — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_wizard_robe',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Wizard Robe", "outfit": "plainCoat", "top": "#3a2a7a", "trousers": "#2a1a5e", "hat": "wizard", "emblem": "robe", "prop": "staff", "ex": ["beard", "greyhair"], "hatColor": "#3a2a7a", "emblemColor": "#f2d13d", "pattern": "stars", "patternColor": "#f2d13d", "propColor": "#7ae0f5", "lower": {"length": 1.4, "flare": 8}, "skirtColor": "#3a2a7a", "shoes": "#2a1a5e", "clean": 1}),
};
