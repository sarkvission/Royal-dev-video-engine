// Larry Surgeon — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_surgeon',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Surgeon", "outfit": "scrubs", "top": "#237a6e", "trousers": "#1a5c53", "hat": "surgeonCap", "hatColor": "#237a6e", "emblem": "cross", "emblemColor": "#ffffff", "prop": "syringe", "propColor": "#237a6e", "ex": []}),
};
