// Larry Spy Suit — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_spy_suit',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Spy Suit", "outfit": "suit", "top": "#232833", "trousers": "#151a24", "hat": "none", "emblem": "tie", "prop": "none", "ex": ["shades"], "emblemColor": "#232833", "inner": "#ffffff", "shoes": "#15151c"}),
};
