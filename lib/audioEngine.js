// ===== AUDIO ENGINE =====

export function buildSoundGraph(ctx, baseFreq, dest, startTime) {
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, startTime);
  master.gain.linearRampToValueAtTime(0.18, startTime + 3);
  master.connect(dest);
  const osc1 = ctx.createOscillator(); osc1.type = "sine";
  osc1.frequency.setValueAtTime(baseFreq, startTime);
  const g1 = ctx.createGain(); g1.gain.setValueAtTime(0.5, startTime);
  osc1.connect(g1); g1.connect(master);
  const osc2 = ctx.createOscillator(); osc2.type = "sine";
  osc2.frequency.setValueAtTime(baseFreq + 4, startTime);
  const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.35, startTime);
  osc2.connect(g2); g2.connect(master);
  const osc3 = ctx.createOscillator(); osc3.type = "sine";
  osc3.frequency.setValueAtTime(baseFreq / 2, startTime);
  const g3 = ctx.createGain(); g3.gain.setValueAtTime(0.2, startTime);
  osc3.connect(g3); g3.connect(master);
  const osc4 = ctx.createOscillator(); osc4.type = "sine";
  osc4.frequency.setValueAtTime(baseFreq * 1.5, startTime);
  const g4 = ctx.createGain(); g4.gain.setValueAtTime(0.08, startTime);
  osc4.connect(g4); g4.connect(master);
  return { oscs: [osc1, osc2, osc3, osc4], master };
}

export function getYoginiFrequency(kala) {
  const n = kala.no;
  const row = Math.floor((n - 1) / 8);
  const col = (n - 1) % 8;
  const rowBase = 110 * Math.pow(2, row / 2);
  const colOffset = col * (rowBase * 0.08);
  const base = Math.round(rowBase + colOffset);
  const binauralTarka = 14 + (n % 16);
  const binauralDhyana = 4 + (n % 4);
  const bhairavaHash = kala.bhairava.length % 4;
  const waveforms = ["sine", "triangle", "sine", "triangle"];
  const subWave = waveforms[bhairavaHash];
  const overtoneRatio = 1.5 + (n % 3) * 0.17;
  const subRatio = 0.5 - (n % 2) * 0.01;
  return { base, binauralTarka, binauralDhyana, subWave, overtoneRatio, subRatio };
}

export function buildYoginiSound(ctx, kala, mode, dest, startTime) {
  const yf = getYoginiFrequency(kala);
  const binaural = mode === "tarka" ? yf.binauralTarka : yf.binauralDhyana;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, startTime);
  master.gain.linearRampToValueAtTime(0.16, startTime + 3);
  master.connect(dest);
  const osc1 = ctx.createOscillator(); osc1.type = "sine";
  osc1.frequency.setValueAtTime(yf.base, startTime);
  const g1 = ctx.createGain(); g1.gain.setValueAtTime(0.4, startTime);
  osc1.connect(g1); g1.connect(master);
  const osc2 = ctx.createOscillator(); osc2.type = "sine";
  osc2.frequency.setValueAtTime(yf.base + binaural, startTime);
  const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.3, startTime);
  osc2.connect(g2); g2.connect(master);
  const osc3 = ctx.createOscillator(); osc3.type = yf.subWave;
  osc3.frequency.setValueAtTime(yf.base * yf.subRatio, startTime);
  const g3 = ctx.createGain(); g3.gain.setValueAtTime(0.18, startTime);
  osc3.connect(g3); g3.connect(master);
  const osc4 = ctx.createOscillator(); osc4.type = "sine";
  osc4.frequency.setValueAtTime(yf.base * yf.overtoneRatio, startTime);
  const g4 = ctx.createGain(); g4.gain.setValueAtTime(0.06, startTime);
  osc4.connect(g4); g4.connect(master);
  const lfo = ctx.createOscillator(); lfo.type = "sine";
  lfo.frequency.setValueAtTime(0.1 + (kala.no % 5) * 0.05, startTime);
  const lfoGain = ctx.createGain();
  lfoGain.gain.setValueAtTime(2 + kala.no % 3, startTime);
  lfo.connect(lfoGain); lfoGain.connect(osc1.frequency);
  return { oscs: [osc1, osc2, osc3, osc4, lfo], master };
}

function encodeWAV(buffer) {
  const numCh = buffer.numberOfChannels;
  const length = buffer.length;
  const sampleRate = buffer.sampleRate;
  const dataSize = length * numCh * 2;
  const ab = new ArrayBuffer(44 + dataSize);
  const v = new DataView(ab);
  const ws = (off, str) => { for (let i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i)); };
  ws(0,"RIFF"); v.setUint32(4,36+dataSize,true); ws(8,"WAVE"); ws(12,"fmt ");
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,numCh,true);
  v.setUint32(24,sampleRate,true); v.setUint32(28,sampleRate*numCh*2,true);
  v.setUint16(32,numCh*2,true); v.setUint16(34,16,true); ws(36,"data"); v.setUint32(40,dataSize,true);
  let off = 44;
  const chs = []; for (let c=0;c<numCh;c++) chs.push(buffer.getChannelData(c));
  for (let i=0;i<length;i++) for (let c=0;c<numCh;c++) { v.setInt16(off,Math.max(-1,Math.min(1,chs[c][i]))*0x7FFF,true); off+=2; }
  return ab;
}

export async function renderAndDownload(baseFreq, modeName, setProgress) {
  const duration = 20 * 60;
  const sampleRate = 44100;
  const offCtx = new OfflineAudioContext(2, sampleRate * duration, sampleRate);
  const nodes = buildSoundGraph(offCtx, baseFreq, offCtx.destination, 0);
  nodes.master.gain.setValueAtTime(0.18, duration - 5);
  nodes.master.gain.linearRampToValueAtTime(0, duration);
  nodes.oscs.forEach(o => { o.start(0); o.stop(duration); });
  setProgress("rendering");
  const buffer = await offCtx.startRendering();
  setProgress("encoding");
  const ab = encodeWAV(buffer);
  const blob = new Blob([ab], { type:"audio/wav" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `KalaSync_${modeName}_${baseFreq}Hz_20min.wav`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url); setProgress(null);
}

export async function renderYoginiDownload(kala, mode, setProgress) {
  const duration = 20 * 60;
  const sampleRate = 44100;
  const offCtx = new OfflineAudioContext(2, sampleRate * duration, sampleRate);
  const nodes = buildYoginiSound(offCtx, kala, mode, offCtx.destination, 0);
  nodes.master.gain.setValueAtTime(0.16, duration - 5);
  nodes.master.gain.linearRampToValueAtTime(0, duration);
  nodes.oscs.forEach(o => { o.start(0); o.stop(duration); });
  setProgress("rendering");
  const buffer = await offCtx.startRendering();
  setProgress("encoding");
  const ab = encodeWAV(buffer);
  const blob = new Blob([ab], { type:"audio/wav" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const modeLabel = mode === "tarka" ? "Tarka" : "Dhyana";
  const yf = getYoginiFrequency(kala);
  a.href = url; a.download = `KalaSync_${kala.yogini.replace(/\s/g,"_")}_${modeLabel}_${yf.base}Hz_20min.wav`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url); setProgress(null);
}
