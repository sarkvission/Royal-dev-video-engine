// Larry Minister — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_minister',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Minister", "outfit": "plainCoat", "top": "#23232b", "trousers": "#f2efe6", "hat": "none", "hatColor": "#23232b", "emblem": "scarf", "emblemColor": "#2fbf71", "prop": "flag", "propColor": "#2fbf71", "ex": ["moustache"], "wide": 1.3}),
};
