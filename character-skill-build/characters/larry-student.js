// Larry Student — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_student',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Student", "outfit": "shirt", "top": "#ffffff", "trousers": "#2f4b7c", "hat": "none", "hatColor": "#ffffff", "emblem": "tie", "emblemColor": "#2f4b7c", "prop": "book", "propColor": "#d63a3a", "ex": ["idcard"]}),
};
