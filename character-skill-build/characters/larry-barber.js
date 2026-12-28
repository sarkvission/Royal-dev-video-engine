// Larry Barber — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_barber',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Barber", "outfit": "shirt", "top": "#2a2f38", "trousers": "#39445a", "hat": "none", "hatColor": "#2a2f38", "emblem": "stripes", "emblemColor": "#d63a3a", "prop": "scissors", "propColor": "#d63a3a", "ex": ["apron:#232833", "moustache"]}),
};
