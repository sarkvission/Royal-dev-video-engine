// Larry Cashier — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_cashier',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cashier", "outfit": "shirt", "top": "#2a9c8c", "trousers": "#39445a", "hat": "cap", "hatColor": "#1d6b5f", "emblem": "none", "emblemColor": "#f2b33d", "prop": "cash", "propColor": "#7ac88a", "ex": ["idcard"]}),
};
