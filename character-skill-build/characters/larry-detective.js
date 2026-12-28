// Larry Detective — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_detective',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Detective", "outfit": "plainCoat", "top": "#6b5a44", "trousers": "#39445a", "hat": "fedora", "hatColor": "#5a4a36", "emblem": "none", "emblemColor": "#f2b33d", "prop": "magnifier", "propColor": "#8a5a2b", "ex": []}),
};
