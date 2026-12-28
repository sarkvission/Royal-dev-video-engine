// Larry Cameraman — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_cameraman',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Cameraman", "outfit": "tee", "top": "#39445a", "trousers": "#232833", "hat": "cap", "hatColor": "#232833", "emblem": "vest", "emblemColor": "#5a6472", "prop": "camera", "propColor": "#151a24", "ex": ["idcard"]}),
};
