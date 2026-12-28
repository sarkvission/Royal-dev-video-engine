// Larry Programmer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_programmer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Programmer", "outfit": "hoodie", "top": "#2f4b7c", "trousers": "#39445a", "hat": "none", "hatColor": "#2f4b7c", "emblem": "none", "emblemColor": "#2fbf71", "prop": "laptop", "propColor": "#39445a", "ex": ["glasses"]}),
};
