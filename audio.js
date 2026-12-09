window.CozyAudioEngine = (() => {
  'use strict';

  // Note frequency helper (MIDI note number -> Hz)
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.started = false;
      this.currentScene = 'home'; // 'home' | 'floor' | 'stock' | 'upgrades'
      this.seasonOverride = null; // null (auto) | 'default' | 'halloween' | 'christmas'
      this.step = 0;
      this.nextNoteTime = 0;
      this.timer = null;

      this.masterGain = null;
      this.musicBus = null;
      this.sfxBus = null;
      this.delaySend = null;
      this.noiseBuffer = null;
    }

    init() {
      if (this.started) {
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();

      // Master safety compressor + volume
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.22;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.34 : 0;

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Warm low-pass filter for the music bus (removes digital harshness)
      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 3400;
      warmthFilter.Q.value = 0.6;

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.4;
      this.musicBus.connect(warmthFilter);
      warmthFilter.connect(compressor);

      // Crisp dedicated SFX bus
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 1.1;
      this.sfxBus.connect(compressor);

      // Cozy stereo-ish ping-pong echo send
      this.setupDelayBus(compressor);

      // Pre-build soft white-noise buffer for brushed shaker & sleigh bells
      this.noiseBuffer = this.createNoiseBuffer();

      this.started = true;
      this.nextNoteTime = this.ctx.currentTime + 0.06;
      this.startSequencer();
    }

    setupDelayBus(destination) {
      const delayL = this.ctx.createDelay(1.0);
      const delayR = this.ctx.createDelay(1.0);
      delayL.delayTime.value = 0.34;
      delayR.delayTime.value = 0.51;

      const fbL = this.ctx.createGain();
      const fbR = this.ctx.createGain();
      fbL.gain.value = 0.26;
      fbR.gain.value = 0.24;

      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.value = 1800;

      this.delaySend = this.ctx.createGain();
      this.delaySend.gain.value = 0.1;

      this.delaySend.connect(echoFilter);
      echoFilter.connect(delayL);
      delayL.connect(fbL);
      fbL.connect(delayR);
      delayR.connect(fbR);
      fbR.connect(delayL);

      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.45;
      delayL.connect(wetGain);
      delayR.connect(wetGain);
      wetGain.connect(destination);
    }

    createNoiseBuffer() {
      const length = this.ctx.sampleRate * 1.0;
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    // Matches seasonal calendar logic used for seasonal packs
    getSeason() {
      if (this.seasonOverride) return this.seasonOverride;
      const now = new Date();
      const month = now.getMonth() + 1; // 1..12
      const day = now.getDate();

      // Halloween window: Oct 1 - Nov 31
      if ((month === 10 && day >= 1) || (month === 10 && day <= 31)) { 
        return 'halloween';
      }
      // Winter Holidays / Christmas window: Dec 1 - 31
      if ((month === 12 && day >= 1) || (month === 12 && day <= 31)) {
        return 'christmas';
      }
      return 'default';
    }

    setSeason(season) {
      this.seasonOverride = season || null;
    }

    toggle() {
      if (!this.started) this.init();
      this.enabled = !this.enabled;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(
          this.enabled ? 0.34 : 0,
          this.ctx.currentTime,
          0.08
        );
      }
      return this.enabled;
    }

    setMusicBalance(musicVol = 0.4, sfxVol = 1.1) {
      if (!this.ctx) return;
      this.musicBus?.gain.setTargetAtTime(musicVol, this.ctx.currentTime, 0.05);
      this.delaySend?.gain.setTargetAtTime(musicVol * 0.25, this.ctx.currentTime, 0.05);
      this.sfxBus?.gain.setTargetAtTime(sfxVol, this.ctx.currentTime, 0.05);
    }

    setScene(scene) {
      if (this.currentScene !== scene) {
        this.currentScene = scene;
        this.step = 0;
      }
    }

    /* ========================================================================
       COZY INSTRUMENT VOICES
       ======================================================================== */

    // 1. Music Box / Celesta: crystalline sine + gentle bell overtone
    playCelesta(time, midi, dur = 0.75, vol = 0.14) {
      if (!midi) return;
      const freq = mtof(midi);

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      const gain2 = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, time);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, time);

      gain1.gain.setValueAtTime(0.0001, time);
      gain1.gain.linearRampToValueAtTime(vol, time + 0.012);
      gain1.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      gain2.gain.setValueAtTime(0.0001, time);
      gain2.gain.linearRampToValueAtTime(vol * 0.24, time + 0.006);
      gain2.gain.exponentialRampToValueAtTime(0.0001, time + dur * 0.38);

      osc1.connect(gain1);
      osc2.connect(gain2);
      gain1.connect(this.musicBus);
      gain2.connect(this.musicBus);
      gain1.connect(this.delaySend);

      osc1.start(time);
      osc2.start(time);
      osc1.stop(time + dur + 0.03);
      osc2.stop(time + dur * 0.4 + 0.03);
    }

    // 2. Wooden Marimba / Kalimba: warm body + soft mallet pitch thump
    playMarimba(time, midi, dur = 0.42, vol = 0.16) {
      if (!midi) return;
      const freq = mtof(midi);

      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.03, time);
      osc.frequency.exponentialRampToValueAtTime(freq, time + 0.024);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 4, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, time);
      filter.frequency.exponentialRampToValueAtTime(750, time + dur);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      overGain.gain.setValueAtTime(0.0001, time);
      overGain.gain.linearRampToValueAtTime(vol * 0.14, time + 0.003);
      overGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

      osc.connect(filter);
      overtone.connect(overGain);
      overGain.connect(filter);
      filter.connect(gain);

      gain.connect(this.musicBus);
      gain.connect(this.delaySend);

      osc.start(time);
      overtone.start(time);
      osc.stop(time + dur + 0.03);
      overtone.stop(time + 0.06);
    }

    // 3. Warm Felt Piano / Rhodes Pad Chord with gentle strum & chorus detune
    playFeltChord(time, midis, dur = 2.0, vol = 0.065, strum = 0.035) {
      midis.forEach((midi, idx) => {
        const t = time + idx * strum;
        const freq = mtof(midi);

        const oscA = this.ctx.createOscillator();
        const oscB = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        oscA.type = 'triangle';
        oscB.type = 'sine';
        oscA.frequency.setValueAtTime(freq * 0.9985, t);
        oscB.frequency.setValueAtTime(freq * 1.0015, t);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1450, t);
        filter.frequency.exponentialRampToValueAtTime(520, t + dur);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(vol, t + 0.09);
        gain.gain.setTargetAtTime(vol * 0.62, t + 0.25, 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        oscA.connect(filter);
        oscB.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicBus);

        oscA.start(t);
        oscB.start(t);
        oscA.stop(t + dur + 0.05);
        oscB.stop(t + dur + 0.05);
      });
    }

    // 4. Cozy Upright / Pizzicato Bass
    playBass(time, midi, dur = 0.55, vol = 0.16) {
      if (!midi) return;
      const freq = mtof(midi);

      const sub = this.ctx.createOscillator();
      const body = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      sub.type = 'sine';
      body.type = 'triangle';
      sub.frequency.setValueAtTime(freq, time);
      body.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(540, time);
      filter.frequency.exponentialRampToValueAtTime(210, time + dur);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      sub.connect(gain);
      body.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);

      sub.start(time);
      body.start(time);
      sub.stop(time + dur + 0.03);
      body.stop(time + dur + 0.03);
    }

    // 5. Soft Brushed Shaker / Boutique Wood-Tick Percussion
    playBrush(time, accent = false, vol = 0.032) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(accent ? 4200 : 3200, time);
      filter.Q.value = 2.4;

      const gain = this.ctx.createGain();
      const peak = accent ? vol * 1.45 : vol;
      const len = accent ? 0.065 : 0.045;

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + len);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicBus);

      src.start(time);
      src.stop(time + len + 0.01);
    }

    // 6. Delicate Sleigh-Bell / Winter Chime Shimmer (Christmas seasonal accent)
    playSleighBell(time, vol = 0.022) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(5200, time);

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(6800, time);
      bp.Q.value = 4.5;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);

      src.connect(hp);
      hp.connect(bp);
      bp.connect(gain);
      gain.connect(this.musicBus);
      gain.connect(this.delaySend);

      src.start(time);
      src.stop(time + 0.18);
    }

    /* ========================================================================
       LOOKAHEAD SEQUENCER & 128-STEP (16-BAR) SCENE ARRANGEMENTS
       ======================================================================== */

    getStepDuration() {
      switch (this.currentScene) {
        case 'floor':    return 0.235; // Cheerful 128 BPM eighth-note bounce
        case 'upgrades': return 0.245; // Bright workshop groove
        case 'stock':    return 0.290; // Unhurried catalog browsing
        case 'home':
        default:         return 0.275; // Gentle music-box lilt
      }
    }

    startSequencer() {
      const lookaheadMs = 50;
      const scheduleAheadSec = 0.14;

      const scheduler = () => {
        if (this.ctx && this.ctx.state === 'running') {
          if (this.nextNoteTime < this.ctx.currentTime) {
            this.nextNoteTime = this.ctx.currentTime + 0.02;
          }
          while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadSec) {
            if (this.enabled) {
              const baseDur = this.getStepDuration();
              const swingOffset = (this.step % 2 === 1) ? baseDur * 0.08 : 0;
              this.scheduleStep(this.step, this.nextNoteTime + swingOffset);
            }
            this.nextNoteTime += this.getStepDuration();
            this.step = (this.step + 1) % 128; // 16-bar cycle (A - A' - B - C)
          }
        }
        this.timer = setTimeout(scheduler, lookaheadMs);
      };

      scheduler();
    }

    scheduleStep(s, t) {
      const bar = Math.floor(s / 8); // 0..15
      const beatInBar = s % 8;       // 0..7
      const season = this.getSeason();

      if (this.currentScene === 'home') {
        this.scheduleHomeStep(s, bar, beatInBar, t, season);
      } else if (this.currentScene === 'floor') {
        this.scheduleFloorStep(s, bar, beatInBar, t, season);
      } else if (this.currentScene === 'stock') {
        this.scheduleStockStep(s, bar, beatInBar, t, season);
      } else if (this.currentScene === 'upgrades') {
        this.scheduleUpgradesStep(s, bar, beatInBar, t, season);
      }
    }

    /* ------------------------------------------------------------------------
       1. HOME: Music-Box Lullaby (16 Bars: A - A' - Bridge - Resolution)
       ------------------------------------------------------------------------ */
    scheduleHomeStep(s, bar, beatInBar, t, season) {
      let chords, basses, melody;

      if (season === 'halloween') {
        // Spooky-cute C Harmonic Minor / Abmaj7 / G7b9 music box
        chords = [
          [60, 63, 67, 71, 74], // Cm(maj9)
          [56, 60, 63, 67, 70], // Abmaj9
          [53, 56, 60, 63, 67], // Fm9
          [55, 59, 62, 65, 68], // G7(b9)
          [60, 63, 67, 71, 74], // Cm(maj9)
          [56, 60, 63, 67, 70], // Abmaj9
          [50, 53, 56, 60, 63], // Dm7b5
          [55, 59, 62, 65, 68], // G7(b9)
          // Bridge (Bars 8-11: Mysterious celesta waltz feel)
          [56, 60, 63, 67, 72], // Abmaj7
          [58, 62, 65, 68, 72], // Bb9
          [51, 55, 58, 62, 67], // Ebmaj9
          [55, 59, 62, 65, 68], // G7(b9)
          // Return & Cadence (Bars 12-15)
          [60, 63, 67, 71, 74], // Cm(maj9)
          [53, 56, 60, 63, 67], // Fm9
          [50, 53, 56, 60, 63], // Dm7b5
          [55, 59, 62, 67, 72]  // G7 -> Cm Picardy hint
        ];
        basses = [48, 44, 41, 43, 48, 44, 38, 43, 44, 46, 39, 43, 48, 41, 38, 43];
        melody = [
          // A (Bars 0-3) - Minor spin on main motif
          75, 0,  79, 83, 0,  79, 74, 0,
          72, 0,  75, 79, 0,  74, 71, 0,
          68, 0,  72, 75, 0,  74, 72, 0,
          74, 73, 71, 72, 0,  0,  0,  0,
          // A' (Bars 4-7) - Higher playful octave echo
          79, 0,  83, 84, 0,  83, 79, 0,
          75, 0,  79, 80, 0,  79, 75, 0,
          74, 0,  75, 79, 0,  75, 74, 0,
          71, 72, 74, 72, 0,  0,  0,  0,
          // B (Bars 8-11) - Tip-toeing bridge
          79, 80, 79, 75, 0,  72, 75, 0,
          77, 79, 77, 74, 0,  70, 74, 0,
          75, 77, 75, 72, 0,  67, 70, 0,
          71, 74, 77, 80, 79, 77, 74, 0,
          // C (Bars 12-15) - Haunted music box wind-down
          84, 0,  83, 79, 0,  75, 74, 0,
          72, 0,  75, 77, 0,  75, 72, 0,
          74, 0,  71, 72, 0,  74, 75, 0,
          71, 0,  74, 72, 0,  0,  0,  0
        ];
      } else {
        // Default & Christmas: Warm C Major / A Minor / Fmaj9 with B-section modulation
        chords = [
          [60, 64, 67, 71, 74], // Cmaj9
          [57, 60, 64, 67, 71], // Am9
          [53, 57, 60, 64, 67], // Fmaj9
          [55, 59, 62, 64, 69], // G6/9
          [60, 64, 67, 71, 74], // Cmaj9
          [57, 60, 64, 67, 71], // Am9
          [53, 57, 60, 64, 67], // Fmaj9
          [55, 59, 62, 67, 72], // Gsus -> C
          // Bridge (Bars 8-11: Gentle lift to Em7 -> Am9 -> Dm9 -> G13)
          [52, 55, 59, 62, 67], // Em9
          [57, 60, 64, 67, 71], // Am9
          [50, 53, 57, 60, 64], // Dm9
          [55, 59, 62, 65, 69], // G13
          // Return & Gentle Cadence (Bars 12-15)
          [60, 64, 67, 71, 74], // Cmaj9
          [53, 57, 60, 64, 69], // Fmaj13
          [50, 53, 57, 60, 64], // Dm9
          [55, 60, 62, 67, 72]  // Gsus4 -> C resolve
        ];
        basses = [48, 45, 41, 43, 48, 45, 41, 43, 40, 45, 38, 43, 48, 41, 38, 43];
        melody = [
          // A (Bars 0-3) - Recognizable core motif
          76, 0,  79, 83, 0,  79, 74, 0,
          72, 0,  76, 79, 0,  74, 71, 0,
          69, 0,  72, 76, 0,  74, 72, 0,
          74, 0,  71, 72, 0,  0,  0,  0,
          // A' (Bars 4-7) - Gentle upper lift
          79, 0,  83, 84, 0,  83, 79, 0,
          76, 0,  79, 81, 0,  79, 76, 0,
          74, 0,  76, 79, 0,  76, 74, 0,
          71, 0,  74, 72, 0,  0,  0,  0,
          // B (Bars 8-11) - Thoughtful bridge counter-phrase
          79, 0,  76, 74, 0,  71, 74, 0,
          76, 0,  72, 71, 0,  69, 72, 0,
          74, 0,  76, 77, 0,  76, 74, 0,
          72, 0,  71, 74, 0,  76, 79, 0,
          // C (Bars 12-15) - Warm music-box reprise & winter chime cadence
          83, 0,  84, 79, 0,  76, 74, 0,
          72, 0,  76, 79, 0,  81, 79, 0,
          77, 0,  76, 74, 0,  72, 74, 0,
          71, 0,  74, 72, 0,  0,  0,  0
        ];
      }

      if (beatInBar === 0) {
        this.playFeltChord(t, chords[bar], 2.15, 0.055, 0.045);
        this.playBass(t, basses[bar], 1.4, 0.12);
      }
      if (beatInBar === 4) {
        const fifth = season === 'halloween' && (bar === 6 || bar === 14) ? 6 : 7;
        this.playBass(t, basses[bar] + fifth, 0.85, 0.085);
      }
      if (melody[s]) {
        this.playCelesta(t, melody[s], 0.85, 0.13);
        // Subtle octave harmony sparkle on Bridge & Christmas
        if ((bar >= 8 && bar <= 11 && beatInBar === 0) || (season === 'christmas' && beatInBar === 3)) {
          this.playCelesta(t + 0.03, melody[s] + 12, 0.65, 0.055);
        }
      }
      if (season === 'christmas' && (beatInBar === 2 || beatInBar === 6)) {
        this.playSleighBell(t, 0.016);
      }
    }

    /* ------------------------------------------------------------------------
       2. FLOOR: Boutique Groove (16 Bars: A - A' - B Bridge - C Tag)
       ------------------------------------------------------------------------ */
    scheduleFloorStep(s, bar, beatInBar, t, season) {
      let chords, bassRoots, melody;

      if (season === 'halloween') {
        // Playful F Minor / Dbmaj7 / C7b9 sneaking groove
        chords = [
          [65, 68, 72, 76, 79], // Fm(maj9)
          [62, 65, 68, 72, 75], // Dm7b5
          [61, 65, 68, 72, 75], // Dbmaj9
          [60, 64, 67, 70, 73], // C7(b9)
          [65, 68, 72, 76, 79], // Fm(maj9)
          [64, 67, 70, 73, 79], // Edim7
          [61, 65, 68, 72, 75], // Dbmaj9
          [60, 64, 67, 70, 76], // C7(#5)
          // Bridge (Bars 8-11: Bbm9 -> Ebm9 -> Abmaj9 -> C7alt)
          [58, 61, 65, 68, 72], // Bbm9
          [63, 66, 70, 73, 77], // Ebm9
          [56, 60, 63, 67, 70], // Abmaj9
          [60, 64, 67, 70, 73], // C7(b9)
          // C Section (Bars 12-15)
          [65, 68, 72, 76, 79], // Fm(maj9)
          [58, 61, 65, 68, 72], // Bbm9
          [61, 65, 68, 72, 75], // Dbmaj9
          [60, 64, 67, 72, 77]  // Csus4 -> Fm
        ];
        bassRoots = [53, 50, 49, 48, 53, 52, 49, 48, 46, 51, 44, 48, 53, 46, 49, 48];
        melody = [
          // A (Bars 0-3) - Minor playful bounce
          77, 0,  80, 79, 0,  76, 77, 0,
          79, 0,  80, 84, 0,  80, 79, 0,
          77, 0,  73, 77, 0,  72, 73, 0,
          76, 77, 73, 0,  72, 0,  0,  0,
          // A' (Bars 4-7) - Cheeky chromatic lift
          80, 0,  84, 85, 0,  84, 80, 0,
          79, 0,  80, 82, 0,  80, 79, 0,
          77, 0,  79, 80, 0,  77, 73, 0,
          76, 0,  79, 77, 0,  0,  0,  0,
          // B (Bars 8-11) - Sneaking mystery bridge
          77, 76, 77, 80, 0,  77, 73, 0,
          75, 74, 75, 78, 0,  75, 70, 0,
          72, 0,  75, 79, 0,  77, 75, 0,
          76, 79, 82, 85, 84, 82, 79, 0,
          // C (Bars 12-15) - Spooky-cute reprise
          84, 0,  80, 79, 0,  76, 77, 0,
          77, 0,  80, 82, 0,  80, 77, 0,
          77, 0,  73, 72, 0,  73, 76, 0,
          76, 0,  79, 77, 0,  0,  0,  0
        ];
      } else {
        // Default & Christmas: Sunny F Major Boutique Groove (16 Bars)
        chords = [
          [65, 69, 72, 76, 79], // Fmaj9
          [62, 65, 69, 72, 76], // Dm9
          [58, 62, 65, 69, 72], // Bbmaj9
          [60, 64, 67, 70, 74], // C9sus
          [65, 69, 72, 76, 79], // Fmaj9
          [64, 67, 71, 74, 79], // Em7b5 / A7 color
          [58, 62, 65, 69, 72], // Bbmaj9
          [60, 64, 67, 72, 77], // Csus4 -> F
          // Bridge (Bars 8-11: Am9 -> Dm9 -> Gm9 -> C13)
          [57, 60, 64, 67, 71], // Am9
          [62, 65, 69, 72, 76], // Dm9
          [55, 58, 62, 65, 69], // Gm9
          [60, 64, 67, 70, 74], // C9sus
          // C Section (Bars 12-15: Bright Fmaj9 -> F7/A -> Bbmaj9 -> C13 -> F)
          [65, 69, 72, 76, 79], // Fmaj9
          [65, 69, 72, 75, 79], // F9 (warm soul color)
          [58, 62, 65, 69, 74], // Bbmaj13
          [60, 64, 67, 72, 77]  // Csus4 -> F
        ];
        bassRoots = [53, 50, 46, 48, 53, 52, 46, 48, 45, 50, 43, 48, 53, 45, 46, 48];
        melody = [
          // A (Bars 0-3) - Recognizable boutique marimba bounce
          77, 0,  81, 79, 0,  76, 77, 0,
          79, 0,  81, 84, 0,  81, 79, 0,
          77, 0,  74, 77, 0,  72, 74, 0,
          76, 77, 74, 0,  72, 0,  0,  0,
          // A' (Bars 4-7) - Cheerful lift
          81, 0,  84, 86, 0,  84, 81, 0,
          79, 0,  81, 83, 0,  81, 79, 0,
          77, 0,  79, 81, 0,  77, 74, 0,
          76, 0,  79, 77, 0,  0,  0,  0,
          // B (Bars 8-11) - Sunny daytime stroll bridge
          84, 0,  81, 79, 0,  76, 79, 0,
          81, 0,  77, 76, 0,  74, 77, 0,
          79, 0,  81, 82, 0,  81, 79, 0,
          77, 0,  76, 79, 0,  81, 84, 0,
          // C (Bars 12-15) - Joyful finale & cadence
          86, 0,  84, 81, 0,  79, 77, 0,
          81, 0,  84, 87, 0,  86, 84, 0,
          82, 0,  81, 79, 0,  77, 74, 0,
          76, 0,  79, 77, 0,  0,  0,  0
        ];
      }

      const root = bassRoots[bar];
      const fifth = (season === 'halloween' && (bar === 1 || bar === 5)) ? 6 : 7;

      // Soft felt chord comping on beat 1 and syncopated beat 4
      if (beatInBar === 0) {
        this.playFeltChord(t, chords[bar], 1.35, 0.048, 0.025);
        this.playBass(t, root, 0.48, 0.155);
      } else if (beatInBar === 3) {
        this.playBass(t, root + fifth, 0.34, 0.11);
      } else if (beatInBar === 4) {
        this.playBass(t, root + 12, 0.42, 0.125);
        this.playFeltChord(t, chords[bar].slice(1, 4), 0.75, 0.036, 0.02);
      } else if (beatInBar === 6) {
        this.playBass(t, root + fifth, 0.32, 0.105);
      }

      // Cute marimba melody
      if (melody[s]) {
        this.playMarimba(t, melody[s], 0.44, 0.155);
        // Celesta doubling on B-section bridge or Christmas sleigh accents
        if (bar >= 8 && bar <= 11 && beatInBar % 4 === 0) {
          this.playCelesta(t, melody[s] + 12, 0.55, 0.07);
        }
        if (season === 'christmas' && (beatInBar === 0 || beatInBar === 4)) {
          this.playCelesta(t, melody[s] + 12, 0.6, 0.075);
        }
      }

      // Gentle brushed shaker on off-beats + sleigh bells in December
      if (beatInBar === 2 || beatInBar === 6) {
        this.playBrush(t, true, 0.034);
        if (season === 'christmas') this.playSleighBell(t, 0.022);
      } else if (beatInBar % 2 === 1) {
        this.playBrush(t, false, 0.018);
      }
    }

    /* ------------------------------------------------------------------------
       3. STOCK: Dreamy Pantry Rhodes & Celesta Arpeggio (16 Bars)
       ------------------------------------------------------------------------ */
    scheduleStockStep(s, bar, beatInBar, t, season) {
      let chords, basses;

      if (season === 'halloween') {
        chords = [
          [60, 63, 67, 71, 74], // Cm(maj9)
          [57, 60, 63, 67, 71], // Am7b5
          [56, 60, 63, 67, 70], // Abmaj9
          [55, 59, 62, 65, 68], // G7(b9)
          [60, 63, 67, 71, 74], // Cm(maj9)
          [53, 56, 60, 63, 67], // Fm9
          [56, 60, 63, 67, 72], // Abmaj7(#11)
          [55, 59, 62, 67, 71], // G7
          // Bridge (Bars 8-11)
          [51, 55, 58, 62, 67], // Ebmaj9
          [56, 60, 63, 67, 70], // Abmaj9
          [50, 53, 56, 60, 63], // Dm7b5
          [55, 59, 62, 65, 68], // G7(b9)
          // Return (Bars 12-15)
          [60, 63, 67, 71, 74], // Cm(maj9)
          [53, 56, 60, 63, 67], // Fm9
          [56, 60, 63, 67, 70], // Abmaj9
          [55, 59, 62, 67, 72]  // Gsus -> Cm
        ];
        basses = [48, 45, 44, 43, 48, 41, 44, 43, 39, 44, 38, 43, 48, 41, 44, 43];
      } else {
        chords = [
          [60, 64, 67, 71, 74], // Cmaj9
          [57, 60, 64, 67, 71], // Am9
          [53, 57, 60, 64, 67], // Fmaj9
          [50, 53, 57, 60, 64], // Dm9
          [60, 64, 67, 71, 76], // Cmaj9 (#13)
          [57, 60, 64, 67, 74], // Am11
          [53, 57, 60, 64, 69], // Fmaj13
          [55, 60, 62, 65, 69], // G13sus4
          // Bridge (Bars 8-11: Em9 -> A13sus -> Dm9 -> G13)
          [52, 55, 59, 62, 67], // Em9
          [57, 61, 64, 67, 71], // A9
          [50, 53, 57, 60, 64], // Dm9
          [55, 59, 62, 65, 69], // G13
          // Return (Bars 12-15)
          [60, 64, 67, 71, 74], // Cmaj9
          [57, 60, 64, 67, 71], // Am9
          [53, 57, 60, 64, 67], // Fmaj9
          [55, 60, 62, 67, 72]  // G13sus4 -> C
        ];
        basses = [48, 45, 41, 38, 48, 45, 41, 43, 40, 45, 38, 43, 48, 45, 41, 43];
      }

      const chord = chords[bar];

      if (beatInBar === 0) {
        this.playFeltChord(t, chord, 2.35, 0.062, 0.055);
        this.playBass(t, basses[bar], 1.7, 0.12);
      }

      // Alternating A/B water-droplet celesta arpeggio patterns so it doesn't repeat identically
      const arpPatterns = [
        [null, 4, null, 2, null, 3, 4, null], // A
        [null, 3, null, 4, 2, null, 3, 4],    // A'
        [4, null, 3, 2, null, 1, 2, 4],       // B (Bridge cascading droplets)
        [null, 4, null, 3, null, 2, 4, null]  // C
      ];
      const sectionIdx = Math.floor(bar / 4);
      const toneIdx = arpPatterns[sectionIdx][beatInBar];
      if (toneIdx !== null && chord[toneIdx]) {
        this.playCelesta(t, chord[toneIdx] + 12, 0.95, 0.075);
      }
      if (season === 'christmas' && beatInBar === 6) {
        this.playSleighBell(t, 0.014);
      }
    }

    /* ------------------------------------------------------------------------
       4. UPGRADES: Sparkling Workshop Counterpoint (16 Bars)
       ------------------------------------------------------------------------ */
    scheduleUpgradesStep(s, bar, beatInBar, t, season) {
      let chords, basses;

      if (season === 'halloween') {
        // D Harmonic/Melodic Minor workshop tinkering
        chords = [
          [62, 65, 69, 73, 76], // Dm(maj9)
          [58, 62, 65, 69, 72], // Bbmaj9
          [55, 58, 62, 65, 69], // Gm9
          [57, 61, 64, 67, 70], // A7(b9)
          [62, 65, 69, 73, 76], // Dm(maj9)
          [58, 62, 65, 69, 72], // Bbmaj9
          [52, 55, 58, 62, 65], // Em7b5
          [57, 61, 64, 67, 74], // A7sus -> Dm
          // Bridge (Bars 8-11: Fmaj9 -> Gm9 -> Bbmaj9 -> A7alt)
          [53, 57, 60, 64, 69], // Fmaj9
          [55, 58, 62, 65, 69], // Gm9
          [58, 62, 65, 69, 74], // Bbmaj13
          [57, 61, 64, 67, 70], // A7(b9)
          // Return (Bars 12-15)
          [62, 65, 69, 73, 76], // Dm(maj9)
          [55, 58, 62, 65, 69], // Gm9
          [52, 55, 58, 62, 65], // Em7b5
          [57, 61, 64, 67, 74]  // A7 -> Dm
        ];
        basses = [50, 46, 43, 45, 50, 46, 40, 45, 41, 43, 46, 45, 50, 43, 40, 45];
      } else {
        // Default & Christmas: D Major Workshop Counterpoint
        chords = [
          [62, 66, 69, 73, 76], // Dmaj9
          [59, 62, 66, 69, 73], // Bm9
          [55, 59, 62, 66, 69], // Gmaj9
          [57, 62, 64, 67, 71], // A13sus4
          [62, 66, 69, 73, 76], // Dmaj9
          [59, 62, 66, 69, 73], // Bm9
          [55, 59, 62, 66, 71], // Gmaj13
          [57, 61, 64, 67, 74], // A7 -> D
          // Bridge (Bars 8-11: F#m9 -> Bm9 -> Em9 -> A13)
          [54, 57, 61, 64, 69], // F#m9
          [59, 62, 66, 69, 73], // Bm9
          [52, 55, 59, 62, 66], // Em9
          [57, 61, 64, 67, 71], // A13
          // Return (Bars 12-15)
          [62, 66, 69, 73, 76], // Dmaj9
          [55, 59, 62, 66, 71], // Gmaj13
          [52, 55, 59, 62, 66], // Em9
          [57, 61, 64, 67, 74]  // A7 -> D
        ];
        basses = [50, 47, 43, 45, 50, 47, 43, 45, 42, 47, 40, 45, 50, 43, 40, 45];
      }

      const chord = chords[bar];

      // Evolving arpeggio orders across the 4 sections so the ostinato stays fresh
      const arpOrders = [
        [0, 1, 2, 4, 3, 2, 1, 2], // Section A
        [0, 2, 3, 4, 2, 3, 1, 2], // Section A'
        [4, 3, 2, 1, 2, 3, 4, 2], // Section B (Bridge inversion)
        [0, 1, 2, 4, 3, 4, 2, 1]  // Section C
      ];
      const sectionIdx = Math.floor(bar / 4);
      const arpNote = chord[arpOrders[sectionIdx][beatInBar]] + 12;

      if (beatInBar === 0) {
        this.playFeltChord(t, chord.slice(0, 4), 1.7, 0.05, 0.03);
        this.playBass(t, basses[bar], 0.9, 0.13);
      } else if (beatInBar === 4) {
        const fifth = (season === 'halloween' && (bar === 6 || bar === 14)) ? 6 : 7;
        this.playBass(t, basses[bar] + fifth, 0.7, 0.095);
      }

      this.playCelesta(t, arpNote, 0.52, beatInBar % 2 === 0 ? 0.105 : 0.075);

      // Evolving warm marimba counter-melody across odd bars & bridge
      if (bar % 2 === 1 && (beatInBar === 0 || beatInBar === 3 || beatInBar === 6)) {
        const third = season === 'halloween' ? 77 : 78; // F natural vs F#
        const fifth = season === 'halloween' && bar === 7 ? 80 : 81;
        const sixth = season === 'halloween' ? 75 : 76;
        const counterNotes = { 0: third, 3: fifth, 6: sixth };
        this.playMarimba(t, counterNotes[beatInBar], 0.45, 0.11);
      }

      if (season === 'christmas' && (beatInBar === 2 || beatInBar === 6)) {
        this.playSleighBell(t, 0.018);
      }
    }

    /* ========================================================================
       POLISHED COZY SOUND EFFECTS
       ======================================================================== */

    playSfxTone(freq, duration, type = 'sine', vol = 0.18, attack = 0.008, slideTo = null, delay = 0) {
      if (!this.enabled || !this.ctx || !this.sfxBus) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.sfxBus);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    sfxPop() {
      // Soft wooden bubble pop
      this.playSfxTone(390, 0.11, 'sine', 0.18, 0.004, 680, 0);
      this.playSfxTone(780, 0.06, 'triangle', 0.06, 0.003, 980, 0.015);
    }

    sfxPickup() {
      // Gentle marimba two-note lift
      this.playSfxTone(523.25, 0.09, 'sine', 0.14, 0.004, 587.33, 0);
      this.playSfxTone(783.99, 0.12, 'triangle', 0.09, 0.005, null, 0.035);
    }

    sfxCash() {
      // Warm boutique bell chime (E5 -> B5 -> E6 shimmer)
      this.playSfxTone(659.25, 0.16, 'sine', 0.17, 0.005, null, 0);
      this.playSfxTone(987.77, 0.24, 'sine', 0.16, 0.006, null, 0.055);
      this.playSfxTone(1318.51, 0.34, 'triangle', 0.09, 0.008, null, 0.105);
    }

    sfxUnlock() {
      // Joyful Cmaj9 sparkle fanfare
      const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
      notes.forEach((n, i) => {
        this.playSfxTone(n, 0.32, 'sine', 0.16, 0.008, null, i * 0.065);
        this.playSfxTone(n * 2, 0.18, 'triangle', 0.05, 0.005, null, i * 0.065);
      });
    }
  }

  return AudioEngine;
})();