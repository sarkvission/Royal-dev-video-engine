// Larry Hunter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_hunter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Hunter", "outfit": "shirt", "top": "#4a5d3a", "trousers": "#3d4c30", "hat": "cap", "hatColor": "#33402a", "emblem": "vest", "emblemColor": "#6b5a34", "prop": "bow", "propColor": "#7a4a26", "ex": ["boots:#2a2018", "beard"]}),
};
