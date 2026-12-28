// Larry Shepherd — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_shepherd',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Shepherd", "outfit": "plainCoat", "top": "#d9c9a8", "trousers": "#8a7a5a", "hat": "turban", "hatColor": "#e8dcc0", "emblem": "scarf", "emblemColor": "#8c5238", "prop": "staff", "propColor": "#7a4a26", "ex": ["moustache"]}),
};
