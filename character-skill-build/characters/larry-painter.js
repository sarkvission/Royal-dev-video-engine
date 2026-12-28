// Larry Painter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_painter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Painter", "outfit": "tee", "top": "#f4f6f8", "trousers": "#7a8aa5", "hat": "fedora", "hatColor": "#d63a3a", "emblem": "patches", "emblemColor": "#3a7bd5", "prop": "palette", "propColor": "#d9a86a", "ex": ["apron:#7a8aa5"]}),
};
