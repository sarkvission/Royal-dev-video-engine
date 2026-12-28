// Larry Captain — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_captain',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Captain", "outfit": "suit", "top": "#1d2b45", "trousers": "#1d2b45", "hat": "pilotCap", "hatColor": "#1d2b45", "emblem": "buttonsGold", "emblemColor": "#f2b33d", "prop": "shipWheel", "propColor": "#8a5a2b", "ex": ["beard"]}),
};
