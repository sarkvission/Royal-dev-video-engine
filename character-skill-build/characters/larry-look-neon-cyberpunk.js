// Larry Neon Cyberpunk — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_neon_cyberpunk',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Neon Cyberpunk", "outfit": "hoodie", "top": "#15151c", "trousers": "#232833", "hat": "hood", "emblem": "bolt", "prop": "none", "ex": ["visor"], "hatColor": "#15151c", "emblemColor": "#7ae0f5", "pattern": "neonGrid", "patternColor": "#e83a8c", "shoes": "#232833"}),
};
