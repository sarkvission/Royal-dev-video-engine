// Larry Airforce Pilot — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_airforce_pilot',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Airforce Pilot", "outfit": "shirt", "top": "#4a6a8c", "trousers": "#33475e", "hat": "helmet", "hatColor": "#e8edf2", "emblem": "badge", "emblemColor": "#3a7bd5", "prop": "flag", "propColor": "#3a7bd5", "ex": ["visor", "boots:#2a2f38"]}),
};
