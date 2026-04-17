"use client"
import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Moon, Sun, Zap, Download } from "lucide-react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { buildSoundGraph, renderAndDownload } from "../../lib/audioEngine";

function useFreqGen() {
  const ctxRef=useRef(null); const nodesRef=useRef(null);
  const [playing,setPlaying]=useState(false); const [freq,setFreq]=useState(432);
  const start=useCallback((f)=>{
    const tf=f||freq;
    if(nodesRef.current){nodesRef.current.oscs.forEach(o=>{try{o.stop();}catch(e){}});}
    if(!ctxRef.current) ctxRef.current=new(window.AudioContext||window.webkitAudioContext)();
    const ctx=ctxRef.current; if(ctx.state==="suspended") ctx.resume();
    const nodes=buildSoundGraph(ctx,tf,ctx.destination,ctx.currentTime);
    nodes.oscs.forEach(o=>o.start(ctx.currentTime)); nodesRef.current=nodes; setPlaying(true); setFreq(tf);
  },[freq]);
  const stop=useCallback(()=>{
    if(nodesRef.current&&ctxRef.current){
      nodesRef.current.master.gain.linearRampToValueAtTime(0,ctxRef.current.currentTime+1.5);
      const o=nodesRef.current.oscs; setTimeout(()=>o.forEach(x=>{try{x.stop();}catch(e){}}),1800); nodesRef.current=null;
    } setPlaying(false);
  },[]);
  return {start,stop,playing,freq};
}

export default function SadhanaPage() {
  const [mode,setMode]=useState("stillness");
  const [timer,setTimer]=useState(1200);
  const [running,setRunning]=useState(false);
  const [dlProgress,setDlProgress]=useState(null);
  const [result,setResult]=useState(null);
  const audio=useFreqGen();
  const intervalRef=useRef(null);

  useEffect(()=>{
    if(typeof window!=="undefined"){
      const s=sessionStorage.getItem("ks_result"); if(s) setResult(JSON.parse(s));
    }
  },[]);

  const modeFreqs={stillness:432,flow:528,integration:174};

  useEffect(()=>{
    if(running&&timer>0){ intervalRef.current=setInterval(()=>setTimer(t=>t-1),1000); return()=>clearInterval(intervalRef.current); }
    if(timer<=0){setRunning(false);audio.stop();}
  },[running,timer]);

  const toggle=()=>{
    if(running){setRunning(false);audio.stop();}
    else{setRunning(true);audio.start(modeFreqs[mode]);}
  };

  const handleDl=()=>{
    if(dlProgress)return;
    const labels={stillness:"BhairavaStillness",flow:"YoginiFlow",integration:"SiddhaIntegration"};
    renderAndDownload(modeFreqs[mode],labels[mode],setDlProgress);
  };

  const mins=Math.floor(timer/60); const secs=timer%60;

  const modes={
    stillness:{bg:"radial-gradient(circle at 50% 50%,#0f0a1a 0%,#0a0a0c 100%)",label:"Bhairava Stillness",icon:<Moon size={18}/>,desc:"Darkness. 432Hz drone + 4Hz binaural beat. Dissolve into the void.",freq:432},
    flow:{bg:"radial-gradient(circle at 50% 50%,#1a0a2e 0%,#0a0a0c 100%)",label:"Yogini Flow",icon:<Sun size={18}/>,desc:"528Hz creation frequency + harmonic overtones. Creative fire.",freq:528},
    integration:{bg:"radial-gradient(circle at 50% 50%,#0a1a1a 0%,#0a0a0c 100%)",label:"Siddha Integration",icon:<Zap size={18}/>,desc:"174Hz foundation tone. Witness effect. Subtle awareness.",freq:174},
  };
  const m=modes[mode];

  return(
    <PageShell chakraColor="#22c55e">
      <PageHeader title="SADHANA" subtitle="THE PRACTICE CHAMBER" chakra="ANAHATA · PRACTICE" color="#22c55e"/>

      <div style={{background:m.bg,border:"1px solid #1e1e2e",borderRadius:12,padding:24}}>
        {/* Mode tabs */}
        <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap"}}>
          {Object.entries(modes).map(([k,v])=>(
            <button key={k} onClick={()=>{setMode(k);setTimer(1200);setRunning(false);audio.stop();}} style={{
              flex:1,minWidth:130,padding:"10px 8px",borderRadius:8,
              border:mode===k?"1px solid #22c55e":"1px solid #2a2a3e",
              background:mode===k?"#22c55e10":"transparent",
              color:mode===k?"#22c55e":"#64748b",cursor:"pointer",
              fontSize:11,fontFamily:"'Cinzel', serif",
              display:"flex",alignItems:"center",justifyContent:"center",gap:6,
            }}>{v.icon}{v.label}</button>
          ))}
        </div>

        <p style={{color:"#94a3b8",fontSize:14,textAlign:"center",marginBottom:8,fontStyle:"italic",lineHeight:1.7}}>{m.desc}</p>
        <p style={{color:"#6366f1",fontSize:11,textAlign:"center",marginBottom:20,letterSpacing:1,fontFamily:"'JetBrains Mono', monospace"}}>
          Base: {m.freq}Hz · Binaural: +4Hz · Sub: {m.freq/2}Hz · Overtone: {Math.round(m.freq*1.5)}Hz
        </p>

        {result&&(
          <div style={{textAlign:"center",marginBottom:16}}>
            <span style={{color:"#d4af37",fontFamily:"'Cinzel', serif",fontSize:14}}>Anchor: {result.anchor}</span>
            <span style={{color:"#6366f1",marginLeft:12,fontSize:13}}>⟡ {result.frequency}Hz</span>
          </div>
        )}

        {/* Timer */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:24,flexWrap:"wrap"}}>
          <button onClick={toggle} style={{
            width:64,height:64,borderRadius:"50%",border:"2px solid #22c55e",background:"#22c55e10",
            color:"#22c55e",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
          }}>{running?<Pause size={28}/>:<Play size={28}/>}</button>
          <div style={{fontFamily:"'JetBrains Mono', monospace",fontSize:48,color:"#e2e8f0",letterSpacing:4}}>
            {String(mins).padStart(2,"0")}:{String(secs).padStart(2,"0")}
          </div>
          <button onClick={()=>audio.playing?audio.stop():audio.start(modeFreqs[mode])} style={{
            width:44,height:44,borderRadius:"50%",border:"1px solid #2a2a3e",background:"transparent",
            color:audio.playing?"#22c55e":"#475569",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
          }}>{audio.playing?<Volume2 size={20}/>:<VolumeX size={20}/>}</button>
        </div>

        {/* Active mantra during flow mode */}
        {running&&mode==="flow"&&result?.kalas?.[0]&&(
          <div style={{textAlign:"center",marginTop:24,animation:"pulse 3s ease-in-out infinite"}}>
            <div style={{color:"#c4b5fd",fontSize:20,fontFamily:"'Cinzel', serif",fontStyle:"italic"}}>{result.kalas[0].mantra}</div>
          </div>
        )}

        {/* Download */}
        <div style={{marginTop:24,borderTop:"1px solid #1e1e2e",paddingTop:20,textAlign:"center"}}>
          <button onClick={handleDl} disabled={!!dlProgress} style={{
            padding:"12px 24px",borderRadius:8,
            background:dlProgress?"#1e1e2e":"linear-gradient(135deg,#22c55e 0%,#16a34a 100%)",
            border:"none",color:dlProgress?"#64748b":"#fff",
            fontFamily:"'Cinzel', serif",fontSize:12,letterSpacing:1,cursor:dlProgress?"wait":"pointer",
            display:"inline-flex",alignItems:"center",gap:8,
          }}>
            <Download size={14}/>
            {dlProgress==="rendering"?"Rendering 20min audio...":dlProgress==="encoding"?"Encoding WAV...":
              `Download ${m.label} · ${m.freq}Hz · 20 min WAV`}
          </button>
          <p style={{color:"#475569",fontSize:11,marginTop:8}}>44.1kHz stereo WAV · layered binaural meditation track</p>
        </div>
      </div>
    </PageShell>
  );
}
