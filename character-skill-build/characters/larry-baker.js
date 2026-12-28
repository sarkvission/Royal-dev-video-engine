// Larry Baker — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_baker',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Baker", "outfit": "shirt", "top": "#f4ede0", "trousers": "#8a6a4a", "hat": "chef", "hatColor": "#ffffff", "emblem": "none", "emblemColor": "#d63a3a", "prop": "bread", "propColor": "#e0a85a", "ex": ["apron:#d9c9a8"]}),
};
