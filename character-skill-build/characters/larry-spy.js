// Larry Spy — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_spy',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Spy", "outfit": "plainCoat", "top": "#2a2f38", "trousers": "#151a24", "hat": "fedora", "hatColor": "#151a24", "emblem": "none", "emblemColor": "#f2b33d", "prop": "magnifier", "propColor": "#2a2f38", "ex": ["glasses"]}),
};
