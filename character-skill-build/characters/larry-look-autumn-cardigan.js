// Larry Autumn Cardigan — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_autumn_cardigan',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Autumn Cardigan", "outfit": "plainCoat", "top": "#b2662e", "trousers": "#6b4226", "hat": "flatCap", "emblem": "cardigan", "prop": "book", "ex": ["glasses"], "hatColor": "#8a5a2b", "emblemColor": "#b2662e", "propColor": "#7a1f2b", "shoes": "#5a3a22", "clean": 1}),
};
