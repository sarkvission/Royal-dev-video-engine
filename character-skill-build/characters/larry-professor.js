// Larry Professor — Larry profession variant (2026-12-28). Same Larry face/hair/rig (base 'larry'),
// profession read by uniform + hat + emblem + prop. All actions auto-apply.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_professor',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Professor", "outfit": "plainCoat", "top": "#6b4a3a", "trousers": "#39445a", "hat": "none", "hatColor": "#6b4a3a", "emblem": "bowtie", "emblemColor": "#7a1f2b", "prop": "book", "propColor": "#6b4a3a", "ex": ["glasses", "greyhair", "beard"]}),
};
