// Larry Engineer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_engineer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Engineer", "outfit": "shirt", "top": "#2f6fb2", "trousers": "#39445a", "hat": "helmet", "hatColor": "#ffffff", "emblem": "vest", "emblemColor": "#e8862a", "prop": "wrench", "propColor": "#8a97a5", "ex": ["idcard"]}),
};
