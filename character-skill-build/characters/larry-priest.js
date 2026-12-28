// Larry Priest — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_priest',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Priest", "outfit": "plainCoat", "top": "#23232b", "trousers": "#15151c", "hat": "none", "hatColor": "#23232b", "emblem": "collarWhite", "emblemColor": "#ffffff", "prop": "book", "propColor": "#7a1f2b", "ex": ["robe:#23232b"]}),
};
