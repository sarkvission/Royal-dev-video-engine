// Larry Sailor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_sailor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Sailor", "outfit": "tee", "top": "#ffffff", "trousers": "#1d2b45", "hat": "sailorCap", "hatColor": "#1d2b45", "emblem": "scarf", "emblemColor": "#d63a3a", "prop": "shipWheel", "propColor": "#8a5a2b", "ex": []}),
};
