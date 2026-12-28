// Larry Millionaire — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_millionaire',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Millionaire", "outfit": "suit", "top": "#1d2430", "trousers": "#1d2430", "hat": "none", "hatColor": "#1d2430", "emblem": "necklace", "emblemColor": "#f2b33d", "prop": "moneyBag", "propColor": "#2fbf71", "ex": ["shades"], "wide": 1.22}),
};
