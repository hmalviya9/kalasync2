"use client"
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";
import { KALA_DB, getCellColor } from "../../lib/kalaDB";

export default function MandalaPage() {
  const [activeKalas, setActiveKalas] = useState(new Set());
  const [selectedKala, setSelectedKala] = useState(null);
  const [hoveredKala, setHoveredKala] = useState(null);
  const [mousePos, setMousePos] = useState({ x:0, y:0 });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("ks_result");
      if (stored) {
        const r = JSON.parse(stored);
        setActiveKalas(new Set(r.kalas.map(k => k.no)));
      }
    }
  }, []);

  return (
    <PageShell chakraColor="#f97316">
      <PageHeader title="THE MANDALA" subtitle="64 KALAS · 8 BHAIRAVAS · INFINITE PATHS" chakra="SVADHISTHANA · DISCOVERY" color="#f97316"/>

      <div className="ks-card" style={{border:"1px solid #f9731620"}}>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16}}>
          <span style={{color:"#f97316", fontSize:12, letterSpacing:2, fontFamily:"'Cinzel', serif"}}>64-CELL MANDALA</span>
          {activeKalas.size > 0 && (
            <button onClick={() => setActiveKalas(new Set())} style={{
              background:"none", border:"1px solid #2a2a3e", borderRadius:6,
              padding:"4px 10px", color:"#64748b", fontSize:11, cursor:"pointer",
              display:"flex", alignItems:"center", gap:4,
            }}>
              <X size={12}/> Clear
            </button>
          )}
        </div>
        <div style={{
          display:"grid", gridTemplateColumns:"repeat(8, 1fr)", gap:4,
          maxWidth:560, margin:"0 auto",
        }}>
          {KALA_DB.map(kala => {
            const active = activeKalas.has(kala.no);
            const color = getCellColor(kala);
            return (
              <div
                key={kala.no}
                className={`grid-cell ${active?"active-cell":""}`}
                style={{
                  "--c":color,
                  aspectRatio:"1", borderRadius:6, cursor:"pointer", position:"relative",
                  background: active ? `${color}30` : "#14141e",
                  border: active ? `1.5px solid ${color}` : "1px solid #1e1e2e",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:9, color: active ? color : "#334155",
                  fontFamily:"'JetBrains Mono', monospace",
                }}
                onClick={() => setSelectedKala(selectedKala?.no===kala.no ? null : kala)}
                onMouseEnter={e => { setHoveredKala(kala); setMousePos({x:e.clientX,y:e.clientY}); }}
                onMouseMove={e => setMousePos({x:e.clientX,y:e.clientY})}
                onMouseLeave={() => setHoveredKala(null)}
              >
                {kala.no}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Kala Detail */}
      {selectedKala && (
        <div className="ks-card" style={{
          border:`1px solid ${getCellColor(selectedKala)}40`,
          boxShadow:`0 0 30px ${getCellColor(selectedKala)}10`,
          animation:"fadeIn 0.3s ease",
        }}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
            <div>
              <h3 style={{color:getCellColor(selectedKala), fontSize:18, marginBottom:4}}>
                #{selectedKala.no} — {selectedKala.yogini}
              </h3>
              <p style={{color:"#94a3b8", fontSize:13}}>{selectedKala.bhairava}</p>
            </div>
            <button onClick={() => setSelectedKala(null)} style={{background:"none",border:"none",color:"#64748b",cursor:"pointer"}}>
              <X size={18}/>
            </button>
          </div>
          <div style={{marginTop:16, display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
            <div style={{background:"#0a0a0c", borderRadius:8, padding:12}}>
              <div style={{color:"#d4af37", fontSize:11, letterSpacing:1, marginBottom:4}}>FUNCTION</div>
              <div style={{color:"#e2e8f0", fontSize:14}}>{selectedKala.fn}</div>
            </div>
            <div style={{background:"#0a0a0c", borderRadius:8, padding:12}}>
              <div style={{color:"#6366f1", fontSize:11, letterSpacing:1, marginBottom:4}}>YOGINI MANTRA</div>
              <div style={{color:"#c4b5fd", fontSize:13, fontStyle:"italic"}}>{selectedKala.mantra}</div>
            </div>
          </div>
          <div style={{background:"#0a0a0c", borderRadius:8, padding:12, marginTop:12}}>
            <div style={{color:"#475569", fontSize:11, letterSpacing:1, marginBottom:4}}>BHAIRAVA MANTRA</div>
            <div style={{color:"#94a3b8", fontSize:13, fontStyle:"italic"}}>{selectedKala.bMantra}</div>
          </div>
        </div>
      )}

      {/* Hover Tooltip */}
      {hoveredKala && (
        <div style={{
          position:"fixed",
          left:Math.min(mousePos.x+12, (typeof window!=="undefined"?window.innerWidth:800)-320),
          top:Math.max(mousePos.y-180, 8),
          width:300, background:"rgba(10,10,12,0.96)",
          border:`1px solid ${getCellColor(hoveredKala)}`,
          borderRadius:8, padding:16, zIndex:99, pointerEvents:"none",
          boxShadow:`0 0 24px ${getCellColor(hoveredKala)}40`,
        }}>
          <div style={{color:getCellColor(hoveredKala), fontFamily:"'Cinzel', serif", fontSize:16, fontWeight:700, marginBottom:4}}>
            #{hoveredKala.no} — {hoveredKala.yogini}
          </div>
          <div style={{color:"#94a3b8", fontSize:12, marginBottom:8}}>{hoveredKala.bhairava}</div>
          <div style={{color:"#e2e8f0", fontSize:13, marginBottom:6}}>
            <span style={{color:"#d4af37"}}>Function:</span> {hoveredKala.fn}
          </div>
          <div style={{color:"#c4b5fd", fontSize:12, fontStyle:"italic", marginBottom:4}}>{hoveredKala.mantra}</div>
          <div style={{color:"#94a3b8", fontSize:11, fontStyle:"italic"}}>{hoveredKala.bMantra}</div>
        </div>
      )}
    </PageShell>
  );
}
