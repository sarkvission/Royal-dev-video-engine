// Larry Cobbler — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_cobbler',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cobbler", "outfit": "tee", "top": "#8a6a4a", "trousers": "#5a4632", "hat": "cap", "hatColor": "#6b4a2e", "emblem": "patches", "emblemColor": "#6b4a2e", "prop": "shoe", "propColor": "#7a3a2a", "ex": ["apron:#5a3a22", "moustache"], "stoop": 0.25}),
};
