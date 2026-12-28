// Larry Driver — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_driver',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Driver", "outfit": "shirt", "top": "#3a7a8c", "trousers": "#39445a", "hat": "cap", "hatColor": "#2f5a68", "emblem": "pockets", "emblemColor": "#2f5a68", "prop": "key", "propColor": "#f2b33d", "ex": []}),
};
