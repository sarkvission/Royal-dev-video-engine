// Larry Judge — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_judge',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Judge", "outfit": "plainCoat", "top": "#15151c", "trousers": "#15151c", "hat": "judgeWig", "hatColor": "#f2f2ee", "emblem": "collarWhite", "emblemColor": "#ffffff", "prop": "gavel", "propColor": "#8a5a2b", "ex": ["glasses"]}),
};
