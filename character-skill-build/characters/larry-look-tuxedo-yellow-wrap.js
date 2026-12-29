// Larry Tuxedo Yellow + Sporty Wrap glasses — hero glasses combo (2026-12-28).
// Glasses interchangeable ex accessory 'glassesWrap' hai: kisi bhi blazer/look ke ex me daal kar lag sakta hai. Gol/round nahi.
// Natural pair + juta approved 2026-12-29: ex 'naturalLegs' + 'shoeNaturalBlackRed' lock.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_yellow_wrap',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Yellow Sporty Wrap", "outfit": "suit", "top": "#d99a06", "trousers": "#d99a06", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["glassesWrap", "naturalLegs", "shoeNaturalBlackRed"], "emblemColor": "#d99a06", "inner": "#ffffff", "shoes": "#15151c"}),
};
