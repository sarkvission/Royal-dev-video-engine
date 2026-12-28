// Larry Actor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_actor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Actor", "outfit": "suit", "top": "#6a2a4a", "trousers": "#3a1830", "hat": "none", "hatColor": "#6a2a4a", "emblem": "bowtie", "emblemColor": "#f2d13d", "prop": "trophy", "propColor": "#f2b33d", "ex": []}),
};
