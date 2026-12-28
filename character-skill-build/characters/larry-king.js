// Larry King — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_king',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry King", "outfit": "plainCoat", "top": "#7a1f2b", "trousers": "#4a1420", "hat": "crown", "hatColor": "#f2b33d", "emblem": "necklace", "emblemColor": "#d63a3a", "prop": "staff", "propColor": "#d63a3a", "ex": ["cape:#a32436"], "wide": 1.25}),
};
