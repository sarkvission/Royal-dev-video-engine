// Larry Vampire — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_vampire',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Vampire", "outfit": "suit", "top": "#15151c", "trousers": "#15151c", "hat": "none", "hatColor": "#15151c", "emblem": "bowtie", "emblemColor": "#d63a3a", "prop": "goblet", "propColor": "#7a1f2b", "ex": ["cape:#7a1f2b", "fangs", "skin:#f0e2d8"], "smile": 0.3}),
};
