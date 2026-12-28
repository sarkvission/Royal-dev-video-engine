// Larry Viking — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_viking',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Viking", "outfit": "tee", "top": "#6b4a36", "trousers": "#3a2a1e", "hat": "viking", "hatColor": "#8a97a5", "emblem": "belt", "emblemColor": "#5a3a22", "prop": "axe", "propColor": "#aeb6c0", "ex": ["beard", "boots:#2a2018"], "wide": 1.35}),
};
