// Larry Pirate — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_pirate',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Pirate", "outfit": "shirt", "top": "#7a1f2b", "trousers": "#2a2f38", "hat": "pirate", "hatColor": "#23232b", "emblem": "belt", "emblemColor": "#5a3a22", "prop": "sword", "propColor": "#d7dee6", "ex": ["eyepatch", "beard", "boots:#2a2018"]}),
};
