// Larry Badminton Player — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_badminton_player',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Badminton Player", "outfit": "tee", "top": "#f2b33d", "trousers": "#232833", "hat": "bandana", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#232833", "prop": "racket", "propColor": "#d63a3a", "ex": []}),
};
