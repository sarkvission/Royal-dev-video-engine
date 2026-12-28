// runtime/person/batch500.js — Larry 500-batch actions (Sarkvission IP, 2026-12-28).
// 113 genuine real-world actions: sports/games, music/dance, nature/weather, professions/tools, celebration/play.
// Character-agnostic base rig channels only (boy/girl same rig = auto apply).
// Strict QC: har action Larry + Karry sheet par 2 baar check; slop save nahi hota.
import { mix } from './shared.js';
export default (RigSVG) => mix(RigSVG, class {
  _act500(arms, face = {}, hands = ['mo','mo'], motions = [], hold = 2.1) {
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

  footballDribble() { return this._act500({ L: [48, -78], R: [48, -78] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['nam', 'nam'], [['legs', .75, 6, .22], ['than', -6, 6, .22]]); }
  footballHeader() { return this._act500({ L: [54, -86], R: [54, -86] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['lift42d', 18, 2, .32], ['dauY', -8, 2, .32]]); }
  cricketBowl() { return this._act500({ L: [44, -74], R: [142, 24] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', -72, 2, .34], ['legs', .7, 2, .34]]); }
  cricketCatch() { return this._act500({ L: [72, -74], R: [72, -74] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['seat', .16, 2, .34], ['dauY', -5, 2, .34]]); }
  badmintonSmash() { return this._act500({ L: [38, -60], R: [138, 36] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['mo', 'nam'], [['ovCangR', -72, 2, .3], ['lift42d', 16, 2, .3]]); }
  tableTennisServe() { return this._act500({ L: [50, -94], R: [72, -62] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', -47, 3, .28]]); }
  volleyballServe() { return this._act500({ L: [66, -108], R: [96, 58] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'nam'], [['ovCangR', -68, 2, .34], ['lift42d', 12, 2, .34]]); }
  volleyballDig() { return this._act500({ L: [58, -62], R: [58, -62] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'xoe'], [['seat', .3, 2, .36], ['ovBatR', 16, 2, .36]]); }
  kabaddiRaid() { return this._act500({ L: [70, -86], R: [70, -86] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'xoe'], [['legs', .8, 5, .26], ['than', -8, 5, .26]]); }
  chaseSteps() { return this._act500({ L: [52, -90], R: [52, -90] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['legs', .85, 6, .2], ['armsAlt', 20, 6, .2]]); }
  throwDiscus() { return this._act500({ L: [84, -24], R: [84, -24] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'nam'], [['than', -16, 2, .36], ['ovCangR', 39, 2, .36]]); }
  shotPutThrow() { return this._act500({ L: [50, -94], R: [62, 112] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['mo', 'nam'], [['ovCangR', -72, 2, .34], ['than', -10, 2, .34]]); }
  longJumpLeap() { return this._act500({ L: [112, 26], R: [112, 26] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['lift42d', 30, 2, .36], ['seat', .18, 2, .36]]); }
  highJumpArch() { return this._act500({ L: [128, 22], R: [58, -70] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'xoe'], [['lift42d', 32, 2, .38], ['than', 8, 2, .38]]); }
  sprintStart() { return this._act500({ L: [30, -56], R: [30, -56] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:14,seat:.68}, ['xoe', 'xoe'], [['dauY', 8, 2, .45]]); }
  relayBatonPass() { return this._act500({ L: [38, -66], R: [72, -48] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['legs', .7, 4, .26], ['ovCangR', -23, 2, .36]]); }
  tugRopePull() { return this._act500({ L: [66, -98], R: [66, -98] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['nam', 'nam'], [['than', 7, 4, .34], ['seat', .2, 4, .34]]); }
  hopscotchJump() { return this._act500({ L: [72, -28], R: [72, -28] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['lift42d', 18, 4, .28], ['legs', .5, 4, .28]]); }
  jumpRope() { return this._act500({ L: [70, -74], R: [70, -74] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['lift42d', 16, 6, .24], ['ovCangR', 31, 6, .24], ['ovCangL', 31, 6, .24]]); }
  hulaHoopSpin() { return this._act500({ L: [78, -94], R: [78, -94] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['than', -10, 6, .24], ['seat', .08, 6, .24]]); }
  yoYoPlay() { return this._act500({ L: [36, -54], R: [58, -58] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', -44, 4, .28]]); }
  spinTopLaunch() { return this._act500({ L: [44, -86], R: [66, -40] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'nam'], [['ovCangR', -55, 2, .32], ['seat', .14, 2, .32]]); }
  flyKitePull() { return this._act500({ L: [50, -100], R: [84, 44] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'nam'], [['ovCangR', -36, 4, .3], ['dauY', -7, 3, .36]]); }
  catchBallTwoHands() { return this._act500({ L: [74, -70], R: [74, -70] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['seat', .14, 2, .36], ['dauY', -4, 2, .36]]); }
  throwFrisbee() { return this._act500({ L: [42, -82], R: [78, -36] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'xoe'], [['than', -14, 2, .34], ['ovCangR', 47, 2, .34]]); }
  bowlBowlingBall() { return this._act500({ L: [40, -60], R: [64, -30] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['seat', .24, 2, .38], ['ovCangR', -52, 2, .38]]); }
  playGuitarStrum() { return this._act500({ L: [58, -94], R: [66, -68] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', -39, 6, .2], ['than', -4, 3, .36]]); }
  playViolinBow() { return this._act500({ L: [78, -118], R: [80, -54] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['nam', 'nam'], [['ovCangR', 39, 5, .3], ['dau', 8, 2, .5]]); }
  playFlute() { return this._act500({ L: [58, 138], R: [92, 84] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['than', -5, 3, .42], ['mieng', .25, 3, .42]]); }
  playTabla() { return this._act500({ L: [38, -96], R: [38, -96] }, {cuoi:0.9,mayL:0.7,mayR:0.7,seat:.42}, ['xoe', 'xoe'], [['ovCangR', -22, 6, .18], ['ovCangL', -22, 6, .18]]); }
  playDholBeat() { return this._act500({ L: [66, -78], R: [72, -66] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['ovCangR', -44, 5, .22], ['ovCangL', -26, 5, .22], ['seat', .1, 5, .22]]); }
  playPianoKeys() { return this._act500({ L: [40, -98], R: [40, -98] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5,seat:.42}, ['xoe', 'xoe'], [['ovCangR', -14, 6, .2], ['ovCangL', -14, 6, .2]]); }
  playHarmonium() { return this._act500({ L: [36, -100], R: [44, -84] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5,seat:.42}, ['xoe', 'xoe'], [['ovCangR', -18, 5, .26], ['ovBatL', 14, 5, .26]]); }
  tapFootRhythm() { return this._act500({ L: [44, -94], R: [44, -94] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['legs', .5, 6, .22], ['than', -5, 6, .22]]); }
  conductOrchestra() { return this._act500({ L: [88, -34], R: [84, -46] }, {cuoi:0.95,dauY:-4,tho:1,mayL:0.75,mayR:0.75}, ['mo', 'nam'], [['ovCangR', -44, 5, .26], ['ovCangL', -31, 5, .26]]); }
  danceBhangraArms() { return this._act500({ L: [132, 24], R: [132, 24] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['lift42d', 14, 4, .28], ['ovCangR', -34, 4, .28], ['ovCangL', -34, 4, .28]]); }
  danceGarbaClap() { return this._act500({ L: [58, -140], R: [58, -140] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', -24, 5, .24], ['ovCangL', -24, 5, .24], ['legs', .45, 5, .24]]); }
  danceKathakSpin() { return this._act500({ L: [88, -16], R: [66, -108] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['than', -12, 4, .3], ['lift42d', 10, 4, .3]]); }
  danceHipHopStep() { return this._act500({ L: [58, -92], R: [58, -92] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['legs', .65, 5, .26], ['seat', .16, 5, .26], ['armsAlt', 16, 5, .26]]); }
  danceSalsaStep() { return this._act500({ L: [72, -82], R: [72, -82] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['legs', .6, 5, .26], ['than', -9, 5, .26]]); }
  moonwalkSlide() { return this._act500({ L: [50, -86], R: [78, -60] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['legs', .55, 5, .3], ['than', 6, 5, .3]]); }
  breakdanceFreeze() { return this._act500({ L: [112, 42], R: [38, -62] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4,seat:.55}, ['xoe', 'xoe'], [['lift42d', 12, 2, .4]]); }
  balletPirouette() { return this._act500({ L: [124, 28], R: [72, -30] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['lift42d', 14, 3, .34], ['than', -8, 3, .34]]); }
  balletPlie() { return this._act500({ L: [78, -34], R: [78, -34] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['seat', .26, 3, .42]]); }
  folkDanceTwirl() { return this._act500({ L: [104, 18], R: [104, 18] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['than', -10, 4, .3], ['lift42d', 10, 4, .3]]); }
  drumStickHit() { return this._act500({ L: [62, -82], R: [70, -70] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['ovCangR', -47, 6, .18], ['ovCangL', -47, 6, .18]]); }
  catchRainDrops() { return this._act500({ L: [72, -44], R: [72, -44] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['dauY', -8, 2, .5], ['ovCangR', 18, 3, .36]]); }
  splashPuddle() { return this._act500({ L: [58, -74], R: [58, -74] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['legs', .7, 4, .26], ['lift42d', 12, 4, .26]]); }
  openUmbrella() { return this._act500({ L: [38, -70], R: [96, 52] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'nam'], [['ovCangR', -39, 2, .42], ['dauY', -6, 2, .42]]); }
  closeUmbrellaShake() { return this._act500({ L: [44, -82], R: [72, -54] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', 31, 4, .24]]); }
  shieldEyesSun() { return this._act500({ L: [36, -54], R: [74, 116] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'xoe'], [['dau', -5, 2, .45]]); }
  lookAtRainbow() { return this._act500({ L: [40, -74], R: [96, 36] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'mot'], [['dauY', -7, 2, .5], ['mieng', .45, 2, .5]]); }
  feelWindArms() { return this._act500({ L: [96, -12], R: [96, -12] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['dauY', -6, 2, .55], ['than', -4, 3, .42]]); }
  throwSnowball() { return this._act500({ L: [42, -78], R: [118, 52] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'nam'], [['ovCangR', -72, 2, .3], ['than', -10, 2, .3]]); }
  buildSnowmanPat() { return this._act500({ L: [38, -86], R: [38, -86] }, {cuoi:0.9,mayL:0.7,mayR:0.7,seat:.3}, ['xoe', 'xoe'], [['ovCangR', 18, 4, .28], ['ovCangL', 18, 4, .28]]); }
  warmHandsFire() { return this._act500({ L: [40, -106], R: [32, -114] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5,seat:.36}, ['xoe', 'xoe'], [['ovCangR', 16, 4, .3], ['ovCangL', -16, 4, .3]]); }
  lightDiya() { return this._act500({ L: [48, -92], R: [64, -78] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'nam'], [['ovCangR', -21, 2, .44], ['dauY', 7, 2, .44]]); }
  flyPaperPlane() { return this._act500({ L: [40, -74], R: [92, 30] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'xoe'], [['ovCangR', -57, 2, .32], ['dauY', -5, 2, .4]]); }
  blowDandelion() { return this._act500({ L: [42, -96], R: [110, 118] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['mo', 'nam'], [['mieng', .55, 3, .36], ['chum', .6, 3, .36]]); }
  chaseButterfly() { return this._act500({ L: [76, -60], R: [86, 20] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['legs', .65, 5, .26], ['ovCangR', -31, 4, .3]]); }
  pickFlower() { return this._act500({ L: [44, -74], R: [68, -52] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'nam'], [['seat', .28, 2, .4], ['ovCangR', -23, 2, .4]]); }
  plantSeedDig() { return this._act500({ L: [36, -80], R: [48, -72] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55,seat:.42}, ['xoe', 'xoe'], [['ovCangR', 22, 4, .28]]); }
  digGardenSoil() { return this._act500({ L: [58, -66], R: [58, -66] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['nam', 'nam'], [['seat', .24, 3, .38], ['ovBatR', 23, 3, .38]]); }
  rakeLeaves() { return this._act500({ L: [60, -62], R: [60, -62] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['nam', 'nam'], [['ovBatR', 26, 4, .34], ['than', -7, 4, .34]]); }
  sawWood() { return this._act500({ L: [46, -88], R: [72, -54] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'nam'], [['ovBatR', 31, 5, .28], ['than', -6, 5, .28]]); }
  drillHole() { return this._act500({ L: [48, -92], R: [66, -78] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', -18, 5, .2], ['seat', .08, 5, .2]]); }
  wrenchTurn() { return this._act500({ L: [46, -96], R: [64, -82] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['mo', 'nam'], [['ovCangR', 39, 4, .28]]); }
  paintRollerWall() { return this._act500({ L: [38, -66], R: [92, 34] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'nam'], [['ovCangR', -44, 4, .3], ['dauY', -4, 4, .3]]); }
  climbLadder() { return this._act500({ L: [96, 44], R: [96, 44] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['nam', 'nam'], [['legs', .75, 4, .34], ['ovCangR', -31, 4, .34]]); }
  carryBricks() { return this._act500({ L: [50, -82], R: [50, -82] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'xoe'], [['legs', .5, 4, .32], ['seat', .1, 4, .32]]); }
  mixCementStir() { return this._act500({ L: [56, -70], R: [56, -70] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['nam', 'nam'], [['than', -11, 4, .36], ['ovBatR', 21, 4, .36]]); }
  stitchCloth() { return this._act500({ L: [46, -106], R: [58, -96] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', -29, 5, .24]]); }
  knitSweater() { return this._act500({ L: [36, -112], R: [44, -104] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5,seat:.42}, ['nam', 'nam'], [['ovCangR', 18, 5, .24], ['ovCangL', -18, 5, .24]]); }
  weaveLoom() { return this._act500({ L: [48, -86], R: [40, -94] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6,seat:.42}, ['xoe', 'xoe'], [['ovBatR', 20, 4, .32]]); }
  potterWheelShape() { return this._act500({ L: [40, -96], R: [40, -96] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5,seat:.42}, ['xoe', 'xoe'], [['ovCangR', 14, 4, .32], ['ovCangL', -14, 4, .32]]); }
  barberScissorCut() { return this._act500({ L: [50, -108], R: [78, -86] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55}, ['xoe', 'nam'], [['ovCangR', -21, 6, .16]]); }
  checkHeartbeat() { return this._act500({ L: [44, -94], R: [64, -122] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['mo', 'xoe'], [['dau', 7, 2, .45]]); }
  nurseBandageArm() { return this._act500({ L: [50, -98], R: [66, -86] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', 31, 4, .3]]); }
  teacherRingBell() { return this._act500({ L: [38, -68], R: [80, -78] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['mo', 'nam'], [['ovCangR', -36, 5, .2]]); }
  farmerSowSeeds() { return this._act500({ L: [48, -82], R: [62, -52] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovCangR', -34, 4, .3], ['legs', .5, 4, .3]]); }
  fishermanCastNet() { return this._act500({ L: [72, -60], R: [84, -40] }, {cuoi:0.4,mayL:0.35,mayR:0.35,dauY:4}, ['xoe', 'xoe'], [['than', -14, 2, .38], ['ovCangR', 44, 2, .38]]); }
  photographerFocus() { return this._act500({ L: [84, 110], R: [84, 110] }, {cuoi:0.5,dauY:2,nhinY:0.3,mayL:0.6,mayR:0.6}, ['nam', 'nam'], [['ovCangR', -13, 3, .3], ['dau', 6, 2, .4]]); }
  chefTossPan() { return this._act500({ L: [42, -86], R: [68, -60] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'nam'], [['ovCangR', -39, 3, .3], ['seat', .08, 3, .3]]); }
  bakerOvenTray() { return this._act500({ L: [52, -76], R: [52, -76] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['seat', .2, 2, .42], ['ovBatR', -16, 2, .42]]); }
  electricianWireFix() { return this._act500({ L: [82, 44], R: [98, 58] }, {cuoi:0.45,dauY:-8,nhinY:-0.8,mayL:0.55,mayR:0.55}, ['nam', 'nam'], [['ovCangR', 21, 4, .28], ['dauY', -4, 3, .36]]); }
  blowBirthdayCandles() { return this._act500({ L: [52, -92], R: [52, -92] }, {cuoi:0.7,mieng:0.5,chum:0.6,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['mieng', .5, 3, .34], ['dauY', 10, 3, .34]]); }
  cutBirthdayCake() { return this._act500({ L: [44, -90], R: [64, -72] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'nam'], [['ovCangR', -29, 4, .3], ['dauY', 7, 4, .3]]); }
  popPartyPopper() { return this._act500({ L: [66, -106], R: [72, -96] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['ovCangR', -47, 2, .3], ['lift42d', 12, 2, .3]]); }
  throwConfetti() { return this._act500({ L: [116, 28], R: [116, 28] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', -39, 3, .28], ['ovCangL', -39, 3, .28], ['lift42d', 12, 3, .28]]); }
  danceWithBalloon() { return this._act500({ L: [84, -30], R: [96, 24] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['than', -8, 4, .3], ['legs', .45, 4, .3]]); }
  bounceBalloonUp() { return this._act500({ L: [78, -60], R: [84, 30] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', -36, 4, .28], ['dauY', -7, 3, .34]]); }
  openGiftBox() { return this._act500({ L: [48, -88], R: [60, -78] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovCangR', -39, 3, .32], ['mieng', .5, 2, .36]]); }
  tieRakhiWrist() { return this._act500({ L: [56, -108], R: [52, -116] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['nam', 'xoe'], [['ovCangR', 23, 3, .32], ['dauY', 7, 3, .32]]); }
  applyTilakForehead() { return this._act500({ L: [42, -94], R: [78, 140] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['xoe', 'nam'], [['ovCangR', -16, 2, .44], ['dauY', 5, 2, .44]]); }
  garlandWelcome() { return this._act500({ L: [82, -86], R: [82, -86] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], [['ovBatR', 18, 2, .44], ['dauY', 5, 2, .44]]); }
  ringTempleBell() { return this._act500({ L: [38, -70], R: [104, 44] }, {cuoi:0.6,matY:0.45,mayL:0.5,mayR:0.5}, ['mo', 'xoe'], [['ovCangR', -34, 3, .32], ['dauY', -5, 2, .4]]); }
  prayEyesClosed() { return this._act500({ L: [56, -144], R: [56, -144] }, {cuoi:0.6,matY:0.55,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], [['dauY', 9, 2, .55]]); }
  holdSparkler() { return this._act500({ L: [40, -78], R: [76, -42] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['mo', 'nam'], [['ovCangR', 23, 5, .24], ['dauY', -3, 3, .34]]); }
  waveFlag() { return this._act500({ L: [36, -62], R: [124, 30] }, {cuoi:0.95,dauY:-4,tho:1,mayL:0.75,mayR:0.75}, ['mo', 'nam'], [['ovCangR', -31, 5, .26], ['than', -4, 3, .36]]); }
  pullFlagRope() { return this._act500({ L: [68, -114], R: [78, -98] }, {cuoi:0.95,dauY:-4,tho:1,mayL:0.75,mayR:0.75}, ['nam', 'nam'], [['ovCangR', 39, 4, .3], ['dauY', -7, 3, .36]]); }
  paradeMarch() { return this._act500({ L: [54, -82], R: [54, -82] }, {cuoi:0.95,dauY:-4,tho:1,mayL:0.75,mayR:0.75}, ['nam', 'nam'], [['legs', .9, 5, .3], ['armsAlt', 18, 5, .3]]); }
  ringCycleBell() { return this._act500({ L: [46, -90], R: [46, -90] }, {cuoi:0.9,mayL:0.7,mayR:0.7,seat:.3}, ['nam', 'nam'], [['ovCangR', -12, 5, .18]]); }
  pushSwingChild() { return this._act500({ L: [58, -68], R: [58, -68] }, {cuoi:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], [['ovBatR', 23, 4, .34], ['than', 3, 4, .34]]); }
  slideDownPlayground() { return this._act500({ L: [62, -48], R: [62, -48] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85,seat:.68}, ['xoe', 'xoe'], [['lift42d', 10, 2, .36]]); }
  seesawBounce() { return this._act500({ L: [54, -80], R: [54, -80] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85,seat:.62}, ['nam', 'nam'], [['lift42d', 12, 4, .3], ['than', -6, 4, .3]]); }
  merryGoRoundHold() { return this._act500({ L: [76, -86], R: [76, -86] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85}, ['nam', 'nam'], [['than', -9, 5, .28], ['seat', .18, 5, .28]]); }
  buildBlockTower() { return this._act500({ L: [34, -96], R: [48, -86] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6,seat:.42}, ['xoe', 'xoe'], [['ovCangR', -20, 4, .3]]); }
  stackCupsGame() { return this._act500({ L: [34, -100], R: [48, -90] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55,seat:.42}, ['xoe', 'xoe'], [['ovCangR', -24, 4, .26]]); }
  rollDiceGame() { return this._act500({ L: [36, -112], R: [52, -96] }, {cuoi:1,mieng:0.45,mayL:0.85,mayR:0.85,seat:.42}, ['xoe', 'nam'], [['ovCangR', -34, 3, .28]]); }
  shuffleCards() { return this._act500({ L: [48, -104], R: [58, -96] }, {cuoi:0.5,dauY:6,nhinY:0.7,mayL:0.6,mayR:0.6}, ['xoe', 'xoe'], [['ovCangR', 29, 5, .2], ['ovCangL', -29, 5, .2]]); }
  dealPlayingCards() { return this._act500({ L: [32, -108], R: [56, -78] }, {cuoi:0.9,mayL:0.7,mayR:0.7,seat:.42}, ['xoe', 'xoe'], [['ovCangR', -26, 4, .26]]); }
  playCarromStrike() { return this._act500({ L: [36, -104], R: [54, -84] }, {cuoi:0.45,dauY:14,nhinY:0.9,mayL:0.55,mayR:0.55,seat:.42}, ['xoe', 'mot'], [['ovCangR', -28, 3, .26]]); }
  playLudoTokenMove() { return this._act500({ L: [34, -106], R: [50, -92] }, {cuoi:0.9,mayL:0.7,mayR:0.7,seat:.42}, ['xoe', 'mot'], [['ovCangR', -20, 4, .26]]); }
}, { lists: { DONG_TAC: ['footballDribble', 'footballHeader', 'cricketBowl', 'cricketCatch', 'badmintonSmash', 'tableTennisServe', 'volleyballServe', 'volleyballDig', 'kabaddiRaid', 'chaseSteps', 'throwDiscus', 'shotPutThrow', 'longJumpLeap', 'highJumpArch', 'sprintStart', 'relayBatonPass', 'tugRopePull', 'hopscotchJump', 'jumpRope', 'hulaHoopSpin', 'yoYoPlay', 'spinTopLaunch', 'flyKitePull', 'catchBallTwoHands', 'throwFrisbee', 'bowlBowlingBall', 'playGuitarStrum', 'playViolinBow', 'playFlute', 'playTabla', 'playDholBeat', 'playPianoKeys', 'playHarmonium', 'tapFootRhythm', 'conductOrchestra', 'danceBhangraArms', 'danceGarbaClap', 'danceKathakSpin', 'danceHipHopStep', 'danceSalsaStep', 'moonwalkSlide', 'breakdanceFreeze', 'balletPirouette', 'balletPlie', 'folkDanceTwirl', 'drumStickHit', 'catchRainDrops', 'splashPuddle', 'openUmbrella', 'closeUmbrellaShake', 'shieldEyesSun', 'lookAtRainbow', 'feelWindArms', 'throwSnowball', 'buildSnowmanPat', 'warmHandsFire', 'lightDiya', 'flyPaperPlane', 'blowDandelion', 'chaseButterfly', 'pickFlower', 'plantSeedDig', 'digGardenSoil', 'rakeLeaves', 'sawWood', 'drillHole', 'wrenchTurn', 'paintRollerWall', 'climbLadder', 'carryBricks', 'mixCementStir', 'stitchCloth', 'knitSweater', 'weaveLoom', 'potterWheelShape', 'barberScissorCut', 'checkHeartbeat', 'nurseBandageArm', 'teacherRingBell', 'farmerSowSeeds', 'fishermanCastNet', 'photographerFocus', 'chefTossPan', 'bakerOvenTray', 'electricianWireFix', 'blowBirthdayCandles', 'cutBirthdayCake', 'popPartyPopper', 'throwConfetti', 'danceWithBalloon', 'bounceBalloonUp', 'openGiftBox', 'tieRakhiWrist', 'applyTilakForehead', 'garlandWelcome', 'ringTempleBell', 'prayEyesClosed', 'holdSparkler', 'waveFlag', 'pullFlagRope', 'paradeMarch', 'ringCycleBell', 'pushSwingChild', 'slideDownPlayground', 'seesawBounce', 'merryGoRoundHold', 'buildBlockTower', 'stackCupsGame', 'rollDiceGame', 'shuffleCards', 'dealPlayingCards', 'playCarromStrike', 'playLudoTokenMove'] } });
