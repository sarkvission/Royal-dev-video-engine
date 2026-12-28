// Larry Army General — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_army_general',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Army General", "outfit": "shirt", "top": "#3d4c30", "trousers": "#2e3a24", "hat": "pilotCap", "hatColor": "#3d4c30", "emblem": "medal", "emblemColor": "#d63a3a", "prop": "flag", "propColor": "#4a5d3a", "ex": ["moustache", "boots:#151a24"], "wide": 1.25}),
};
