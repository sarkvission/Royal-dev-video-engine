// Larry Magician Tux — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_magician_tux',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Magician Tux", "outfit": "suit", "top": "#232833", "trousers": "#15151c", "hat": "topHat", "emblem": "bowtie", "prop": "wand", "ex": ["cape:#7a1f2b"], "hatColor": "#15151c", "emblemColor": "#d63a3a", "propColor": "#f2d13d", "inner": "#ffffff", "shoes": "#15151c"}),
};
