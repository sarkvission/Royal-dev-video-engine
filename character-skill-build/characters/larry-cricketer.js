// Larry Cricketer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_cricketer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cricketer", "outfit": "tee", "top": "#2f6fb2", "trousers": "#1d2b45", "hat": "cap", "hatColor": "#1d2b45", "emblem": "stripes", "emblemColor": "#f2b33d", "prop": "bat", "propColor": "#e0b57e", "ex": []}),
};
