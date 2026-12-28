// Larry Vampire Cloak — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_vampire_cloak',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Vampire Cloak", "outfit": "suit", "top": "#15151c", "trousers": "#15151c", "hat": "none", "emblem": "bowtie", "prop": "goblet", "ex": ["cape:#7a1f2b", "fangs", "skin:#f0e2d8"], "emblemColor": "#d63a3a", "propColor": "#7a1f2b", "inner": "#ffffff", "shoes": "#15151c", "smile": 0.3}),
};
