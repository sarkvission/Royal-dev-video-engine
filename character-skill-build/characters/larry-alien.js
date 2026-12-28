// Larry Alien — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_alien',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Alien", "outfit": "tee", "top": "#2fbf71", "trousers": "#1d7a4a", "hat": "alien", "hatColor": "#2fbf71", "emblem": "star", "emblemColor": "#f2d13d", "prop": "flask", "propColor": "#2fbf71", "ex": ["skin:#a8e6b8"]}),
};
