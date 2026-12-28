// Larry Sweeper — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_sweeper',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Sweeper", "outfit": "tee", "top": "#e8862a", "trousers": "#5a4f38", "hat": "cap", "hatColor": "#c96a1b", "emblem": "vest", "emblemColor": "#f2d13d", "prop": "broom", "propColor": "#e0c06a", "ex": ["boots:#2a2f38"]}),
};
