// Larry Anchor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_anchor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Anchor", "outfit": "suit", "top": "#7a1f2b", "trousers": "#4a1420", "hat": "none", "hatColor": "#7a1f2b", "emblem": "tie", "emblemColor": "#f2b33d", "prop": "mic", "propColor": "#232833", "ex": []}),
};
