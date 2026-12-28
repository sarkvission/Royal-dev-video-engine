// Larry Millionaire Style — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_millionaire_style',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Millionaire Style", "outfit": "suit", "top": "#f2ead6", "trousers": "#d9c9a8", "hat": "fedora", "emblem": "chain", "prop": "moneyBag", "ex": ["shades"], "hatColor": "#f2ead6", "emblemColor": "#f2b33d", "propColor": "#2f7a4a", "inner": "#ffffff", "shoes": "#8a5a2b"}),
};
