// Larry Commando — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_commando',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Commando", "outfit": "shirt", "top": "#33402a", "trousers": "#26301e", "hat": "bandana", "hatColor": "#33402a", "emblem": "vest", "emblemColor": "#26301e", "prop": "gun", "propColor": "#2a2f38", "ex": ["boots:#151a24"], "wide": 1.3}),
};
