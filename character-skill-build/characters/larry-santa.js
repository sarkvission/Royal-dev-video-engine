// Larry Santa — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_santa',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Santa", "outfit": "plainCoat", "top": "#d63a3a", "trousers": "#a32436", "hat": "santa", "hatColor": "#d63a3a", "emblem": "belt", "emblemColor": "#2a2f38", "prop": "gift", "propColor": "#2fbf71", "ex": ["beard", "whitehair", "boots:#151a24"], "wide": 1.35}),
};
