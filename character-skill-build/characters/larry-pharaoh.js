// Larry Pharaoh — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_pharaoh',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Pharaoh", "outfit": "plainCoat", "top": "#f2d13d", "trousers": "#c98a1b", "hat": "pharaoh", "hatColor": "#2f4b9c", "emblem": "necklace", "emblemColor": "#2a9cc8", "prop": "staff", "propColor": "#f2b33d", "ex": ["robe:#f2d13d"]}),
};
