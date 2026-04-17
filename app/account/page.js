"use client"
import { User, Eye, Flame } from "lucide-react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";

export default function AccountPage() {
  return (
    <PageShell chakraColor="#8b5cf6">
      <PageHeader title="SELF" subtitle="YOUR JOURNEY WITHIN THE MANDALA" chakra="AJNA · SELF-AWARENESS" color="#8b5cf6"/>

      <div className="ks-card" style={{textAlign:"center",border:"1px solid #8b5cf630"}}>
        <div style={{
          width:80,height:80,borderRadius:"50%",margin:"0 auto 16px",
          background:"radial-gradient(circle, #8b5cf620 0%, #8b5cf608 100%)",
          border:"2px solid #8b5cf640",
          display:"flex",alignItems:"center",justifyContent:"center",
        }}>
          <User size={32} color="#8b5cf6" strokeWidth={1.5}/>
        </div>
        <h3 style={{color:"#8b5cf6",fontSize:18,marginBottom:8}}>The Witness Awaits</h3>
        <p style={{color:"#94a3b8",fontSize:14,lineHeight:1.8,maxWidth:420,margin:"0 auto 20px"}}>
          After your 11th visit, this space opens. Your Kala journal, session history, subscribed Yogini frequencies, and personal practice timeline will live here.
        </p>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginTop:20}}>
          {[
            {icon:<Eye size={20}/>,label:"Visits",value:"—",color:"#8b5cf6"},
            {icon:<Flame size={20}/>,label:"Streak",value:"—",color:"#f59e0b"},
            {icon:<User size={20}/>,label:"Status",value:"Darshan",color:"#22c55e"},
          ].map((s,i)=>(
            <div key={i} style={{background:"#0a0a0c",borderRadius:8,padding:14,textAlign:"center"}}>
              <div style={{color:s.color,marginBottom:6,display:"flex",justifyContent:"center"}}>{s.icon}</div>
              <div style={{color:"#e2e8f0",fontSize:18,fontFamily:"'JetBrains Mono',monospace"}}>{s.value}</div>
              <div style={{color:"#475569",fontSize:10,letterSpacing:1,marginTop:4}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="ks-card" style={{textAlign:"center"}}>
        <p style={{color:"#64748b",fontSize:13,lineHeight:1.8}}>
          Authentication and billing integration coming soon. This page will house Supabase auth, Stripe subscriptions, visit tracking, and your personal Kala journal.
        </p>
      </div>
    </PageShell>
  );
}
