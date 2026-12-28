// Larry Tennis Player — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_tennis_player',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tennis Player", "outfit": "tee", "top": "#ffffff", "trousers": "#ffffff", "hat": "cap", "hatColor": "#ffffff", "emblem": "stripes", "emblemColor": "#2fbf71", "prop": "racket", "propColor": "#2fbf71", "ex": []}),
};
