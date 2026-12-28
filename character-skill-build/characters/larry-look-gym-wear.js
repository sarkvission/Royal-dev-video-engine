// Larry Gym Wear — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_gym_wear',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Gym Wear", "outfit": "tee", "top": "#232833", "trousers": "#151a24", "hat": "sweatband", "emblem": "bolt", "prop": "dumbbell", "ex": [], "hatColor": "#d63a3a", "emblemColor": "#f2d13d", "propColor": "#5a6472", "shoes": "#d63a3a"}),
};
