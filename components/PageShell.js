"use client"

export default function PageShell({ chakraColor = "#d4af37", children }) {
  return (
    <div
      className="page-shell"
      style={{
        minHeight:"100vh",
        paddingBottom:100,
        background:`radial-gradient(ellipse at 50% 0%, ${chakraColor}08 0%, transparent 50%), #0a0a0c`,
        animation:"pageFade 0.6s ease",
      }}
    >
      <div style={{maxWidth:800, margin:"0 auto", padding:"24px 16px"}}>
        {children}
      </div>
    </div>
  );
}
