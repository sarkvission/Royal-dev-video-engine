// Larry Soldier — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_soldier',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Soldier", "outfit": "shirt", "top": "#4a5d3a", "trousers": "#3d4c30", "hat": "armyHelmet", "hatColor": "#4a5d3a", "emblem": "pockets", "emblemColor": "#33402a", "prop": "gun", "propColor": "#2a2f38", "ex": ["boots:#2a2f38"]}),
};
