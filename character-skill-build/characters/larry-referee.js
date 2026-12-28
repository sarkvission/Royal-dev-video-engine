// Larry Referee — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_referee',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Referee", "outfit": "tee", "top": "#15151c", "trousers": "#15151c", "hat": "cap", "hatColor": "#15151c", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "whistle", "propColor": "#f2b33d", "ex": []}),
};
