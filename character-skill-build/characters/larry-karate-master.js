// Larry Karate Master — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_karate_master',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Karate Master", "outfit": "plainCoat", "top": "#ffffff", "trousers": "#ffffff", "hat": "karateBand", "hatColor": "#ffffff", "emblem": "belt", "emblemColor": "#15151c", "prop": "none", "propColor": "#15151c", "ex": ["robe:#ffffff", "moustache"]}),
};
