// Larry Podcaster — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_podcaster',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Podcaster", "outfit": "hoodie", "top": "#6a4ac8", "trousers": "#2a2f38", "hat": "headphones", "hatColor": "#232833", "emblem": "none", "emblemColor": "#f2b33d", "prop": "mic", "propColor": "#232833", "ex": []}),
};
