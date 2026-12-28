// Larry Blacksmith — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_blacksmith',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Blacksmith", "outfit": "tee", "top": "#3a3a42", "trousers": "#23232b", "hat": "bandana", "hatColor": "#8c2a2a", "emblem": "belt", "emblemColor": "#5a3a22", "prop": "hammer", "propColor": "#8a97a5", "ex": ["apron:#2a2a30", "beard"], "wide": 1.3}),
};
