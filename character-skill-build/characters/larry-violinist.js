// Larry Violinist — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_violinist',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Violinist", "outfit": "suit", "top": "#23232b", "trousers": "#15151c", "hat": "none", "hatColor": "#23232b", "emblem": "bowtie", "emblemColor": "#ffffff", "prop": "violin", "propColor": "#8c4a1b", "ex": []}),
};
