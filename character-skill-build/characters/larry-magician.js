// Larry Magician — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_magician',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Magician", "outfit": "suit", "top": "#23232b", "trousers": "#15151c", "hat": "topHat", "hatColor": "#15151c", "emblem": "bowtie", "emblemColor": "#d63a3a", "prop": "wand", "propColor": "#f2d13d", "ex": ["cape:#3a2a5a"]}),
};
