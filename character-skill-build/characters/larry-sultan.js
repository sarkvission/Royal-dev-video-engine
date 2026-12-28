// Larry Sultan — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_sultan',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Sultan", "outfit": "plainCoat", "top": "#7a2a6b", "trousers": "#4a1a42", "hat": "turban", "hatColor": "#f2ead6", "emblem": "necklace", "emblemColor": "#f2d13d", "prop": "sword", "propColor": "#d7dee6", "ex": ["robe:#7a2a6b"], "wide": 1.25}),
};
