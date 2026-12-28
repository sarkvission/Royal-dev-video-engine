// Larry Cowboy — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_cowboy',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cowboy", "outfit": "shirt", "top": "#b23a3a", "trousers": "#2f4b7c", "hat": "cowboy", "hatColor": "#8a5a2b", "emblem": "vest", "emblemColor": "#6b4226", "prop": "gun", "propColor": "#8a97a5", "ex": ["boots:#5a3a22"]}),
};
