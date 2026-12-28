// Larry Lifeguard — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_lifeguard',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Lifeguard", "outfit": "tee", "top": "#d63a3a", "trousers": "#ffffff", "hat": "cap", "hatColor": "#d63a3a", "emblem": "cross", "emblemColor": "#d63a3a", "prop": "none", "propColor": "#ffffff", "ex": ["shades"]}),
};
