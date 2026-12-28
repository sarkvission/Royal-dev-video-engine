// Larry Samurai — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_samurai',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Samurai", "outfit": "plainCoat", "top": "#2f4b7c", "trousers": "#1d2b45", "hat": "samurai", "hatColor": "#23232b", "emblem": "armor", "emblemColor": "#8c2a2a", "prop": "sword", "propColor": "#d7dee6", "ex": ["robe:#2f4b7c"]}),
};
