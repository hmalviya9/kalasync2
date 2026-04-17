"use client"
import { useState, useRef, useEffect } from "react";
import { Headphones, Play, Pause, Volume2, Download, ChevronDown, ChevronUp, Radio, Brain, Moon, Laptop, Pen, BarChart3, Users, Palette, Shield, Rocket, Heart, Search, Code, MessageSquare, FileText, Camera, Music } from "lucide-react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { KALA_DB, getCellColor } from "../../lib/kalaDB";
import { getYoginiFrequency, buildYoginiSound, renderYoginiDownload } from "../../lib/audioEngine";

const DIGITAL_TASKS = [
  { id:"coding", label:"Coding & Debugging", icon:"Code", kalas:[1,2,47,28], desc:"Logic structures, pattern recognition" },
  { id:"writing", label:"Writing & Content", icon:"Pen", kalas:[40,12,14,48], desc:"Clear articulation, creative expression" },
  { id:"design", label:"Design & UI/UX", icon:"Palette", kalas:[15,4,8,25], desc:"Visual harmony, aesthetic intuition" },
  { id:"data", label:"Data Analysis", icon:"BarChart3", kalas:[6,43,10,9], desc:"Pattern detection, intuitive insight" },
  { id:"meetings", label:"Meetings & Calls", icon:"Users", kalas:[40,22,33,23], desc:"Authority, persuasion, clarity" },
  { id:"strategy", label:"Strategy & Planning", icon:"Brain", kalas:[26,1,58,60], desc:"Destiny mapping, time mastery" },
  { id:"research", label:"Research & Learning", icon:"Search", kalas:[9,13,43,62], desc:"Enlightenment, intuition, expansion" },
  { id:"email", label:"Email & Messaging", icon:"MessageSquare", kalas:[40,19,36,3], desc:"Clear speech, auspiciousness" },
  { id:"presenting", label:"Presenting & Pitching", icon:"Rocket", kalas:[8,32,22,34], desc:"Radiance, strength, victory" },
  { id:"debugging", label:"Debugging & QA", icon:"Shield", kalas:[5,44,7,38], desc:"Removing opposition, protection" },
  { id:"creative", label:"Creative & Brainstorm", icon:"Camera", kalas:[14,49,59,54], desc:"Creation, passion, enchantment" },
  { id:"healing", label:"Wellness & Recovery", icon:"Heart", kalas:[31,21,46,57], desc:"Healing, life force, purification" },
  { id:"documentation", label:"Documentation", icon:"FileText", kalas:[18,17,53,3], desc:"Foundation, endurance, lineage" },
  { id:"music", label:"Music & Audio", icon:"Music", kalas:[11,25,49,15], desc:"Sound/vibration, harmony, beauty" },
  { id:"deepwork", label:"Deep Work & Flow", icon:"Laptop", kalas:[24,16,52,55], desc:"Union, self-transcendence, intensity" },
  { id:"manifesting", label:"Sales & Conversion", icon:"Radio", kalas:[4,45,64,30], desc:"Magnetism, riches, prosperity" },
];
const TASK_ICONS = { Code, Pen, Palette, BarChart3, Users, Brain, Search, MessageSquare, Rocket, Shield, Camera, Heart, FileText, Music, Laptop, Radio };

export default function VibePage() {
  const [mode, setMode] = useState("tarka");
  const [selectedTask, setSelectedTask] = useState(null);
  const [expandedTask, setExpandedTask] = useState(null);
  const [playingYogini, setPlayingYogini] = useState(null);
  const [dlProgress, setDlProgress] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);

  const playYogini = (kala) => {
    if (nodesRef.current) { nodesRef.current.oscs.forEach(o => { try{o.stop();}catch(e){} }); nodesRef.current=null; }
    if (playingYogini?.no===kala.no) { setPlayingYogini(null); return; }
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext||window.webkitAudioContext)();
    const ctx=ctxRef.current; if(ctx.state==="suspended") ctx.resume();
    const nodes=buildYoginiSound(ctx,kala,mode,ctx.destination,ctx.currentTime);
    nodes.oscs.forEach(o=>o.start(ctx.currentTime)); nodesRef.current=nodes; setPlayingYogini(kala);
  };

  const stopAll = () => {
    if(nodesRef.current&&ctxRef.current){
      nodesRef.current.master.gain.linearRampToValueAtTime(0,ctxRef.current.currentTime+1);
      const o=nodesRef.current.oscs; setTimeout(()=>o.forEach(x=>{try{x.stop();}catch(e){}}),1200);
      nodesRef.current=null;
    } setPlayingYogini(null);
  };

  useEffect(()=>{
    if(playingYogini){
      if(nodesRef.current){nodesRef.current.oscs.forEach(o=>{try{o.stop();}catch(e){}});}
      if(!ctxRef.current) ctxRef.current=new(window.AudioContext||window.webkitAudioContext)();
      const ctx=ctxRef.current;
      const nodes=buildYoginiSound(ctx,playingYogini,mode,ctx.destination,ctx.currentTime);
      nodes.oscs.forEach(o=>o.start(ctx.currentTime)); nodesRef.current=nodes;
    }
  },[mode]);

  const taskKalas = selectedTask ? selectedTask.kalas.map(i=>KALA_DB[i-1]) : [];

  return (
    <PageShell chakraColor="#eab308">
      <PageHeader title="VIBE FREQUENCIES" subtitle="YOGINI ENERGY TUNED TO YOUR DIGITAL TASK" chakra="MANIPURA · ACTION" color="#eab308"/>

      <div className="ks-card" style={{border:"1px solid #eab30820"}}>
        <p style={{color:"#94a3b8", fontSize:14, marginBottom:16, lineHeight:1.7}}>
          Not music — Yogini energy frequencies. Each of the 64 Yoginis produces a unique layered sound signature with binaural beats tuned to optimize your cognitive state.
        </p>

        {/* Mode Toggle */}
        <div style={{display:"flex", gap:4, marginBottom:20, background:"#0a0a0c", borderRadius:8, padding:4}}>
          {[
            { key:"tarka", icon:Brain, label:"TARKA (Logic)", sub:"Beta · 14-30Hz · Focus", color:"#6366f1" },
            { key:"dhyana", icon:Moon, label:"DHYANA (Meditation)", sub:"Theta · 4-8Hz · Flow", color:"#8b5cf6" },
          ].map(m=>(
            <button key={m.key} onClick={()=>setMode(m.key)} style={{
              flex:1, padding:"10px 12px", borderRadius:6, border:"none", cursor:"pointer",
              background: mode===m.key ? `linear-gradient(135deg, ${m.color} 0%, ${m.color}cc 100%)` : "transparent",
              color: mode===m.key ? "#fff" : "#64748b", fontFamily:"'Cinzel', serif", fontSize:11, letterSpacing:1,
            }}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><m.icon size={14}/>{m.label}</div>
              <div style={{fontSize:9,marginTop:4,opacity:0.7}}>{m.sub}</div>
            </button>
          ))}
        </div>

        {/* Now Playing */}
        {playingYogini && (
          <div style={{
            background:`${getCellColor(playingYogini)}08`, border:`1px solid ${getCellColor(playingYogini)}30`,
            borderRadius:10, padding:16, marginBottom:20, animation:"fadeIn 0.3s ease",
          }}>
            <div style={{display:"flex",alignItems:"center",gap:12, marginBottom:10}}>
              <div style={{
                width:44,height:44,borderRadius:"50%",
                background:`${getCellColor(playingYogini)}20`,border:`2px solid ${getCellColor(playingYogini)}`,
                display:"flex",alignItems:"center",justifyContent:"center",animation:"pulse 2s ease-in-out infinite",
              }}><Volume2 size={18} color={getCellColor(playingYogini)}/></div>
              <div style={{flex:1}}>
                <div style={{color:getCellColor(playingYogini),fontFamily:"'Cinzel', serif",fontSize:16,fontWeight:600}}>{playingYogini.yogini}</div>
                <div style={{color:"#94a3b8",fontSize:11}}>{playingYogini.bhairava} · {playingYogini.fn}</div>
              </div>
              <button onClick={stopAll} style={{padding:"6px 12px",borderRadius:6,border:"1px solid #ef444450",background:"#ef444410",color:"#ef4444",fontSize:10,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>
                <Pause size={12}/> Stop
              </button>
            </div>
            <div style={{display:"flex",gap:8}}>
              {["Base","Binaural","Sub","Overtone","LFO"].map((l,i)=>{
                const yf=getYoginiFrequency(playingYogini);
                const freqs=[yf.base,yf.base+(mode==="tarka"?yf.binauralTarka:yf.binauralDhyana),Math.round(yf.base*yf.subRatio),Math.round(yf.base*yf.overtoneRatio),"~0."+(playingYogini.no%5+1)];
                return(<div key={i} style={{flex:1,textAlign:"center"}}>
                  <div style={{height:3+(i===0?20:i===1?16:i===2?12:i===3?8:4),background:`linear-gradient(180deg,${getCellColor(playingYogini)} 0%,${getCellColor(playingYogini)}30 100%)`,borderRadius:2,marginBottom:4,animation:"pulse 2s ease-in-out infinite",animationDelay:`${i*0.2}s`}}/>
                  <div style={{color:"#64748b",fontSize:8}}>{l}</div>
                  <div style={{color:"#94a3b8",fontSize:8,fontFamily:"'JetBrains Mono',monospace"}}>{freqs[i]}Hz</div>
                </div>);
              })}
            </div>
            <div style={{textAlign:"center",marginTop:12,padding:"8px 0",borderTop:"1px solid #1e1e2e"}}>
              <div style={{color:"#c4b5fd",fontSize:14,fontStyle:"italic",animation:"pulse 3s ease-in-out infinite"}}>{playingYogini.mantra}</div>
            </div>
            <div style={{textAlign:"center",marginTop:8}}>
              <button onClick={()=>!dlProgress&&renderYoginiDownload(playingYogini,mode,setDlProgress)} disabled={!!dlProgress} style={{
                padding:"8px 16px",borderRadius:6,fontSize:11,cursor:dlProgress?"wait":"pointer",
                background:dlProgress?"#1e1e2e":`${getCellColor(playingYogini)}15`,
                border:`1px solid ${dlProgress?"#2a2a3e":`${getCellColor(playingYogini)}40`}`,
                color:dlProgress?"#64748b":getCellColor(playingYogini),display:"inline-flex",alignItems:"center",gap:6,
              }}><Download size={12}/>{dlProgress==="rendering"?"Rendering 20min...":dlProgress==="encoding"?"Encoding WAV...":`Download ${playingYogini.yogini} · 20min WAV`}</button>
            </div>
          </div>
        )}

        {/* Task Grid */}
        <div style={{marginBottom:16}}>
          <div style={{color:"#94a3b8",fontSize:11,letterSpacing:2,marginBottom:10,fontFamily:"'Cinzel', serif"}}>SELECT YOUR DIGITAL TASK</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(160px, 1fr))",gap:6}}>
            {DIGITAL_TASKS.map(task=>{
              const TI=TASK_ICONS[task.icon]; const isA=selectedTask?.id===task.id;
              return(<button key={task.id} onClick={()=>{setSelectedTask(isA?null:task);setExpandedTask(null);}} style={{
                padding:"10px 12px",borderRadius:8,cursor:"pointer",textAlign:"left",
                background:isA?"#eab30810":"#0a0a0c",border:isA?"1px solid #eab30850":"1px solid #1e1e2e",
                color:isA?"#eab308":"#94a3b8",display:"flex",alignItems:"center",gap:8,
              }}>{TI&&<TI size={14}/>}<span style={{fontSize:11}}>{task.label}</span></button>);
            })}
          </div>
        </div>

        {/* Task → Yoginis */}
        {selectedTask && (
          <div style={{animation:"fadeIn 0.3s ease",marginBottom:16}}>
            <div style={{color:"#eab308",fontSize:12,marginBottom:8}}>{selectedTask.label} → <span style={{color:"#94a3b8",fontStyle:"italic"}}>{selectedTask.desc}</span></div>
            <div style={{display:"flex",flexDirection:"column",gap:4}}>
              {taskKalas.map(kala=>{
                const yf=getYoginiFrequency(kala); const color=getCellColor(kala);
                const isP=playingYogini?.no===kala.no; const isE=expandedTask===kala.no;
                return(<div key={kala.no} style={{background:isP?`${color}10`:"#0a0a0c",border:isP?`1px solid ${color}50`:"1px solid #1e1e2e",borderRadius:8,overflow:"hidden"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",cursor:"pointer"}} onClick={()=>setExpandedTask(isE?null:kala.no)}>
                    <button onClick={e=>{e.stopPropagation();playYogini(kala);}} style={{width:34,height:34,borderRadius:"50%",border:`1.5px solid ${color}`,background:isP?`${color}25`:"transparent",color,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      {isP?<Pause size={14}/>:<Play size={14}/>}
                    </button>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{color,fontSize:13,fontWeight:600}}>#{kala.no} {kala.yogini}</div>
                      <div style={{color:"#64748b",fontSize:10}}>{kala.fn}</div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{color:"#e2e8f0",fontFamily:"'JetBrains Mono',monospace",fontSize:13}}>{yf.base}Hz</div>
                      <div style={{color:mode==="tarka"?"#818cf8":"#c084fc",fontSize:9}}>{mode==="tarka"?`β +${yf.binauralTarka}Hz`:`θ +${yf.binauralDhyana}Hz`}</div>
                    </div>
                    {isE?<ChevronUp size={14} color="#475569"/>:<ChevronDown size={14} color="#475569"/>}
                  </div>
                  {isE&&(<div style={{padding:"0 14px 12px",animation:"fadeIn 0.2s ease"}}>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
                      <div style={{background:"#0f0f14",borderRadius:6,padding:8}}><div style={{color:"#475569",fontSize:9,letterSpacing:1}}>BHAIRAVA</div><div style={{color:"#94a3b8",fontSize:11}}>{kala.bhairava}</div></div>
                      <div style={{background:"#0f0f14",borderRadius:6,padding:8}}><div style={{color:"#475569",fontSize:9,letterSpacing:1}}>LAYERS</div><div style={{color:"#94a3b8",fontSize:10,fontFamily:"'JetBrains Mono',monospace"}}>{yf.base}·{yf.base+(mode==="tarka"?yf.binauralTarka:yf.binauralDhyana)}·{Math.round(yf.base*yf.subRatio)}·{Math.round(yf.base*yf.overtoneRatio)}</div></div>
                    </div>
                    <div style={{background:"#0f0f14",borderRadius:6,padding:8,marginBottom:8}}><div style={{color:"#c4b5fd",fontSize:11,fontStyle:"italic"}}>{kala.mantra}</div></div>
                    <button onClick={()=>!dlProgress&&renderYoginiDownload(kala,mode,setDlProgress)} disabled={!!dlProgress} style={{width:"100%",padding:"8px",borderRadius:6,fontSize:10,cursor:dlProgress?"wait":"pointer",background:dlProgress?"#1e1e2e":`${color}10`,border:`1px solid ${dlProgress?"#2a2a3e":`${color}30`}`,color:dlProgress?"#64748b":color,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                      <Download size={11}/>{dlProgress==="rendering"?"Rendering...":dlProgress==="encoding"?"Encoding...":`Download ${kala.yogini} · 20min WAV`}
                    </button>
                  </div>)}
                </div>);
              })}
            </div>
          </div>
        )}

        {/* Browse All 64 */}
        <div style={{borderTop:"1px solid #1e1e2e",paddingTop:16}}>
          <button onClick={()=>setShowAll(!showAll)} style={{width:"100%",padding:"10px",borderRadius:8,border:"1px solid #2a2a3e",background:"transparent",color:"#94a3b8",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,fontFamily:"'Cinzel', serif",fontSize:12,letterSpacing:1}}>
            <Radio size={14} color="#eab308"/>{showAll?"Hide":"Browse"} All 64 Yogini Frequencies {showAll?<ChevronUp size={14}/>:<ChevronDown size={14}/>}
          </button>
          {showAll&&(
            <div style={{marginTop:12,maxHeight:480,overflowY:"auto",paddingRight:4}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(210px, 1fr))",gap:4}}>
                {KALA_DB.map(kala=>{
                  const yf=getYoginiFrequency(kala);const color=getCellColor(kala);const isP=playingYogini?.no===kala.no;
                  return(<div key={kala.no} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",background:isP?`${color}10`:"#0a0a0c",border:isP?`1px solid ${color}40`:"1px solid transparent",borderRadius:6,cursor:"pointer"}} onClick={()=>playYogini(kala)}>
                    <div style={{width:26,height:26,borderRadius:"50%",flexShrink:0,border:`1.5px solid ${isP?color:"#2a2a3e"}`,background:isP?`${color}20`:"transparent",display:"flex",alignItems:"center",justifyContent:"center",color:isP?color:"#475569",fontSize:9}}>
                      {isP?<Pause size={10}/>:<Play size={10}/>}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{color:isP?color:"#c8c8d0",fontSize:11,fontWeight:isP?600:400,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{kala.no}. {kala.yogini}</div>
                      <div style={{color:"#475569",fontSize:9,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{kala.fn}</div>
                    </div>
                    <div style={{color:isP?"#e2e8f0":"#475569",fontSize:10,fontFamily:"'JetBrains Mono',monospace",flexShrink:0}}>{yf.base}Hz</div>
                  </div>);
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
