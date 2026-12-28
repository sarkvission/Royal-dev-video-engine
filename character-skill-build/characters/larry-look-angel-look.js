// Larry Angel Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_angel_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Angel Look", "outfit": "plainCoat", "top": "#ffffff", "trousers": "#f2ead6", "hat": "laurel", "emblem": "heart", "prop": "none", "ex": ["wings:#f7d774"], "hatColor": "#f2b33d", "emblemColor": "#f7b8cc", "lower": {"length": 1.3, "flare": 7}, "skirtColor": "#ffffff", "shoes": "#f2ead6", "clean": 1}),
};
