// Larry South Indian Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_south_indian',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry South Indian Look", "outfit": "shirt", "top": "#ffffff", "trousers": "#f0c8a0", "hat": "none", "emblem": "sash", "prop": "none", "ex": ["tilak"], "emblemColor": "#f2b33d", "shoes": "#8a5a2b", "lower": {"length": 0.85, "flare": 6}, "skirtColor": "#ffffff"}),
};
