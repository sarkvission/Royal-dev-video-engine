// Larry Alien Suit — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_alien_suit',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Alien Suit", "outfit": "tee", "top": "#2fbf71", "trousers": "#1d7a4a", "hat": "alien", "emblem": "star", "prop": "flask", "ex": ["skin:#a8e6b8"], "hatColor": "#2fbf71", "emblemColor": "#f2d13d", "propColor": "#2fbf71", "shoes": "#1d7a4a"}),
};
