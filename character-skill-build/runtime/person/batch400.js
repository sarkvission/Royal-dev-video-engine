// runtime/person/batch400.js — Larry 400-batch actions (Sarkvission IP, 2026-12-28).
// 116 genuine real-world actions: ghar/kitchen, kaam/study, travel, health/yoga, emotion, grooming.
// Character-agnostic base rig channels only (boy/girl same rig = auto apply).
// Strict QC: har action Larry + Karry sheet par 2 baar check; slop save nahi hota.
import { mix } from './shared.js';
export default (RigSVG) => mix(RigSVG, class {
  _act400(arms, face = {}, hands = ['mo','mo'], motions = [], hold = 2.1) {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, arms, { cuoi: 0.8, mayL: 0.6, mayR: 0.6, ...face });
    t.set(s, { tayL: hands[0], tayR: hands[1] }, 0.05);
    for (const [ch, delta, reps = 3, dur = 0.28] of motions) {
      if (ch === 'legs') {
        for (let n = 0; n < reps; n++) {
          const a = 0.5 + n * dur;
          t.to(s, { nhacL: n % 2 ? 0 : delta, nhacR: n % 2 ? delta : 0, duration: dur, ease: 'sine.inOut' }, a);
        }
        t.to(s, { nhacL: 0, nhacR: 0, duration: 0.25, ease: 'sine.inOut' }, 0.5 + reps * dur);
        continue;
      }
      if (ch === 'armsAlt') {
        const bL = arms.L[0], bR = arms.R[0];
        for (let n = 0; n < reps; n++) {
          const a = 0.5 + n * dur;
          t.to(s, { ovBatL: n % 2 ? bL - delta : bL + delta, ovBatR: n % 2 ? bR + delta : bR - delta, duration: dur, ease: 'sine.inOut' }, a);
        }
        t.to(s, { ovBatL: bL, ovBatR: bR, duration: 0.25, ease: 'sine.inOut' }, 0.5 + reps * dur);
        continue;
      }
      let base = face[ch] !== undefined ? face[ch] : (N[ch] || 0);
      if (ch === 'ovBatL' || ch === 'ovBatR') base = arms[ch.slice(-1)][0];
      if (ch === 'ovCangL' || ch === 'ovCangR') base = arms[ch.slice(-1)][1];
      for (let n = 0; n < reps; n++) {
        t.to(s, { [ch]: base + delta, duration: dur, ease: 'sine.inOut' }, 0.5 + n * dur * 2);
        t.to(s, { [ch]: base, duration: dur, ease: 'sine.inOut' }, 0.5 + dur + n * dur * 2);
      }
    }
    let end = 0.5 + hold;
    for (const [ch, , reps = 3, dur = 0.28] of motions) end = Math.max(end, 0.5 + reps * dur * ((ch === 'legs' || ch === 'armsAlt') ? 1 : 2) + 0.2);
    this._khep(t, 0.45, end, { lift42d: 0, seat: 0, squat42e: 0, nhacL: 0, nhacR: 0 });
    return t;
  }

  stirPot() { return this._act400({ L: [40, -98], R: [58, -72] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', -34, 5, .24], ['than', -3, 5, .24]]); }
  flipPancake() { return this._act400({ L: [38, -90], R: [66, -58] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', -44, 3, .28], ['dauY', 4, 3, .28]]); }
  kneadDough() { return this._act400({ L: [48, -82], R: [48, -82] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovBatR', 18, 5, .26], ['ovBatL', 18, 5, .26], ['seat', .08, 5, .26]]); }
  rollRoti() { return this._act400({ L: [44, -86], R: [54, -74] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['mo', 'xoe'], [['ovBatR', 23, 5, .24], ['ovBatL', 13, 5, .24]]); }
  chopVegetables() { return this._act400({ L: [42, -94], R: [60, -68] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', -39, 6, .18], ['dauY', 3, 6, .18]]); }
  peelPotato() { return this._act400({ L: [44, -108], R: [52, -102] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', 21, 5, .22]]); }
  washDishes() { return this._act400({ L: [46, -88], R: [58, -78] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', -31, 5, .24], ['ovCangL', 23, 5, .24]]); }
  dryPlate() { return this._act400({ L: [44, -102], R: [56, -86] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', 29, 4, .28]]); }
  pourTea() { return this._act400({ L: [40, -86], R: [58, -52] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', -21, 2, .45], ['dauY', 5, 2, .45]]); }
  sipTea() { return this._act400({ L: [36, -60], R: [104, 128] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['mo', 'nam'], [['dauY', -5, 2, .5]]); }
  tasteSoup() { return this._act400({ L: [40, -82], R: [104, 128] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['mieng', .45, 3, .3], ['dau', 6, 2, .4]]); }
  servePlate() { return this._act400({ L: [50, -78], R: [50, -78] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovBatR', 13, 2, .42], ['than', -3, 2, .42]]); }
  setTable() { return this._act400({ L: [48, -74], R: [62, -60] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovBatR', 21, 4, .3], ['than', -5, 4, .3]]); }
  foldClothes() { return this._act400({ L: [46, -92], R: [58, -80] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', -36, 4, .3], ['ovCangL', -18, 4, .3]]); }
  ironShirt() { return this._act400({ L: [42, -90], R: [64, -62] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['mo', 'nam'], [['ovBatR', 29, 5, .3], ['than', -4, 5, .3]]); }
  hangLaundry() { return this._act400({ L: [104, 38], R: [118, 30] }, {cuoi:0.8,dauY:-6,nhinY:-0.9,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', 23, 3, .34]]); }
  makeBed() { return this._act400({ L: [50, -68], R: [50, -68] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovBatR', 26, 4, .32], ['seat', .1, 4, .32]]); }
  fluffPillow() { return this._act400({ L: [48, -96], R: [48, -96] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['ovCangR', -26, 4, .26], ['ovCangL', -26, 4, .26]]); }
  dustShelf() { return this._act400({ L: [38, -70], R: [84, 18] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'xoe'], [['ovCangR', 31, 5, .22]]); }
  mopFloor() { return this._act400({ L: [54, -64], R: [54, -64] }, {cuoi:0.55,dauY:18,nhinY:1,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['than', -12, 4, .36], ['ovBatR', 18, 4, .36]]); }
  vacuumFloor() { return this._act400({ L: [58, -60], R: [58, -60] }, {cuoi:0.55,dauY:18,nhinY:1,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovBatR', 23, 4, .34], ['seat', .08, 4, .34]]); }
  carryTrashBag() { return this._act400({ L: [30, -48], R: [40, -36] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['mo', 'nam'], [['legs', .55, 4, .3], ['than', -4, 4, .3]]); }
  mistPlants() { return this._act400({ L: [38, -74], R: [70, -50] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'nam'], [['ovCangR', -23, 4, .3], ['dauY', 4, 4, .3]]); }
  feedBirds() { return this._act400({ L: [44, -86], R: [62, -44] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', -29, 3, .32], ['dauY', -4, 3, .32]]); }
  openLaptop() { return this._act400({ L: [46, -88], R: [58, -76] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', -39, 2, .42]]); }
  closeLaptop() { return this._act400({ L: [48, -82], R: [58, -74] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovCangR', 34, 2, .4], ['dauY', 4, 2, .4]]); }
  mouseClick() { return this._act400({ L: [38, -86], R: [54, -82] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['mo', 'xoe'], [['ovCangR', -13, 6, .16]]); }
  scrollTablet() { return this._act400({ L: [44, -106], R: [54, -98] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'mot'], [['ovCangR', -21, 5, .2]]); }
  swipeScreen() { return this._act400({ L: [44, -110], R: [56, -94] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'mot'], [['ovCangR', 31, 4, .22]]); }
  takePhotoCamera() { return this._act400({ L: [84, 110], R: [84, 110] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['ovCangR', -12, 3, .3], ['mieng', .3, 3, .3]]); }
  filmWithPhone() { return this._act400({ L: [78, 104], R: [78, 104] }, {cuoi:0.5,dauY:2,nhinY:0.3,mayL:0.6,mayR:0.6}, ['nam', 'nam'], [['than', -6, 3, .42]]); }
  scanDocument() { return this._act400({ L: [44, -84], R: [66, -56] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['mo', 'xoe'], [['ovBatR', 26, 3, .36], ['dauY', 5, 3, .36]]); }
  collectPrintout() { return this._act400({ L: [48, -80], R: [62, -62] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', -23, 3, .32]]); }
  staplePapers() { return this._act400({ L: [46, -94], R: [60, -86] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', -31, 3, .26], ['seat', .06, 3, .26]]); }
  fileDocuments() { return this._act400({ L: [44, -90], R: [68, -60] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovBatR', 23, 4, .3]]); }
  highlightText() { return this._act400({ L: [42, -98], R: [56, -90] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', 23, 5, .22]]); }
  underlineText() { return this._act400({ L: [42, -96], R: [58, -88] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', 18, 5, .24], ['dauY', 3, 5, .24]]); }
  eraseBoard() { return this._act400({ L: [38, -68], R: [88, 22] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'xoe'], [['ovCangR', 36, 5, .22], ['than', -4, 5, .22]]); }
  writeOnBoard() { return this._act400({ L: [36, -60], R: [82, 30] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', 26, 5, .24], ['dau', -4, 5, .24]]); }
  explainChart() { return this._act400({ L: [38, -72], R: [80, -28] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'xoe'], [['ovCangR', -26, 3, .32], ['mieng', .45, 3, .32]]); }
  readNewspaper() { return this._act400({ L: [88, -62], R: [88, -62] }, {cuoi:0.5,dauY:8,nhinY:0.8,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['dau', -6, 3, .42]]); }
  flipBookPage() { return this._act400({ L: [44, -104], R: [58, -92] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovCangR', -42, 3, .34]]); }
  bookmarkPage() { return this._act400({ L: [44, -100], R: [60, -90] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'mot'], [['ovCangR', -26, 2, .4]]); }
  packSchoolBag() { return this._act400({ L: [48, -78], R: [60, -70] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', -31, 4, .3], ['seat', .08, 4, .3]]); }
  zipBag() { return this._act400({ L: [46, -92], R: [62, -78] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', 39, 2, .42]]); }
  unlockPadlock() { return this._act400({ L: [46, -108], R: [56, -102] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', 23, 3, .3]]); }
  countMoney() { return this._act400({ L: [46, -110], R: [58, -100] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'xoe'], [['ovCangR', -21, 6, .18], ['dauY', 3, 6, .18]]); }
  countCoins() { return this._act400({ L: [44, -106], R: [56, -98] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['mo', 'mot'], [['ovCangR', -16, 6, .17]]); }
  pullSuitcase() { return this._act400({ L: [30, -44], R: [26, -30] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'nam'], [['legs', .6, 5, .28], ['than', -3, 5, .28]]); }
  liftSuitcase() { return this._act400({ L: [48, -74], R: [48, -74] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['nam', 'nam'], [['seat', .22, 2, .42], ['ovBatR', -18, 2, .42]]); }
  wearBackpack() { return this._act400({ L: [74, -122], R: [74, -122] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['seat', .1, 3, .3], ['than', -4, 3, .3]]); }
  checkMap() { return this._act400({ L: [86, -66], R: [86, -66] }, {cuoi:0.5,dauY:10,nhinY:0.9,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['dau', -7, 3, .4]]); }
  hailTaxi() { return this._act400({ L: [28, -40], R: [138, 16] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'xoe'], [['ovCangR', -31, 4, .24], ['lift42d', 10, 3, .26]]); }
  boardBusStep() { return this._act400({ L: [50, -82], R: [72, -50] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'nam'], [['legs', .8, 3, .36], ['seat', .12, 3, .36]]); }
  holdBusStrap() { return this._act400({ L: [30, -50], R: [128, 42] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['than', -6, 4, .34]]); }
  rideScooterGrip() { return this._act400({ L: [48, -88], R: [48, -88] }, {cuoi:0.9,mayL:0.7,mayR:0.7,seat:.34}, ['nam', 'nam'], [['than', -5, 4, .3]]); }
  driveCarSteering() { return this._act400({ L: [60, -82], R: [60, -82] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['nam', 'nam'], [['ovCangR', 21, 4, .3], ['ovCangL', -21, 4, .3]]); }
  fastenSeatbelt() { return this._act400({ L: [52, -114], R: [66, -86] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', -39, 2, .42]]); }
  lookOutWindow() { return this._act400({ L: [40, -90], R: [78, -108] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['mo', 'xoe'], [['dau', 8, 2, .5]]); }
  waveTrainWindow() { return this._act400({ L: [38, -86], R: [116, 34] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', -34, 5, .22]]); }
  carryShoppingBags() { return this._act400({ L: [34, -34], R: [34, -34] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['legs', .55, 5, .28], ['ovBatR', 10, 5, .28]]); }
  pushShoppingCart() { return this._act400({ L: [58, -66], R: [58, -66] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['legs', .5, 5, .3], ['than', 3, 5, .3]]); }
  pickFruitMarket() { return this._act400({ L: [42, -88], R: [62, -58] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'xoe'], [['ovCangR', -26, 3, .32], ['dauY', 5, 3, .32]]); }
  deepBreathing() { return this._act400({ L: [46, -116], R: [46, -116] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovBatR', 29, 3, .55], ['dauY', -5, 3, .55]]); }
  meditateSit() { return this._act400({ L: [72, -68], R: [72, -68] }, {cuoi:0.6,matY:0.6,mayL:0.5,mayR:0.5,seat:.85}, ['xoe', 'xoe'], [['dauY', 5, 2, .6]]); }
  yogaWarrior() { return this._act400({ L: [88, -6], R: [88, -6] }, {cuoi:0.95,dauY:-4,tho:1,mayL:0.75,mayR:0.75}, ['xoe', 'xoe'], [['than', -4, 2, .5], ['seat', .14, 2, .5]]); }
  yogaTriangle() { return this._act400({ L: [132, 16], R: [26, -28] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['than', 7, 2, .55]]); }
  yogaCobra() { return this._act400({ L: [36, -42], R: [36, -42] }, {cuoi:0.8,dauY:-8,nhinY:-0.9,mayL:0.85,mayR:0.85,seat:.55}, ['xoe', 'xoe'], [['dauY', -6, 2, .55]]); }
  plankHold() { return this._act400({ L: [38, -44], R: [38, -44] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:6,seat:.62}, ['xoe', 'xoe'], [['than', 3, 3, .4]]); }
  wallSit() { return this._act400({ L: [40, -92], R: [40, -92] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4,seat:.72}, ['xoe', 'xoe'], [['dauY', 4, 3, .4]]); }
  lungeSteps() { return this._act400({ L: [56, -74], R: [44, -86] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['legs', .85, 4, .38], ['seat', .16, 4, .38]]); }
  burpeeJump() { return this._act400({ L: [118, 20], R: [118, 20] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['lift42d', 24, 3, .3], ['seat', .2, 3, .3]]); }
  mountainClimbers() { return this._act400({ L: [44, -62], R: [44, -62] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4,seat:.36}, ['xoe', 'xoe'], [['legs', .9, 6, .2]]); }
  armCircles() { return this._act400({ L: [86, -8], R: [86, -8] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', 47, 5, .24], ['ovCangL', 47, 5, .24]]); }
  shoulderRolls() { return this._act400({ L: [34, -52], R: [34, -52] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['mo', 'mo'], [['than', -5, 4, .36], ['dau', 6, 4, .36]]); }
  wristStretch() { return this._act400({ L: [50, -102], R: [72, -86] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovCangR', -31, 2, .5]]); }
  ankleCircles() { return this._act400({ L: [44, -86], R: [44, -86] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['legs', .45, 5, .26], ['than', -4, 5, .26]]); }
  hamstringStretch() { return this._act400({ L: [18, -24], R: [18, -24] }, {cuoi:0.55,dauY:20,nhinY:1,mayL:0.55,mayR:0.55,seat:.45}, ['mo', 'mo'], [['dauY', 8, 2, .5], ['than', 6, 2, .5]]); }
  quadStretch() { return this._act400({ L: [84, -22], R: [28, -38] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'nam'], [['than', -5, 3, .4], ['legs', .55, 1, .5]]); }
  chestOpenerStretch() { return this._act400({ L: [72, -128], R: [72, -128] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovBatR', 21, 2, .55], ['dauY', -5, 2, .55]]); }
  catCowStretch() { return this._act400({ L: [40, -58], R: [40, -58] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5,seat:.62}, ['xoe', 'xoe'], [['dauY', 12, 3, .45]]); }
  singleLegBalance() { return this._act400({ L: [92, -10], R: [74, -60] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['than', -6, 4, .38], ['legs', .6, 1, .5]]); }
  heelRaises() { return this._act400({ L: [42, -62], R: [42, -62] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['lift42d', 12, 5, .28]]); }
  tickleLaugh() { return this._act400({ L: [50, -106], R: [50, -106] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['seat', .18, 5, .2], ['than', -6, 5, .2]]); }
  coverMouthLaugh() { return this._act400({ L: [38, -74], R: [110, 128] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'xoe'], [['seat', .12, 4, .22]]); }
  wipeSweatBrow() { return this._act400({ L: [36, -56], R: [96, 86] }, {cuoi:0.3,mieng:0.5,mayL:0.4,mayR:0.4,dauY:5}, ['mo', 'xoe'], [['ovCangR', -39, 3, .3]]); }
  fanSelfHot() { return this._act400({ L: [38, -70], R: [64, -118] }, {cuoi:0.3,mieng:0.5,mayL:0.4,mayR:0.4,dauY:5}, ['mo', 'xoe'], [['ovCangR', -47, 6, .18], ['mieng', .4, 3, .3]]); }
  shiverCold() { return this._act400({ L: [50, -128], R: [50, -128] }, {cuoi:0.3,matY:0.5,mayL:0.4,mayR:0.4,seat:0.12}, ['nam', 'nam'], [['than', -4, 6, .14], ['seat', .06, 6, .14]]); }
  hugSelfCold() { return this._act400({ L: [62, -142], R: [62, -142] }, {cuoi:0.3,matY:0.5,mayL:0.4,mayR:0.4,seat:0.12}, ['xoe', 'xoe'], [['than', -5, 3, .36]]); }
  rubHandsWarm() { return this._act400({ L: [48, -112], R: [48, -112] }, {cuoi:0.3,matY:0.5,mayL:0.4,mayR:0.4,seat:0.12}, ['xoe', 'xoe'], [['ovCangR', 31, 6, .18], ['ovCangL', -31, 6, .18]]); }
  stretchMorningWake() { return this._act400({ L: [146, 10], R: [146, 10] }, {cuoi:0.25,matY:0.7,dauY:8,mayL:0.4,mayR:0.4}, ['xoe', 'xoe'], [['dauY', -6, 2, .5], ['mieng', .7, 2, .5]]); }
  rubSleepyEyes() { return this._act400({ L: [110, 128], R: [110, 128] }, {cuoi:0.25,matY:0.7,dauY:8,mayL:0.4,mayR:0.4}, ['nam', 'nam'], [['ovCangR', 23, 4, .28]]); }
  yawnCoverMouth() { return this._act400({ L: [36, -62], R: [104, 118] }, {cuoi:0.25,matY:0.7,dauY:8,mayL:0.4,mayR:0.4}, ['mo', 'xoe'], [['mieng', .8, 2, .5], ['dauY', 6, 2, .5]]); }
  sneezeElbow() { return this._act400({ L: [110, 128], R: [38, -50] }, {cuoi:-0.3,matY:0.75,mayL:0.3,mayR:0.3,dau:6}, ['xoe', 'mo'], [['seat', .2, 2, .26], ['dauY', 10, 2, .26]]); }
  coughFist() { return this._act400({ L: [38, -68], R: [116, 118] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['mo', 'nam'], [['seat', .14, 4, .22]]); }
  hiccupCover() { return this._act400({ L: [110, 128], R: [110, 128] }, {cuoi:0.6,mieng:0.7,mayL:1,mayR:1}, ['xoe', 'xoe'], [['seat', .12, 4, .24], ['mieng', .5, 4, .24]]); }
  sniffFlower() { return this._act400({ L: [42, -98], R: [110, 118] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['mo', 'nam'], [['dauY', 5, 2, .5], ['matY', .5, 2, .5]]); }
  smellFoodHappy() { return this._act400({ L: [44, -94], R: [104, 128] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'xoe'], [['dauY', 4, 2, .45], ['mieng', .4, 2, .45]]); }
  tasteSourFace() { return this._act400({ L: [52, -110], R: [52, -110] }, {cuoi:-0.3,matY:0.75,mayL:0.3,mayR:0.3,dau:6}, ['xoe', 'xoe'], [['dau', -10, 3, .3], ['seat', .08, 3, .3]]); }
  tasteSpicyFan() { return this._act400({ L: [56, -116], R: [56, -116] }, {cuoi:0.3,mieng:0.5,mayL:0.4,mayR:0.4,dauY:5}, ['xoe', 'xoe'], [['ovCangR', -39, 6, .16], ['ovCangL', -39, 6, .16], ['mieng', .6, 3, .3]]); }
  braidHair() { return this._act400({ L: [92, 96], R: [92, 96] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', -34, 5, .26], ['ovCangL', 34, 5, .26]]); }
  tiePonytail() { return this._act400({ L: [118, 104], R: [118, 104] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', -26, 3, .34], ['dau', 6, 3, .34]]); }
  applyCreamFace() { return this._act400({ L: [104, 128], R: [104, 128] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovCangR', 26, 4, .3], ['ovCangL', -26, 4, .3]]); }
  scrubHands() { return this._act400({ L: [46, -108], R: [46, -108] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', 36, 6, .18], ['ovCangL', -36, 6, .18]]); }
  trimNailsSelf() { return this._act400({ L: [48, -112], R: [58, -104] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', -18, 5, .2]]); }
  fileNails() { return this._act400({ L: [48, -110], R: [60, -98] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['ovCangR', 29, 5, .2]]); }
  putOnWatch() { return this._act400({ L: [52, -106], R: [50, -118] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'nam'], [['ovCangR', -21, 3, .32]]); }
  putOnNecklace() { return this._act400({ L: [72, -150], R: [72, -150] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['nam', 'nam'], [['dauY', 8, 2, .45]]); }
  putOnEarrings() { return this._act400({ L: [84, 118], R: [38, -50] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'mo'], [['ovCangR', -18, 4, .28], ['dau', 8, 2, .4]]); }
  adjustGlasses() { return this._act400({ L: [36, -60], R: [72, 138] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', -14, 2, .4], ['dauY', 3, 2, .4]]); }
  cleanGlasses() { return this._act400({ L: [48, -108], R: [58, -100] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'xoe'], [['ovCangR', 26, 5, .22]]); }
  putOnCap() { return this._act400({ L: [110, 92], R: [110, 92] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['dauY', 6, 2, .42]]); }
  tieScarf() { return this._act400({ L: [110, 128], R: [110, 128] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', -31, 3, .34], ['ovCangL', 31, 3, .34]]); }
  buttonShirt() { return this._act400({ L: [50, -116], R: [50, -116] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', -21, 4, .3], ['dauY', 6, 4, .3]]); }
  zipJacket() { return this._act400({ L: [46, -100], R: [54, -108] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'nam'], [['ovCangR', -44, 2, .44], ['dauY', 5, 2, .44]]); }
  adjustTie() { return this._act400({ L: [104, 118], R: [104, 118] }, {cuoi:0.95,dauY:-4,tho:1,mayL:0.75,mayR:0.75}, ['nam', 'nam'], [['ovCangR', 18, 3, .34], ['dauY', 4, 3, .34]]); }
}, { lists: { DONG_TAC: ['stirPot', 'flipPancake', 'kneadDough', 'rollRoti', 'chopVegetables', 'peelPotato', 'washDishes', 'dryPlate', 'pourTea', 'sipTea', 'tasteSoup', 'servePlate', 'setTable', 'foldClothes', 'ironShirt', 'hangLaundry', 'makeBed', 'fluffPillow', 'dustShelf', 'mopFloor', 'vacuumFloor', 'carryTrashBag', 'mistPlants', 'feedBirds', 'openLaptop', 'closeLaptop', 'mouseClick', 'scrollTablet', 'swipeScreen', 'takePhotoCamera', 'filmWithPhone', 'scanDocument', 'collectPrintout', 'staplePapers', 'fileDocuments', 'highlightText', 'underlineText', 'eraseBoard', 'writeOnBoard', 'explainChart', 'readNewspaper', 'flipBookPage', 'bookmarkPage', 'packSchoolBag', 'zipBag', 'unlockPadlock', 'countMoney', 'countCoins', 'pullSuitcase', 'liftSuitcase', 'wearBackpack', 'checkMap', 'hailTaxi', 'boardBusStep', 'holdBusStrap', 'rideScooterGrip', 'driveCarSteering', 'fastenSeatbelt', 'lookOutWindow', 'waveTrainWindow', 'carryShoppingBags', 'pushShoppingCart', 'pickFruitMarket', 'deepBreathing', 'meditateSit', 'yogaWarrior', 'yogaTriangle', 'yogaCobra', 'plankHold', 'wallSit', 'lungeSteps', 'burpeeJump', 'mountainClimbers', 'armCircles', 'shoulderRolls', 'wristStretch', 'ankleCircles', 'hamstringStretch', 'quadStretch', 'chestOpenerStretch', 'catCowStretch', 'singleLegBalance', 'heelRaises', 'tickleLaugh', 'coverMouthLaugh', 'wipeSweatBrow', 'fanSelfHot', 'shiverCold', 'hugSelfCold', 'rubHandsWarm', 'stretchMorningWake', 'rubSleepyEyes', 'yawnCoverMouth', 'sneezeElbow', 'coughFist', 'hiccupCover', 'sniffFlower', 'smellFoodHappy', 'tasteSourFace', 'tasteSpicyFan', 'braidHair', 'tiePonytail', 'applyCreamFace', 'scrubHands', 'trimNailsSelf', 'fileNails', 'putOnWatch', 'putOnNecklace', 'putOnEarrings', 'adjustGlasses', 'cleanGlasses', 'putOnCap', 'tieScarf', 'buttonShirt', 'zipJacket', 'adjustTie'] } });
