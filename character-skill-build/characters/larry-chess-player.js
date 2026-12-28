// Larry Chess Player — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_chess_player',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Chess Player", "outfit": "shirt", "top": "#39445a", "trousers": "#232833", "hat": "none", "hatColor": "#39445a", "emblem": "none", "emblemColor": "#f2b33d", "prop": "chess", "propColor": "#f2ead6", "ex": ["glasses"]}),
};
