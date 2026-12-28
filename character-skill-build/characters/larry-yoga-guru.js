// Larry Yoga Guru — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_yoga_guru',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Yoga Guru", "outfit": "tee", "top": "#f4ede0", "trousers": "#e8862a", "hat": "yogaBun", "hatColor": "#e8862a", "emblem": "robe", "emblemColor": "#e8862a", "prop": "bell", "propColor": "#f2b33d", "ex": ["beard", "whitehair"], "smile": 0.5}),
};
