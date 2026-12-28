// runtime/person/batch300.js — Larry 300-batch actions (Sarkvission IP, 2026-12-28).
// 100 genuine real-world actions. Character-agnostic base rig channels only.
import { mix } from './shared.js';
export default (RigSVG) => mix(RigSVG, class {
  _act300(arms, face = {}, hands = ['mo','mo'], motion = null, hold = 1.9) {
    const t = this.tl(), s = this.s, N = this.NGHI;
    this._faceFront(t);
    this._ovPose(t, arms, { cuoi: 0.8, mayL: 0.6, mayR: 0.6, ...face });
    t.set(s, { tayL: hands[0], tayR: hands[1] }, 0.05);
    if (motion) {
      const [ch, delta, reps = 3, dur = 0.28] = motion;
      let base = face[ch] !== undefined ? face[ch] : (N[ch] || 0);
      if (ch === 'ovBatL' || ch === 'ovBatR') base = arms[ch.slice(-1)][0];
      if (ch === 'ovCangL' || ch === 'ovCangR') base = arms[ch.slice(-1)][1];
      for (let n = 0; n < reps; n++) {
        t.to(s, { [ch]: base + delta, duration: dur, ease: 'sine.inOut' }, 0.5 + n * dur * 2);
        t.to(s, { [ch]: base, duration: dur, ease: 'sine.inOut' }, 0.5 + dur + n * dur * 2);
      }
    }
    this._khep(t, 0.45, 0.5 + hold, { lift42d: 0, seat: 0 });
    return t;
  }

  saluteProud() { return this._act300({ L: [16, -30], R: [118, 128] }, {cuoi:0.9,dauY:-3}, ['mo', 'xoe'], ['dauY', -2, 2, 0.35], 2.0); }
  beckonCome() { return this._act300({ L: [18, -40], R: [52, -95] }, {cuoi:0.85,mieng:0.35}, ['mo', 'xoe'], ['ovCangR', -38, 4, 0.22], 2.0); }
  disapproveThumb() { return this._act300({ L: [18, -35], R: [58, -120] }, {cuoi:0.15,mayL:0.3,mayR:0.3,dau:6}, ['mo', 'nam'], ['dau', -10, 3, 0.3], 2.0); }
  perfectOk() { return this._act300({ L: [20, -60], R: [44, 118] }, {cuoi:1,matY:0.3}, ['mo', 'hai'], ['seat', 0.07, 3, 0.28], 2.0); }
  peaceSign() { return this._act300({ L: [20, -50], R: [52, 132] }, {cuoi:1,dau:7}, ['mo', 'hai'], ['ovBatR', 8, 3, 0.24], 2.0); }
  fingerCountThree() { return this._act300({ L: [24, -95], R: [48, 105] }, {cuoi:0.8,mieng:0.4,mayL:0.8,mayR:0.8}, ['xoe', 'xoe'], ['dauY', -3, 3, 0.3], 2.0); }
  palmStop() { return this._act300({ L: [18, -40], R: [72, -18] }, {cuoi:0.3,mayL:0.4,mayR:0.4}, ['mo', 'xoe'], ['ovBatR', 6, 2, 0.3], 2.0); }
  shrugBoth() { return this._act300({ L: [64, -128], R: [64, -128] }, {cuoi:0.55,dau:8,mayL:0.85,mayR:0.85}, ['xoe', 'xoe'], ['than', -4, 2, 0.4], 2.0); }
  headShakeNo() { return this._act300({ L: [42, -100], R: [42, -100] }, {cuoi:0.25,mayL:0.35,mayR:0.35}, ['xoe', 'xoe'], ['dau', -16, 4, 0.28], 2.0); }
  headNodYes() { return this._act300({ L: [38, -95], R: [38, -95] }, {cuoi:0.9,mieng:0.35}, ['xoe', 'xoe'], ['dauY', 9, 4, 0.28], 2.0); }
  sideStep() { return this._act300({ L: [70, -25], R: [70, -25] }, {cuoi:0.85}, ['xoe', 'xoe'], ['than', -8, 4, 0.3], 2.0); }
  backwardSteps() { return this._act300({ L: [40, -80], R: [40, -80] }, {cuoi:0.6,nhinY:0.6}, ['xoe', 'xoe'], ['seat', 0.1, 4, 0.3], 2.0); }
  hopOneFoot() { return this._act300({ L: [76, -30], R: [76, -30] }, {cuoi:1,mieng:0.45}, ['xoe', 'xoe'], ['lift42d', 20, 4, 0.24], 2.0); }
  skipSteps() { return this._act300({ L: [62, -60], R: [62, -60] }, {cuoi:1}, ['xoe', 'xoe'], ['lift42d', 14, 4, 0.26], 2.0); }
  heelTap() { return this._act300({ L: [48, -100], R: [48, -100] }, {cuoi:0.8,dauY:5,nhinY:0.8}, ['mo', 'mo'], ['than', -5, 4, 0.3], 2.0); }
  toeTap() { return this._act300({ L: [52, -100], R: [20, -60] }, {cuoi:0.75,dauY:6,nhinY:0.9}, ['mo', 'mo'], ['seat', 0.08, 4, 0.26], 2.0); }
  kneeLiftSlow() { return this._act300({ L: [44, -90], R: [44, -90] }, {cuoi:0.8}, ['xoe', 'xoe'], ['seat', 0.12, 3, 0.4], 2.0); }
  balanceWalk() { return this._act300({ L: [92, -10], R: [92, -10] }, {cuoi:0.6,dauY:6,nhinY:0.9,mayL:0.7,mayR:0.7}, ['xoe', 'xoe'], ['than', -6, 4, 0.38], 2.0); }
  stompSteps() { return this._act300({ L: [36, -110], R: [36, -110] }, {cuoi:0.5,mayL:0.35,mayR:0.35}, ['nam', 'nam'], ['seat', 0.16, 4, 0.24], 2.0); }
  shuffleSteps() { return this._act300({ L: [56, -85], R: [56, -85] }, {cuoi:0.9}, ['xoe', 'xoe'], ['than', -7, 5, 0.22], 2.0); }
  twistDance() { return this._act300({ L: [48, -118], R: [48, -118] }, {cuoi:1,dau:6}, ['nam', 'nam'], ['than', -12, 5, 0.24], 2.0); }
  armWaveDance() { return this._act300({ L: [132, 30], R: [40, -90] }, {cuoi:1}, ['xoe', 'xoe'], ['ovBatL', 18, 4, 0.26], 2.0); }
  robotDance() { return this._act300({ L: [72, -90], R: [72, -90] }, {cuoi:0.4,mayL:0.5,mayR:0.5}, ['xoe', 'xoe'], ['ovCangR', -60, 4, 0.2], 2.0); }
  bounceGroove() { return this._act300({ L: [40, -105], R: [40, -105] }, {cuoi:1,mieng:0.4}, ['nam', 'nam'], ['seat', 0.18, 5, 0.22], 2.0); }
  stepTouchDance() { return this._act300({ L: [84, -20], R: [84, -20] }, {cuoi:0.95}, ['xoe', 'xoe'], ['than', -9, 4, 0.3], 2.0); }
  handRollDance() { return this._act300({ L: [34, -130], R: [34, -130] }, {cuoi:0.95}, ['xoe', 'xoe'], ['ovCangR', -30, 6, 0.18], 2.0); }
  chestPop() { return this._act300({ L: [50, -100], R: [50, -100] }, {cuoi:0.9,tho:1,dauY:-3}, ['nam', 'nam'], ['than', 5, 4, 0.24], 2.0); }
  bodyRoll() { return this._act300({ L: [66, -70], R: [66, -70] }, {cuoi:0.9,dau:7}, ['xoe', 'xoe'], ['dauY', 7, 3, 0.36], 2.0); }
  fingerSnapDance() { return this._act300({ L: [30, -95], R: [66, 95] }, {cuoi:1,matY:0.3}, ['mo', 'nam'], ['seat', 0.1, 4, 0.26], 2.0); }
  discoPoint() { return this._act300({ L: [34, -140], R: [138, 24] }, {cuoi:1,mieng:0.45,dau:8}, ['mot', 'mot'], ['than', -8, 4, 0.28], 2.0); }
  countOnFingers() { return this._act300({ L: [30, -120], R: [40, -140] }, {cuoi:0.7,mieng:0.45,dauY:5,nhinY:0.7}, ['xoe', 'mot'], ['dauY', 4, 4, 0.3], 2.0); }
  showSizeBig() { return this._act300({ L: [96, -14], R: [96, -14] }, {cuoi:0.9,mieng:0.55,mayL:0.9,mayR:0.9}, ['xoe', 'xoe'], ['ovBatR', 10, 2, 0.4], 2.0); }
  showSizeSmall() { return this._act300({ L: [28, -125], R: [28, -125] }, {cuoi:0.7,mieng:0.35,dau:6}, ['hai', 'hai'], ['dauY', 4, 2, 0.35], 2.0); }
  calmDownHands() { return this._act300({ L: [52, -70], R: [52, -70] }, {cuoi:0.6,matY:0.4}, ['xoe', 'xoe'], ['ovBatR', -14, 3, 0.4], 2.0); }
  listenEar() { return this._act300({ L: [18, -45], R: [58, 128] }, {cuoi:0.5,dau:12,mayL:0.75,mayR:0.75}, ['mo', 'xoe'], ['dau', 4, 2, 0.4], 2.0); }
  thinkChin() { return this._act300({ L: [44, -100], R: [26, -160] }, {cuoi:0.35,dauY:7,nhinY:0.8,mayL:0.6,mayR:0.6}, ['mo', 'nam'], ['dau', -5, 2, 0.45], 2.0); }
  explainSide() { return this._act300({ L: [24, -80], R: [78, -25] }, {cuoi:0.75,mieng:0.5,nhinX:2}, ['mo', 'xoe'], ['ovCangR', -20, 3, 0.3], 2.0); }
  inviteSit() { return this._act300({ L: [20, -50], R: [56, -55] }, {cuoi:0.85,dauY:4}, ['mo', 'xoe'], ['ovBatR', -12, 3, 0.35], 2.0); }
  lookTherePoint() { return this._act300({ L: [18, -40], R: [84, -6] }, {cuoi:0.85,mieng:0.5,mayL:0.9,mayR:0.9,nhinX:2.5}, ['mo', 'mot'], ['dau', -6, 2, 0.3], 2.0); }
  phoneCallGesture() { return this._act300({ L: [20, -55], R: [40, 140] }, {cuoi:0.8,mieng:0.45,dau:8}, ['mo', 'nam'], ['dauY', 4, 3, 0.32], 2.0); }
  laughBend() { return this._act300({ L: [36, -115], R: [36, -115] }, {cuoi:1,mieng:0.85,matY:0.7,dauY:10}, ['xoe', 'xoe'], ['seat', 0.22, 5, 0.2], 2.0); }
  cryWipe() { return this._act300({ L: [30, -155], R: [30, -155] }, {cuoi:-0.2,mieng:0.35,matY:0.8,dauY:9}, ['xoe', 'xoe'], ['ovCangR', 18, 4, 0.26], 2.0); }
  angryStomp() { return this._act300({ L: [34, -105], R: [34, -105] }, {cuoi:-0.15,mayL:0.15,mayR:0.15,dauY:5}, ['nam', 'nam'], ['seat', 0.2, 4, 0.22], 2.0); }
  scaredShake() { return this._act300({ L: [30, -150], R: [30, -150] }, {cuoi:-0.1,mieng:0.6,mayL:1,mayR:1,seat:0.18}, ['xoe', 'xoe'], ['than', -4, 6, 0.14], 2.0); }
  sleepyYawn() { return this._act300({ L: [24, -70], R: [36, -165] }, {cuoi:0.3,mieng:0.9,matY:0.85,dauY:6}, ['mo', 'xoe'], ['dau', 7, 2, 0.5], 2.0); }
  surprisedJump() { return this._act300({ L: [110, 20], R: [110, 20] }, {cuoi:0.7,mieng:0.8,mayL:1,mayR:1}, ['xoe', 'xoe'], ['lift42d', 26, 2, 0.3], 2.0); }
  loveSway() { return this._act300({ L: [34, -145], R: [34, -145] }, {cuoi:1,matY:0.4,doMa:0.6,dau:6}, ['xoe', 'xoe'], ['than', -8, 3, 0.4], 2.0); }
  embarrassedCover() { return this._act300({ L: [32, -170], R: [32, -170] }, {cuoi:0.4,matY:0.8,dauY:12,doMa:0.8}, ['xoe', 'xoe'], ['than', -5, 3, 0.35], 2.0); }
  relievedSigh() { return this._act300({ L: [26, -75], R: [26, -75] }, {cuoi:0.65,mieng:0.5,matY:0.55,dauY:-4,tho:1}, ['xoe', 'xoe'], ['dauY', 6, 2, 0.5], 2.0); }
  excitedBounce() { return this._act300({ L: [96, 15], R: [96, 15] }, {cuoi:1,mieng:0.6}, ['xoe', 'xoe'], ['lift42d', 16, 5, 0.22], 2.0); }
  drinkWater() { return this._act300({ L: [22, -70], R: [30, -165] }, {cuoi:0.6,dauY:-7,matY:0.45}, ['mo', 'nam'], ['dauY', -4, 2, 0.45], 2.0); }
  combHair() { return this._act300({ L: [20, -55], R: [118, 118] }, {cuoi:0.65,matY:0.4,dau:6}, ['mo', 'nam'], ['ovCangR', 26, 5, 0.24], 2.0); }
  tieShoelace() { return this._act300({ L: [14, -20], R: [14, -20] }, {cuoi:0.5,dauY:22,seat:0.45,squat42e:0.4,nhinY:1}, ['nam', 'nam'], ['dauY', 5, 4, 0.28], 2.0); }
  carryBox() { return this._act300({ L: [30, -105], R: [30, -105] }, {cuoi:0.55,dauY:6,seat:0.1}, ['xoe', 'xoe'], ['than', -4, 3, 0.38], 2.0); }
  sweepFloor() { return this._act300({ L: [38, -75], R: [38, -75] }, {cuoi:0.5,dauY:13,nhinY:1}, ['nam', 'nam'], ['than', -11, 4, 0.34], 2.0); }
  wipeTable() { return this._act300({ L: [34, -80], R: [44, -70] }, {cuoi:0.6,dauY:10,nhinY:0.9}, ['mo', 'xoe'], ['ovBatR', 20, 4, 0.28], 2.0); }
  openDoor() { return this._act300({ L: [18, -45], R: [58, -55] }, {cuoi:0.7,nhinX:2}, ['mo', 'nam'], ['ovBatR', 24, 2, 0.45], 2.0); }
  closeDoor() { return this._act300({ L: [18, -45], R: [64, -35] }, {cuoi:0.6,nhinX:2}, ['mo', 'xoe'], ['ovBatR', -18, 2, 0.4], 2.0); }
  hangPicture() { return this._act300({ L: [104, 42], R: [104, 42] }, {cuoi:0.7,dauY:-6,nhinY:-0.9,mayL:0.75,mayR:0.75}, ['xoe', 'xoe'], ['ovBatR', 8, 3, 0.32], 2.0); }
  plantWater() { return this._act300({ L: [24, -80], R: [52, -60] }, {cuoi:0.75,dauY:9,nhinY:0.9}, ['mo', 'nam'], ['ovCangR', -18, 3, 0.36], 2.0); }
  cricketBatSwing() { return this._act300({ L: [64, -95], R: [64, -95] }, {cuoi:0.8,dauY:5,nhinY:0.7}, ['nam', 'nam'], ['than', -16, 2, 0.3], 2.0); }
  basketballShoot() { return this._act300({ L: [96, 72], R: [118, 55] }, {cuoi:0.85,dauY:-6,nhinY:-0.9}, ['xoe', 'xoe'], ['lift42d', 18, 2, 0.34], 2.0); }
  tennisSwing() { return this._act300({ L: [30, -80], R: [88, -30] }, {cuoi:0.7,dauY:4}, ['mo', 'nam'], ['than', -14, 2, 0.3], 2.0); }
  swimmingStroke() { return this._act300({ L: [128, 25], R: [40, -90] }, {cuoi:0.75,dauY:3}, ['xoe', 'xoe'], ['ovBatR', 70, 4, 0.3], 2.0); }
  cyclingPedal() { return this._act300({ L: [44, -95], R: [44, -95] }, {cuoi:0.85,seat:0.3}, ['nam', 'nam'], ['seat', 0.14, 5, 0.24], 2.0); }
  pushUp() { return this._act300({ L: [30, -60], R: [30, -60] }, {cuoi:0.5,dauY:12,seat:0.5,squat42e:0.45}, ['xoe', 'xoe'], ['seat', 0.18, 4, 0.34], 2.0); }
  jumpingJack() { return this._act300({ L: [120, 18], R: [120, 18] }, {cuoi:0.95,mieng:0.45}, ['xoe', 'xoe'], ['lift42d', 22, 4, 0.26], 2.0); }
  stretchCalf() { return this._act300({ L: [54, -95], R: [54, -95] }, {cuoi:0.65,dauY:7,nhinY:0.8}, ['xoe', 'xoe'], ['seat', 0.2, 3, 0.42], 2.0); }
  goalkeeperDive() { return this._act300({ L: [96, -15], R: [96, -15] }, {cuoi:0.6,mayL:0.8,mayR:0.8,than:8}, ['xoe', 'xoe'], ['than', -14, 2, 0.32], 2.0); }
  medalPose() { return this._act300({ L: [122, 28], R: [52, -100] }, {cuoi:1,mieng:0.55,dauY:-5,tho:1}, ['nam', 'nam'], ['seat', 0.08, 3, 0.3], 2.0); }
  typeKeyboard() { return this._act300({ L: [32, -105], R: [32, -105] }, {cuoi:0.55,dauY:10,nhinY:0.9}, ['xoe', 'xoe'], ['ovCangR', -14, 6, 0.16], 2.0); }
  writeNotebook() { return this._act300({ L: [28, -110], R: [36, -105] }, {cuoi:0.5,dauY:12,nhinY:1}, ['xoe', 'nam'], ['ovCangR', 12, 5, 0.22], 2.0); }
  drawSketch() { return this._act300({ L: [26, -105], R: [42, -85] }, {cuoi:0.65,dauY:9,nhinY:0.9,dau:6}, ['xoe', 'nam'], ['ovBatR', 16, 4, 0.3], 2.0); }
  hammerNail() { return this._act300({ L: [24, -85], R: [72, 85] }, {cuoi:0.55,dauY:7,nhinY:0.8}, ['xoe', 'nam'], ['ovCangR', -55, 4, 0.24], 2.0); }
  screwdriverTurn() { return this._act300({ L: [30, -100], R: [44, -95] }, {cuoi:0.5,dauY:9,nhinY:0.9}, ['xoe', 'nam'], ['ovCangR', 24, 5, 0.2], 2.0); }
  paintBrush() { return this._act300({ L: [22, -70], R: [78, 30] }, {cuoi:0.7,dauY:-2,nhinY:-0.5}, ['mo', 'nam'], ['ovBatR', 22, 4, 0.32], 2.0); }
  measureTape() { return this._act300({ L: [72, -30], R: [72, -30] }, {cuoi:0.6,dauY:8,nhinY:0.8}, ['nam', 'nam'], ['ovBatR', 10, 2, 0.42], 2.0); }
  carryBooks() { return this._act300({ L: [30, -118], R: [30, -118] }, {cuoi:0.65,dauY:5,seat:0.08}, ['xoe', 'xoe'], ['than', -4, 3, 0.38], 2.0); }
  raiseHandAnswer() { return this._act300({ L: [18, -40], R: [148, 8] }, {cuoi:0.9,mieng:0.45,mayL:0.9,mayR:0.9,nhinY:-0.7}, ['mo', 'xoe'], ['ovBatR', 7, 4, 0.22], 2.0); }
  calculatorTap() { return this._act300({ L: [28, -115], R: [38, -110] }, {cuoi:0.5,dauY:11,nhinY:1}, ['xoe', 'mot'], ['ovCangR', -12, 6, 0.17], 2.0); }
  namasteBow() { return this._act300({ L: [30, -140], R: [30, -140] }, {cuoi:0.75,matY:0.45,dauY:10}, ['xoe', 'xoe'], ['dauY', 7, 2, 0.45], 2.0); }
  handshakeForward() { return this._act300({ L: [20, -55], R: [62, -45] }, {cuoi:0.9,dau:5}, ['mo', 'xoe'], ['ovCangR', -16, 4, 0.24], 2.0); }
  hugArms() { return this._act300({ L: [58, -125], R: [58, -125] }, {cuoi:0.95,matY:0.4,dau:6}, ['xoe', 'xoe'], ['than', -5, 3, 0.36], 2.0); }
  highFiveForward() { return this._act300({ L: [20, -50], R: [126, 22] }, {cuoi:1,mieng:0.5}, ['mo', 'xoe'], ['ovBatR', 9, 2, 0.3], 2.0); }
  waveBothHands() { return this._act300({ L: [128, 25], R: [128, 25] }, {cuoi:1,mieng:0.45}, ['xoe', 'xoe'], ['ovCangR', -24, 5, 0.22], 2.0); }
  applauseSlow() { return this._act300({ L: [28, -130], R: [28, -130] }, {cuoi:0.9}, ['xoe', 'xoe'], ['ovCangR', -20, 4, 0.34], 2.0); }
  cheerLeader() { return this._act300({ L: [138, 20], R: [138, 20] }, {cuoi:1,mieng:0.6}, ['nam', 'nam'], ['lift42d', 14, 4, 0.26], 2.0); }
  giveGift() { return this._act300({ L: [34, -95], R: [34, -95] }, {cuoi:0.95,dau:5}, ['xoe', 'xoe'], ['ovBatR', 12, 2, 0.42], 2.0); }
  receiveGift() { return this._act300({ L: [36, -90], R: [36, -90] }, {cuoi:1,mieng:0.55,mayL:0.95,mayR:0.95}, ['xoe', 'xoe'], ['seat', 0.09, 3, 0.3], 2.0); }
  patFriendShoulder() { return this._act300({ L: [20, -55], R: [70, -70] }, {cuoi:0.85,dau:6}, ['mo', 'xoe'], ['ovCangR', -18, 4, 0.28], 2.0); }
  capePose() { return this._act300({ L: [88, -18], R: [52, -100] }, {cuoi:0.9,dauY:-5,tho:1,nhinY:-0.7}, ['xoe', 'nam'], ['than', 4, 2, 0.45], 2.0); }
  magicTrickReveal() { return this._act300({ L: [42, -90], R: [96, 45] }, {cuoi:1,mieng:0.55,mayL:0.95,mayR:0.95}, ['xoe', 'xoe'], ['ovCangR', -34, 3, 0.26], 2.0); }
  levitateSit() { return this._act300({ L: [56, -115], R: [56, -115] }, {cuoi:0.7,matY:0.6,seat:0.42,squat42e:0.35}, ['xoe', 'xoe'], ['lift42d', 12, 3, 0.45], 2.0); }
  powerCharge() { return this._act300({ L: [40, -130], R: [40, -130] }, {cuoi:0.55,mayL:0.4,mayR:0.4,seat:0.22}, ['nam', 'nam'], ['than', -5, 5, 0.18], 2.0); }
  shieldBlock() { return this._act300({ L: [46, -135], R: [46, -135] }, {cuoi:0.45,mayL:0.35,mayR:0.35,seat:0.16}, ['xoe', 'xoe'], ['than', 4, 2, 0.36], 2.0); }
  swordSwing() { return this._act300({ L: [28, -80], R: [112, 65] }, {cuoi:0.7,dauY:3}, ['mo', 'nam'], ['than', -15, 2, 0.3], 2.0); }
  bowArrow() { return this._act300({ L: [78, -18], R: [44, -135] }, {cuoi:0.55,mayL:0.5,mayR:0.5,nhinX:2.5}, ['nam', 'nam'], ['ovCangR', 16, 2, 0.42], 2.0); }
  ninjaPose() { return this._act300({ L: [64, -120], R: [88, 35] }, {cuoi:0.4,mayL:0.35,mayR:0.35,seat:0.3,dauY:5}, ['xoe', 'xoe'], ['than', -6, 2, 0.4], 2.0); }
  robotWalk() { return this._act300({ L: [72, -88], R: [72, -88] }, {cuoi:0.4}, ['xoe', 'xoe'], ['than', -6, 5, 0.26], 2.0); }
  astronautFloat() { return this._act300({ L: [82, -35], R: [82, -35] }, {cuoi:0.85,matY:0.35,dau:7}, ['xoe', 'xoe'], ['lift42d', 15, 3, 0.5], 2.0); }
}, { lists: { DONG_TAC: ['saluteProud', 'beckonCome', 'disapproveThumb', 'perfectOk', 'peaceSign', 'fingerCountThree', 'palmStop', 'shrugBoth', 'headShakeNo', 'headNodYes', 'sideStep', 'backwardSteps', 'hopOneFoot', 'skipSteps', 'heelTap', 'toeTap', 'kneeLiftSlow', 'balanceWalk', 'stompSteps', 'shuffleSteps', 'twistDance', 'armWaveDance', 'robotDance', 'bounceGroove', 'stepTouchDance', 'handRollDance', 'chestPop', 'bodyRoll', 'fingerSnapDance', 'discoPoint', 'countOnFingers', 'showSizeBig', 'showSizeSmall', 'calmDownHands', 'listenEar', 'thinkChin', 'explainSide', 'inviteSit', 'lookTherePoint', 'phoneCallGesture', 'laughBend', 'cryWipe', 'angryStomp', 'scaredShake', 'sleepyYawn', 'surprisedJump', 'loveSway', 'embarrassedCover', 'relievedSigh', 'excitedBounce', 'drinkWater', 'combHair', 'tieShoelace', 'carryBox', 'sweepFloor', 'wipeTable', 'openDoor', 'closeDoor', 'hangPicture', 'plantWater', 'cricketBatSwing', 'basketballShoot', 'tennisSwing', 'swimmingStroke', 'cyclingPedal', 'pushUp', 'jumpingJack', 'stretchCalf', 'goalkeeperDive', 'medalPose', 'typeKeyboard', 'writeNotebook', 'drawSketch', 'hammerNail', 'screwdriverTurn', 'paintBrush', 'measureTape', 'carryBooks', 'raiseHandAnswer', 'calculatorTap', 'namasteBow', 'handshakeForward', 'hugArms', 'highFiveForward', 'waveBothHands', 'applauseSlow', 'cheerLeader', 'giveGift', 'receiveGift', 'patFriendShoulder', 'capePose', 'magicTrickReveal', 'levitateSit', 'powerCharge', 'shieldBlock', 'swordSwing', 'bowArrow', 'ninjaPose', 'robotWalk', 'astronautFloat'] } });
