// Larry Monk — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_monk',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Monk", "outfit": "plainCoat", "top": "#e8862a", "trousers": "#c96a1b", "hat": "none", "hatColor": "#e8862a", "emblem": "robe", "emblemColor": "#b25a12", "prop": "bell", "propColor": "#f2b33d", "ex": ["robe:#e8862a"], "smile": 0.5}),
};
