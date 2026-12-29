// Larry Tuxedo Blue + Aviator Gold glasses — hero glasses combo (2026-12-28).
// Glasses interchangeable ex accessory 'glassesAviator' hai: kisi bhi blazer/look ke ex me daal kar lag sakta hai. Gol/round nahi.
// Natural pair + juta approved 2026-12-29: ex 'naturalLegs' + 'shoeNaturalBlackRed' lock.
import profKit from './larry-prof-kit.js';
export default {
  id: 'larry_look_tuxedo_blue_aviator',
  base: 'larry',
  define: (base, kit) => profKit.make(base, kit, {"name": "Larry Tuxedo Blue Aviator Gold", "outfit": "suit", "top": "#1e40af", "trousers": "#1e40af", "hat": "none", "emblem": "tuxedo", "prop": "none", "ex": ["glassesAviator", "naturalLegs", "shoeNaturalBlackRed"], "emblemColor": "#1e40af", "inner": "#ffffff", "shoes": "#15151c"}),
};
