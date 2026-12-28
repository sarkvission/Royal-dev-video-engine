// Larry Wrestler — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_wrestler',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Wrestler", "outfit": "tee", "top": "#6a4ac8", "trousers": "#2a1f4a", "hat": "none", "hatColor": "#6a4ac8", "emblem": "star", "emblemColor": "#f2d13d", "prop": "trophy", "propColor": "#f2b33d", "ex": ["heromask", "maskcolor:#6a4ac8"], "wide": 1.4}),
};
