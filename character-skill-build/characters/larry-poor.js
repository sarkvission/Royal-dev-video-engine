// Larry Gareeb — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_poor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Gareeb", "outfit": "tee", "top": "#9a8f7a", "trousers": "#6b6252", "hat": "none", "hatColor": "#9a8f7a", "emblem": "patches", "emblemColor": "#7a6f5a", "prop": "none", "propColor": "#8a97a5", "ex": ["torn"], "smile": 0.15, "stoop": 0.3}),
};
