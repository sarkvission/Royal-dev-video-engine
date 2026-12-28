// Larry Worker — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_worker',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Worker", "outfit": "tee", "top": "#e8862a", "trousers": "#4a5568", "hat": "helmet", "hatColor": "#f2b33d", "emblem": "vest", "emblemColor": "#f2d13d", "prop": "hammer", "propColor": "#8a97a5", "ex": ["boots:#5a3a22"]}),
};
