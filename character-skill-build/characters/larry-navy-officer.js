// Larry Navy Officer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_navy_officer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Navy Officer", "outfit": "suit", "top": "#ffffff", "trousers": "#1d2b45", "hat": "sailorCap", "hatColor": "#1d2b45", "emblem": "buttonsGold", "emblemColor": "#f2b33d", "prop": "shipWheel", "propColor": "#1d2b45", "ex": []}),
};
