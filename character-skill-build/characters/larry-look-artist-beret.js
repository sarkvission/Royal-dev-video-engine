// Larry Artist Beret — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_artist_beret',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Artist Beret", "outfit": "tee", "top": "#232833", "trousers": "#39445a", "hat": "beret", "emblem": "scarf", "prop": "palette", "ex": [], "hatColor": "#b23a3a", "emblemColor": "#d63a3a", "pattern": "stripesH", "patternColor": "#ffffff", "propColor": "#d9a86a", "shoes": "#2a2f38"}),
};
