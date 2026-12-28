// Larry Welder — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_welder',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Welder", "outfit": "shirt", "top": "#4a5568", "trousers": "#2a2f38", "hat": "helmet", "hatColor": "#39445a", "emblem": "vest", "emblemColor": "#e8862a", "prop": "wrench", "propColor": "#aeb6c0", "ex": ["goggles", "boots:#151a24", "apron:#39445a"]}),
};
