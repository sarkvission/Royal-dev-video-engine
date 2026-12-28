// Larry Robot — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_robot',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Robot", "outfit": "shirt", "top": "#aeb6c0", "trousers": "#5a6472", "hat": "robot", "hatColor": "#c9d2dc", "emblem": "badge", "emblemColor": "#2a9cc8", "prop": "controller", "propColor": "#8a97a5", "ex": ["visor", "boots:#5a6472"], "wide": 1.2}),
};
