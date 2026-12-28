// Larry Swimmer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_swimmer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Swimmer", "outfit": "tee", "top": "#2a9cc8", "trousers": "#1d6b8c", "hat": "swimCap", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "none", "propColor": "#ffffff", "ex": ["goggles"]}),
};
