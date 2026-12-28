// Larry Dhoti Kurta — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_dhoti_kurta',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Dhoti Kurta", "outfit": "shirt", "top": "#f7d774", "trousers": "#f0c8a0", "hat": "none", "emblem": "kurta", "prop": "none", "ex": ["tilak"], "emblemColor": "#f7d774", "shoes": "#8a5a2b", "lower": {"length": 1.0, "flare": 7}, "skirtColor": "#ffffff"}),
};
