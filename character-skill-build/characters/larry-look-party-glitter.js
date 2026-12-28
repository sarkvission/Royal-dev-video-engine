// Larry Party Glitter — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_party_glitter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Party Glitter", "outfit": "shirt", "top": "#2a1a4a", "trousers": "#15151c", "hat": "none", "emblem": "bowtie", "prop": "none", "ex": ["shades"], "emblemColor": "#f2b33d", "pattern": "glitter", "patternColor": "#f2d13d", "shoes": "#15151c"}),
};
