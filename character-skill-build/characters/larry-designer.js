// Larry Designer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_designer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Designer", "outfit": "tee", "top": "#23232b", "trousers": "#39445a", "hat": "fedora", "hatColor": "#23232b", "emblem": "star", "emblemColor": "#e84a8c", "prop": "brush", "propColor": "#e84a8c", "ex": ["glasses"]}),
};
