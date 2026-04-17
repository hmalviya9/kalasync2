"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, ArrowRight, Grid3X3, Headphones, Timer, BookOpen } from "lucide-react";
import PageShell from "../components/PageShell";
import PageHeader from "../components/PageHeader";
import { optimizeUser } from "../lib/kalaDB";

export default function HomePage() {
  const [intent, setIntent] = useState("");
  const [result, setResult] = useState(null);
  const router = useRouter();

  const handleSubmit = () => {
    if (!intent.trim()) return;
    const r = optimizeUser(intent);
    setResult(r);
    // Store in sessionStorage for other pages
    if (typeof window !== "undefined") {
      sessionStorage.setItem("ks_result", JSON.stringify(r));
      sessionStorage.setItem("ks_intent", intent);
    }
  };

  return (
    <PageShell chakraColor="#ef4444">
      <PageHeader title="KALA-SYNC" subtitle="THE 64-BIT AVATAR" chakra="MULADHARA · ENTRY" color="#ef4444"/>

      {/* Welcome */}
      <div className="ks-card" style={{textAlign:"center", border:"1px solid #1e1e2e"}}>
        <p style={{color:"#94a3b8", fontSize:16, lineHeight:1.8, maxWidth:500, margin:"0 auto"}}>
          An ancient mandala of 64 energy fragments, each a Yogini — each a key to a different dimension of your consciousness.
        </p>
        <p style={{color:"#64748b", fontSize:14, marginTop:12, fontStyle:"italic"}}>
          Speak your intent. The grid will answer.
        </p>
      </div>

      {/* Observer Input */}
      <div className="ks-card" style={{border:"1px solid #ef444420", animation:"fadeIn 0.8s ease"}}>
        <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:14}}>
          <Eye size={16} color="#ef4444"/>
          <span style={{color:"#ef4444", fontSize:13, letterSpacing:2, fontFamily:"'Cinzel', serif"}}>THE OBSERVER</span>
        </div>
        <textarea
          value={intent}
          onChange={e => setIntent(e.target.value)}
          onKeyDown={e => { if (e.key==="Enter"&&!e.shiftKey){e.preventDefault();handleSubmit();}}}
          placeholder="Enter your intent and emotional state...&#10;e.g. 'I feel anxious and need to focus on creative work'"
          style={{
            width:"100%", minHeight:100, background:"#0a0a0c", border:"1px solid #2a2a3e",
            borderRadius:8, padding:14, color:"#e2e8f0", fontSize:15, resize:"vertical",
            fontFamily:"'Cormorant Garamond', serif", outline:"none", lineHeight:1.6,
          }}
        />
        <button onClick={handleSubmit} style={{
          marginTop:14, padding:"12px 28px", background:"linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
          border:"none", borderRadius:8, color:"#fff", fontFamily:"'Cinzel', serif",
          fontWeight:700, fontSize:13, letterSpacing:2, cursor:"pointer",
        }}>
          ACTIVATE MANDALA
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="ks-card" style={{border:"1px solid #d4af3730", animation:"fadeIn 0.5s ease"}}>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16}}>
            <div style={{background:"#0a0a0c", borderRadius:8, padding:12}}>
              <div style={{color:"#475569", fontSize:10, letterSpacing:1, marginBottom:4}}>STATE</div>
              <div style={{color:"#f59e0b", fontSize:15}}>{result.state}</div>
            </div>
            <div style={{background:"#0a0a0c", borderRadius:8, padding:12}}>
              <div style={{color:"#475569", fontSize:10, letterSpacing:1, marginBottom:4}}>ANCHOR</div>
              <div style={{color:"#d4af37", fontSize:14}}>{result.anchor}</div>
            </div>
            <div style={{background:"#0a0a0c", borderRadius:8, padding:12}}>
              <div style={{color:"#475569", fontSize:10, letterSpacing:1, marginBottom:4}}>FREQUENCY</div>
              <div style={{color:"#6366f1", fontSize:15, fontFamily:"'JetBrains Mono', monospace"}}>{result.frequency}Hz</div>
            </div>
            <div style={{background:"#0a0a0c", borderRadius:8, padding:12}}>
              <div style={{color:"#475569", fontSize:10, letterSpacing:1, marginBottom:4}}>KALAS ACTIVATED</div>
              <div style={{color:"#22c55e", fontSize:15}}>{result.kalas.length}</div>
            </div>
          </div>

          {/* Activated Yoginis preview */}
          <div style={{display:"flex", flexWrap:"wrap", gap:6, marginBottom:16}}>
            {result.kalas.slice(0,4).map(k => (
              <span key={k.no} style={{
                padding:"4px 10px", borderRadius:20, fontSize:12,
                background:"#d4af3710", border:"1px solid #d4af3730", color:"#d4af37",
              }}>
                {k.yogini}
              </span>
            ))}
            {result.kalas.length > 4 && (
              <span style={{padding:"4px 10px", borderRadius:20, fontSize:12, color:"#64748b"}}>
                +{result.kalas.length - 4} more
              </span>
            )}
          </div>

          {/* Navigate to other sections */}
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8}}>
            {[
              { label:"View Mandala", icon:Grid3X3, path:"/mandala", color:"#f97316" },
              { label:"Play Frequencies", icon:Headphones, path:"/vibe", color:"#eab308" },
              { label:"Start Sadhana", icon:Timer, path:"/sadhana", color:"#22c55e" },
              { label:"Read Protocol", icon:BookOpen, path:"/protocol", color:"#06b6d4" },
            ].map(nav => (
              <button key={nav.path} onClick={() => router.push(nav.path)} style={{
                padding:"12px", borderRadius:8, background:"#0a0a0c", border:"1px solid #1e1e2e",
                color:nav.color, cursor:"pointer", display:"flex", alignItems:"center", gap:8,
                fontFamily:"'Cinzel', serif", fontSize:12, letterSpacing:1,
                transition:"border-color 0.3s ease",
              }}
              onMouseOver={e => e.currentTarget.style.borderColor = `${nav.color}50`}
              onMouseOut={e => e.currentTarget.style.borderColor = "#1e1e2e"}
              >
                <nav.icon size={14}/> {nav.label} <ArrowRight size={12} style={{marginLeft:"auto", opacity:0.5}}/>
              </button>
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
