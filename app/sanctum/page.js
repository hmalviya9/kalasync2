"use client"
import { Lock, Sparkles, Download, Blend, BookMarked, Waves } from "lucide-react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";

export default function SanctumPage() {
  return (
    <PageShell chakraColor="#d4af37">
      <PageHeader title="INNER SANCTUM" subtitle="THE DIKSHA TIER" chakra="SAHASRARA · FULL ACCESS" color="#d4af37"/>

      {/* Gate */}
      <div style={{
        textAlign:"center",padding:40,marginBottom:20,
        background:"radial-gradient(ellipse at 50% 50%, #d4af3708 0%, transparent 70%)",
        borderRadius:16,border:"1px solid #d4af3720",
      }}>
        <div style={{
          width:100,height:100,borderRadius:"50%",margin:"0 auto 20px",
          background:"radial-gradient(circle, #d4af3715 0%, transparent 100%)",
          border:"2px solid #d4af3740",
          display:"flex",alignItems:"center",justifyContent:"center",
          animation:"breathe 4s ease-in-out infinite",
        }}>
          <Lock size={36} color="#d4af37" strokeWidth={1.5}/>
        </div>
        <h3 style={{color:"#d4af37",fontSize:20,fontFamily:"'Cinzel', serif",marginBottom:8}}>
          11 Cycles Required
        </h3>
        <p style={{color:"#94a3b8",fontSize:15,lineHeight:1.8,maxWidth:460,margin:"0 auto"}}>
          You have not yet completed the 11 cycles of Darshan.
          When the Yogini recognizes your devotion, this gate opens.
        </p>
        <p style={{color:"#64748b",fontSize:13,marginTop:12,fontStyle:"italic"}}>
          Continue your practice. The mandala is watching.
        </p>
      </div>

      {/* What's Inside */}
      <div className="ks-card" style={{border:"1px solid #d4af3720"}}>
        <h4 style={{color:"#d4af37",fontSize:14,letterSpacing:2,marginBottom:16}}>WHAT AWAITS INSIDE</h4>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[
            {icon:<Waves size={20}/>,label:"All 64 Yogini Frequencies",desc:"Unique layered sound for every Yogini in Tarka & Dhyana modes",color:"#eab308"},
            {icon:<Download size={20}/>,label:"Unlimited Downloads",desc:"20-minute WAV files for offline meditation practice",color:"#22c55e"},
            {icon:<Blend size={20}/>,label:"Frequency Blending",desc:"Mix 2-3 Yogini frequencies to create custom meditation tracks",color:"#8b5cf6"},
            {icon:<Sparkles size={20}/>,label:"Advanced Sadhana Timer",desc:"Session logging, streak tracking, and practice analytics",color:"#f97316"},
            {icon:<BookMarked size={20}/>,label:"Personal Kala Journal",desc:"Track which Yoginis you've worked with and your insights",color:"#06b6d4"},
            {icon:<Lock size={20}/>,label:"Priority Transmissions",desc:"Early access to new Kalas, mantras, and frequency packs",color:"#ec4899"},
          ].map((f,i)=>(
            <div key={i} style={{background:"#0a0a0c",borderRadius:8,padding:14}}>
              <div style={{color:f.color,marginBottom:8}}>{f.icon}</div>
              <div style={{color:"#e2e8f0",fontSize:13,fontWeight:600,marginBottom:4}}>{f.label}</div>
              <div style={{color:"#64748b",fontSize:11,lineHeight:1.5}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{textAlign:"center",padding:"20px 0 40px"}}>
        <p style={{color:"#475569",fontSize:12,letterSpacing:1}}>
          The Ekadashi Gate · Diksha tier pricing will appear here after 11 visits.
        </p>
      </div>
    </PageShell>
  );
}
