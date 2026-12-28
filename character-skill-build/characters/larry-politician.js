// Larry Politician — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_politician',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Politician", "outfit": "plainCoat", "top": "#23232b", "trousers": "#f2efe6", "hat": "none", "hatColor": "#23232b", "emblem": "scarf", "emblemColor": "#e8862a", "prop": "flag", "propColor": "#e8862a", "ex": [], "wide": 1.3}),
};
