// Larry Flute Player — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_flute_player',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Flute Player", "outfit": "plainCoat", "top": "#2a7a8c", "trousers": "#1d5a68", "hat": "turban", "hatColor": "#f2b33d", "emblem": "scarf", "emblemColor": "#f2b33d", "prop": "flute", "propColor": "#d9a86a", "ex": []}),
};
