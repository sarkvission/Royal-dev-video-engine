// Larry Zombie — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_zombie',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Zombie", "outfit": "tee", "top": "#6a7a5a", "trousers": "#3a4034", "hat": "none", "hatColor": "#6a7a5a", "emblem": "patches", "emblemColor": "#4a5540", "prop": "none", "propColor": "#6a7a5a", "ex": ["zombie", "skin:#b8c8a8"], "smile": -0.3, "stoop": 0.4}),
};
