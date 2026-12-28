// Larry Reporter — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_reporter',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Reporter", "outfit": "shirt", "top": "#2f6fb2", "trousers": "#39445a", "hat": "cap", "hatColor": "#d63a3a", "emblem": "none", "emblemColor": "#f2b33d", "prop": "mic", "propColor": "#2a2f38", "ex": ["idcard"]}),
};
