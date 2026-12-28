// Larry Photographer — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_photographer',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Photographer", "outfit": "shirt", "top": "#5a6472", "trousers": "#39445a", "hat": "cap", "hatColor": "#2a2f38", "emblem": "pockets", "emblemColor": "#39445a", "prop": "camera", "propColor": "#151a24", "ex": ["idcard"]}),
};
