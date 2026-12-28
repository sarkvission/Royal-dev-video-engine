// Larry Pharmacist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_pharmacist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Pharmacist", "outfit": "coat", "top": "#ffffff", "trousers": "#39445a", "hat": "none", "hatColor": "#ffffff", "emblem": "cross", "emblemColor": "#2fbf71", "prop": "pills", "propColor": "#2fbf71", "ex": ["glasses"]}),
};
