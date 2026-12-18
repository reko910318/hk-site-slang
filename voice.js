// 地盤通 HK Site Slang — 香港地盤佬實景聲效引擎 + 自家錄音室 (Custom Voice Recording & Walkie-Talkie FX)
window.HKSiteVoice = (function () {
  let audioCtx = null;
  let activeSource = null;
  let activeHtmlAudio = null;
  let activeBtn = null;
  let activeBtnLabel = '';
  const bufferCache = new Map();

  // Custom user recordings stored as data URIs in IndexedDB (with localStorage fallback)
  const DB_NAME = 'hk_site_slang_custom_voice_db';
  const STORE_NAME = 'clips';
  const customClips = new Map(); // clipKey -> dataUri
  let dbReadyPromise = null;
  let radioMode = true; // true = 🎙️ 地盤對講機實景聲, false = 🔊 清晰師傅原聲

  // Active mic recording state
  let mediaRecorder = null;
  let mediaStream = null;
  let recChunks = [];
  let recKey = null;
  let recAnalyser = null;
  let recRaf = null;

  function openDB() {
    if (dbReadyPromise) return dbReadyPromise;
    dbReadyPromise = new Promise(resolve => {
      if (!('indexedDB' in window)) { resolve(null); return; }
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbReadyPromise;
  }

  async function loadAllCustomClips() {
    const db = await openDB();
    if (!db) return customClips;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.openCursor();
        req.onsuccess = e => {
          const cursor = e.target.result;
          if (cursor) {
            customClips.set(cursor.key, cursor.value);
            cursor.continue();
          } else {
            resolve(customClips);
          }
        };
        req.onerror = () => resolve(customClips);
      } catch (_) {
        resolve(customClips);
      }
    });
  }

  async function saveCustomClip(clipKey, dataUri) {
    customClips.set(clipKey, dataUri);
    bufferCache.delete(clipKey);
    const db = await openDB();
    if (!db) return;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(dataUri, clipKey);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async function deleteCustomClip(clipKey) {
    customClips.delete(clipKey);
    bufferCache.delete(clipKey);
    const db = await openDB();
    if (!db) return;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(clipKey);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async function clearAllCustomClips() {
    customClips.clear();
    bufferCache.clear();
    const db = await openDB();
    if (!db) return;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  function hasCustomClip(clipKey) {
    return customClips.has(clipKey);
  }

  function getCustomCount() {
    return customClips.size;
  }

  function exportVoicePack() {
    const obj = {};
    for (const [k, v] of customClips.entries()) obj[k] = v;
    return JSON.stringify({
      app: 'HK Site Slang',
      version: 1,
      exportedAt: new Date().toISOString(),
      clipCount: customClips.size,
      clips: obj
    });
  }

  async function importVoicePack(jsonText) {
    const parsed = JSON.parse(jsonText);
    const clips = parsed && (parsed.clips || parsed);
    if (!clips || typeof clips !== 'object') throw new Error('無效嘅配音包格式');
    let imported = 0;
    for (const [k, v] of Object.entries(clips)) {
      if (typeof v === 'string' && v.startsWith('data:audio/')) {
        await saveCustomClip(k, v);
        imported++;
      }
    }
    return imported;
  }

  function blobToDataUri(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function saveUploadedFile(clipKey, file) {
    const dataUri = await blobToDataUri(file);
    await saveCustomClip(clipKey, dataUri);
    return dataUri;
  }

  async function startRecording(clipKey, onLevel, onDone, onError) {
    stop();
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      stopRecording();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      if (onError) onError('此瀏覽器預覽環境唔支援直接開咪——請用旁邊嘅「📂 上載錄音」直接揀手機錄好嘅語音備忘錄！');
      return;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']
        .find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
      mediaRecorder = mimeType ? new MediaRecorder(mediaStream, { mimeType }) : new MediaRecorder(mediaStream);
      recChunks = [];
      recKey = clipKey;

      // Live volume meter via Web Audio API
      const ctx = getCtx();
      if (ctx && onLevel) {
        try {
          const src = ctx.createMediaStreamSource(mediaStream);
          recAnalyser = ctx.createAnalyser();
          recAnalyser.fftSize = 256;
          src.connect(recAnalyser);
          const arr = new Uint8Array(recAnalyser.frequencyBinCount);
          const tick = () => {
            if (!recAnalyser) return;
            recAnalyser.getByteTimeDomainData(arr);
            let sum = 0;
            for (let i = 0; i < arr.length; i++) {
              const v = (arr[i] - 128) / 128;
              sum += v * v;
            }
            const rms = Math.min(1, Math.sqrt(sum / arr.length) * 3.5);
            onLevel(rms);
            recRaf = requestAnimationFrame(tick);
          };
          tick();
        } catch (_) {}
      }

      mediaRecorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) recChunks.push(e.data);
      };
      mediaRecorder.onstop = async () => {
        cleanupMic();
        const blob = new Blob(recChunks, { type: mediaRecorder?.mimeType || 'audio/webm' });
        const keyToSave = recKey;
        recKey = null;
        if (blob.size > 200 && keyToSave) {
          const uri = await blobToDataUri(blob);
          await saveCustomClip(keyToSave, uri);
          if (onDone) onDone(keyToSave, uri);
        } else if (onError) {
          onError('錄音太短或冇收到聲，請再試一次！');
        }
      };
      mediaRecorder.start();
    } catch (err) {
      cleanupMic();
      if (onError) {
        onError('開咪權限被瀏覽器／預覽視窗攔截！你可以點擊旁邊「📂 上載錄音」直接匯入手機錄音，或者下載原始檔案喺本機瀏覽器開啟錄音。');
      }
    }
  }

  function cleanupMic() {
    if (recRaf) { cancelAnimationFrame(recRaf); recRaf = null; }
    recAnalyser = null;
    if (mediaStream) {
      mediaStream.getTracks().forEach(t => t.stop());
      mediaStream = null;
    }
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    } else {
      cleanupMic();
    }
  }

  function isRecordingKey(clipKey) {
    return Boolean(mediaRecorder && mediaRecorder.state === 'recording' && recKey === clipKey);
  }

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function makeGritCurve(amount) {
    const n = 4096;
    const curve = new Float32Array(n);
    const k = amount || 12;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  function playRadioChirp(ctx, type, startTime) {
    try {
      const t = startTime || ctx.currentTime;
      const noiseLen = Math.floor(ctx.sampleRate * (type === 'open' ? 0.055 : 0.065));
      const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < noiseLen; i++) data[i] = (Math.random() * 2 - 1) * 0.16;
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2100;
      bp.Q.value = 1.6;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, t);
      nGain.gain.linearRampToValueAtTime(0.28, t + 0.01);
      nGain.gain.exponentialRampToValueAtTime(0.001, t + (type === 'open' ? 0.055 : 0.065));
      noise.connect(bp).connect(nGain).connect(ctx.destination);
      noise.start(t);

      const osc = ctx.createOscillator();
      const oGain = ctx.createGain();
      osc.type = 'sine';
      if (type === 'open') {
        osc.frequency.setValueAtTime(1450, t);
        osc.frequency.setValueAtTime(1880, t + 0.032);
        oGain.gain.setValueAtTime(0.07, t);
        oGain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
        osc.connect(oGain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.08);
      } else {
        osc.frequency.setValueAtTime(1320, t);
        osc.frequency.setValueAtTime(980, t + 0.03);
        oGain.gain.setValueAtTime(0.06, t);
        oGain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
        osc.connect(oGain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.075);
      }
    } catch (_) {}
  }

  function restoreBtn() {
    if (activeBtn) {
      activeBtn.innerHTML = activeBtnLabel;
      activeBtn.removeAttribute('data-playing');
      activeBtn = null;
      activeBtnLabel = '';
    }
  }

  function stop() {
    if (activeSource) {
      try { activeSource.onended = null; activeSource.stop(); } catch (_) {}
      activeSource = null;
    }
    if (activeHtmlAudio) {
      try { activeHtmlAudio.pause(); activeHtmlAudio.currentTime = 0; } catch (_) {}
      activeHtmlAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    restoreBtn();
  }

  function dataUriToArrayBuffer(uri) {
    const base64 = uri.split(',')[1];
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }

  async function loadAudioBuffer(ctx, clipKey) {
    if (bufferCache.has(clipKey)) return bufferCache.get(clipKey);
    const customUri = customClips.get(clipKey);
    const embedded = window.EMBEDDED_AUDIO && window.EMBEDDED_AUDIO[clipKey];
    let ab;
    if (customUri) {
      ab = dataUriToArrayBuffer(customUri);
    } else if (embedded) {
      ab = dataUriToArrayBuffer(embedded);
    } else {
      const resp = await fetch(`audio/${clipKey}.mp3`);
      if (!resp.ok) throw new Error('Audio fetch failed');
      ab = await resp.arrayBuffer();
    }
    const decoded = await ctx.decodeAudioData(ab);
    bufferCache.set(clipKey, decoded);
    return decoded;
  }

  function speakFallbackTTS(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const hkVoice = voices.find(v => /zh[-_]HK/i.test(v.lang) && /wanlung|male|danny/i.test(v.name))
        || voices.find(v => /zh[-_]HK/i.test(v.lang))
        || voices.find(v => /yue/i.test(v.lang))
        || voices.find(v => /zh[-_]TW/i.test(v.lang))
        || voices.find(v => /zh/i.test(v.lang));
      if (hkVoice) utter.voice = hkVoice;
      utter.lang = hkVoice ? hkVoice.lang : 'zh-HK';
      utter.pitch = 0.8;
      utter.rate = 1.04;
      utter.onend = () => restoreBtn();
      utter.onerror = () => restoreBtn();
      window.speechSynthesis.speak(utter);
    } catch (_) {
      restoreBtn();
    }
  }

  async function play(clipKey, fallbackText, opts = {}) {
    const { isRadio = false, btnEl = null, forceFallback = false } = opts;

    if (btnEl && activeBtn === btnEl) {
      stop();
      return;
    }
    stop();

    const isMine = Boolean(clipKey && customClips.has(clipKey));
    if (btnEl) {
      activeBtn = btnEl;
      activeBtnLabel = btnEl.innerHTML;
      btnEl.setAttribute('data-playing', '1');
      const eq = '<span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>';
      btnEl.innerHTML = eq + (isMine ? '播緊你把聲' : (isRadio && radioMode ? '對講機通話中' : '講緊...'));
    }

    // Always prefer the user's own recording even in mild mode, else fall back if requested
    if ((!isMine && forceFallback) || !clipKey) {
      speakFallbackTTS(fallbackText);
      return;
    }

    const ctx = getCtx();
    if (ctx) {
      try {
        const buffer = await loadAudioBuffer(ctx, clipKey);
        if (btnEl && activeBtn !== btnEl) return;

        const src = ctx.createBufferSource();
        src.buffer = buffer;
        activeSource = src;

        const useWalkie = isRadio && radioMode;
        const startDelay = useWalkie ? 0.085 : 0;

        if (useWalkie) {
          playRadioChirp(ctx, 'open', ctx.currentTime);
          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass'; hp.frequency.value = 230;
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass'; lp.frequency.value = 4100;
          const chest = ctx.createBiquadFilter();
          chest.type = 'peaking'; chest.frequency.value = 300; chest.Q.value = 1.1; chest.gain.value = 2.8;
          const grit = ctx.createBiquadFilter();
          grit.type = 'peaking'; grit.frequency.value = 1850; grit.Q.value = 1.4; grit.gain.value = 3.5;
          const shaper = ctx.createWaveShaper();
          shaper.curve = makeGritCurve(8); shaper.oversample = '2x';
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -16; comp.ratio.value = 4;
          const outGain = ctx.createGain();
          outGain.gain.value = 1.12;
          src.connect(hp).connect(lp).connect(chest).connect(grit).connect(shaper).connect(comp).connect(outGain).connect(ctx.destination);
        } else {
          const warm = ctx.createBiquadFilter();
          warm.type = 'lowshelf'; warm.frequency.value = 240; warm.gain.value = 2.2;
          const outGain = ctx.createGain();
          outGain.gain.value = 1.08;
          src.connect(warm).connect(outGain).connect(ctx.destination);
        }

        src.onended = () => {
          if (activeSource === src) {
            activeSource = null;
            if (useWalkie) playRadioChirp(ctx, 'close', ctx.currentTime);
            restoreBtn();
          }
        };
        src.start(ctx.currentTime + startDelay);
        return;
      } catch (_) {}
    }

    try {
      const customUri = customClips.get(clipKey);
      const embedded = window.EMBEDDED_AUDIO && window.EMBEDDED_AUDIO[clipKey];
      const audio = new Audio(customUri || embedded || `audio/${clipKey}.mp3`);
      activeHtmlAudio = audio;
      audio.onended = () => { activeHtmlAudio = null; restoreBtn(); };
      audio.onerror = () => { activeHtmlAudio = null; speakFallbackTTS(fallbackText); };
      await audio.play();
    } catch (_) {
      speakFallbackTTS(fallbackText);
    }
  }

  return {
    play,
    stop,
    isRadioMode: () => radioMode,
    setRadioMode: (v) => { radioMode = Boolean(v); },
    loadAllCustomClips,
    saveCustomClip,
    deleteCustomClip,
    clearAllCustomClips,
    hasCustomClip,
    getCustomCount,
    saveUploadedFile,
    exportVoicePack,
    importVoicePack,
    startRecording,
    stopRecording,
    isRecordingKey
  };
})();

// 地盤通 HK Site Slang — Web Audio API Interactive UI Sound Effects (zero external files!)
window.HKSiteSFX = (function () {
  const STORAGE_SFX = 'hk_site_slang_sfx_v1';
  let ctx = null;
  let enabled = true;
  try {
    const saved = localStorage.getItem(STORAGE_SFX);
    if (saved === '0') enabled = false;
  } catch (_) {}

  function getCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(c, freqStart, freqEnd, startOffset, dur, type, vol) {
    const t = c.currentTime + startOffset;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol || 0.12, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function playTap() {
    const c = getCtx(); if (!c) return;
    try { tone(c, 340, 520, 0, 0.055, 'triangle', 0.09); } catch (_) {}
  }

  function playChip() {
    const c = getCtx(); if (!c) return;
    try { tone(c, 460, 690, 0, 0.065, 'sine', 0.09); } catch (_) {}
  }

  function playLearn() {
    const c = getCtx(); if (!c) return;
    try {
      tone(c, 523.25, 523.25, 0, 0.11, 'triangle', 0.13);
      tone(c, 783.99, 783.99, 0.08, 0.2, 'triangle', 0.14);
    } catch (_) {}
  }

  function playRankUp() {
    const c = getCtx(); if (!c) return;
    try {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(c, f, f, i * 0.085, i === 3 ? 0.34 : 0.13, 'triangle', 0.14);
      });
    } catch (_) {}
  }

  function playFlip() {
    const c = getCtx(); if (!c) return;
    try {
      const len = Math.floor(c.sampleRate * 0.09);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = c.createBufferSource();
      src.buffer = buf;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(700, c.currentTime);
      bp.frequency.exponentialRampToValueAtTime(2400, c.currentTime + 0.085);
      bp.Q.value = 1.4;
      const g = c.createGain();
      g.gain.setValueAtTime(0.11, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.09);
      src.connect(bp).connect(g).connect(c.destination);
      src.start();
    } catch (_) {}
  }

  function playBoing() {
    const c = getCtx(); if (!c) return;
    try {
      const t = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(210, t);
      osc.frequency.exponentialRampToValueAtTime(580, t + 0.09);
      osc.frequency.exponentialRampToValueAtTime(340, t + 0.18);
      osc.frequency.exponentialRampToValueAtTime(480, t + 0.26);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(g).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    } catch (_) {}
  }

  function playCorrect() {
    const c = getCtx(); if (!c) return;
    try {
      tone(c, 587.33, 587.33, 0, 0.1, 'sine', 0.13);
      tone(c, 880, 880, 0.08, 0.22, 'triangle', 0.15);
    } catch (_) {}
  }

  function playWrong() {
    const c = getCtx(); if (!c) return;
    try {
      tone(c, 200, 155, 0, 0.14, 'sawtooth', 0.09);
      tone(c, 150, 105, 0.13, 0.22, 'sawtooth', 0.09);
    } catch (_) {}
  }

  function playHorn() {
    const c = getCtx(); if (!c) return;
    try {
      tone(c, 415, 420, 0, 0.085, 'triangle', 0.11);
      tone(c, 523, 530, 0.09, 0.14, 'triangle', 0.12);
    } catch (_) {}
  }

  return {
    playTap,
    playChip,
    playLearn,
    playRankUp,
    playFlip,
    playBoing,
    playCorrect,
    playWrong,
    playHorn,
    isSfxOn: () => enabled,
    setSfxOn: (v) => {
      enabled = Boolean(v);
      try { localStorage.setItem(STORAGE_SFX, enabled ? '1' : '0'); } catch (_) {}
    }
  };
})();

