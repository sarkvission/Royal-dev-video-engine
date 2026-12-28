// Larry Teacher — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_teacher',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Teacher", "outfit": "shirt", "top": "#7a4a8c", "trousers": "#39445a", "hat": "none", "hatColor": "#7a4a8c", "emblem": "none", "emblemColor": "#f2b33d", "prop": "book", "propColor": "#d63a3a", "ex": ["glasses", "idcard"]}),
};
