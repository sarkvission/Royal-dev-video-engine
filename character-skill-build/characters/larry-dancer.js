// Larry Dancer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_dancer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Dancer", "outfit": "tee", "top": "#e84a8c", "trousers": "#232833", "hat": "bandana", "hatColor": "#f2b33d", "emblem": "star", "emblemColor": "#ffffff", "prop": "pompom", "propColor": "#e84a8c", "ex": []}),
};
