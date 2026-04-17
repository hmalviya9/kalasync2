"use client"

export default function PageHeader({ title, subtitle, chakra, color = "#d4af37" }) {
  return (
    <div style={{textAlign:"center", marginBottom:32, paddingTop:8}}>
      <div style={{
        fontSize:9, letterSpacing:4, color: `${color}80`,
        fontFamily:"'JetBrains Mono', monospace", marginBottom:8
      }}>
        {chakra}
      </div>
      <h1 style={{
        fontSize:24, fontWeight:700, letterSpacing:6,
        background:`linear-gradient(135deg, ${color} 0%, #6366f1 100%)`,
        WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        fontFamily:"'Cinzel', serif", marginBottom:6,
      }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{color:"#475569", fontSize:12, letterSpacing:2, fontFamily:"'Cinzel', serif"}}>
          {subtitle}
        </p>
      )}
      <div style={{
        width:60, height:1, margin:"14px auto 0",
        background:`linear-gradient(90deg, transparent, ${color}, transparent)`,
      }}/>
    </div>
  );
}
