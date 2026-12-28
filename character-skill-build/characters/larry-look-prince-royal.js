// Larry Prince Royal — stylish look variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// fashion outfit only; all 624 actions + 110 expressions auto-apply. No emoji design.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_prince_royal',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Prince Royal", "outfit": "plainCoat", "top": "#1d3557", "trousers": "#f2ead6", "hat": "crownSmall", "emblem": "buttonsGold", "prop": "none", "ex": ["cape:#b23a3a"], "hatColor": "#f2b33d", "emblemColor": "#f2b33d", "shoes": "#2a2f38", "lower": {"length": 1.05, "flare": 5}, "skirtColor": "#1d3557", "clean": 1}),
};
