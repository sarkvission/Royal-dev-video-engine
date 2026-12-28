// Larry Butcher — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_butcher',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Butcher", "outfit": "shirt", "top": "#f4f6f8", "trousers": "#5a3a3a", "hat": "cap", "hatColor": "#ffffff", "emblem": "stripes", "emblemColor": "#d63a3a", "prop": "cleaver", "propColor": "#c9d2dc", "ex": ["apron:#d63a3a", "moustache"], "wide": 1.25}),
};
