// Larry YouTuber — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_youtuber',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry YouTuber", "outfit": "hoodie", "top": "#d63a3a", "trousers": "#232833", "hat": "cap", "hatColor": "#232833", "emblem": "play", "emblemColor": "#ffffff", "prop": "camera", "propColor": "#232833", "ex": []}),
};
