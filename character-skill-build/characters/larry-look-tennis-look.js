// Larry Tennis Look — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tennis_look',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tennis Look", "outfit": "shirt", "top": "#ffffff", "trousers": "#ffffff", "hat": "visorCap", "emblem": "none", "prop": "racket", "ex": ["fanny:#2fbf71"], "hatColor": "#2fbf71", "pattern": "stripesH", "patternColor": "#2fbf71", "propColor": "#2fbf71", "shoes": "#f4f4f2"}),
};
