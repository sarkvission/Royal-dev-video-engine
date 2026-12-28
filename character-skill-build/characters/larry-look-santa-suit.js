// Larry Santa Suit — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_santa_suit',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Santa Suit", "outfit": "plainCoat", "top": "#d63a3a", "trousers": "#a32436", "hat": "santa", "emblem": "belt", "prop": "gift", "ex": ["beard", "whitehair", "boots:#151a24"], "hatColor": "#d63a3a", "emblemColor": "#2a2f38", "propColor": "#2fbf71", "wide": 1.3, "clean": 1}),
};
