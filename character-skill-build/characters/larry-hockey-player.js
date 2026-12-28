// Larry Hockey Player — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_hockey_player',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Hockey Player", "outfit": "tee", "top": "#3a7bd5", "trousers": "#1d2b45", "hat": "helmet", "hatColor": "#d63a3a", "emblem": "stripes", "emblemColor": "#ffffff", "prop": "hockeyStick", "propColor": "#8a5a2b", "ex": []}),
};
