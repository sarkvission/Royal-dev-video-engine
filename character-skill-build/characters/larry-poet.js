// Larry Poet — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_poet',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Poet", "outfit": "plainCoat", "top": "#5a4a6b", "trousers": "#3a3048", "hat": "fedora", "hatColor": "#5a4a6b", "emblem": "scarf", "emblemColor": "#c83a7a", "prop": "book", "propColor": "#5a4a6b", "ex": ["beard", "glasses"]}),
};
