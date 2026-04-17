"use client"
import { Moon, Sun, Zap } from "lucide-react";
import PageShell from "../../components/PageShell";
import PageHeader from "../../components/PageHeader";

const S = (props) => <span {...props}/>;

export default function ProtocolPage() {
  return (
    <PageShell chakraColor="#06b6d4">
      <PageHeader title="MANTRA SIDDHI" subtitle="THE PATH OF ACTIVATION" chakra="VISHUDDHA · KNOWLEDGE" color="#06b6d4"/>

      {/* Foundation */}
      <div className="ks-card" style={{border:"1px solid #d4af3730"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:"#d4af37"}}/>
          <S style={{color:"#d4af37",fontSize:13,letterSpacing:2,fontFamily:"'Cinzel', serif",fontWeight:600}}>FOUNDATION — BEFORE YOU BEGIN</S>
        </div>
        <div style={{color:"#c8c8d0",fontSize:14,lineHeight:1.9}}>
          <p style={{marginBottom:10}}>Mantra Siddhi is the state where the mantra becomes alive within you — it is no longer something you repeat, it repeats itself. This requires sustained, disciplined practice over a defined period called a <S style={{color:"#d4af37"}}>Purashcharana</S>.</p>
          <p style={{marginBottom:10}}>Select your Kala from the Mandala. Your activated Yogini and her Bhairava form a pair — but they are practiced in <S style={{color:"#f59e0b"}}>separate periods</S>, never mixed in the same sitting.</p>
          <p style={{marginBottom:10}}>Each protocol uses the 20-minute frequency track as a sonic foundation. Download the appropriate track from the Sadhana page and play it during your entire session.</p>
          <p>Commit to a minimum of <S style={{color:"#22c55e"}}>40 consecutive days</S> (one Mandala cycle). A break in continuity resets the count.</p>
        </div>
      </div>

      {/* Phase 1: Bhairava */}
      <div className="ks-card" style={{background:"linear-gradient(135deg,#0f0a1a 0%,#0f0f14 100%)",border:"1px solid #6366f140"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <Moon size={16} color="#6366f1"/>
          <S style={{color:"#6366f1",fontSize:13,letterSpacing:2,fontFamily:"'Cinzel', serif",fontWeight:600}}>PHASE 1 — BHAIRAVA SADHANA</S>
        </div>
        <div style={{display:"grid",gap:2,background:"#0a0a0c",borderRadius:8,overflow:"hidden",marginBottom:14}}>
          {[["WHEN","Brahma Muhurta (3:30–5:00 AM) or after sunset"],["DURATION","40 days minimum, unbroken"],["FREQUENCY",'Play "Bhairava Stillness — 432Hz" for 20 minutes'],["DIRECTION","Face North or East"],["POSTURE","Padmasana or Siddhasana. Spine erect. Eyes closed."]].map(([l,v],i)=>(
            <div key={i} style={{display:"flex",gap:12,padding:"10px 14px",background:i%2===0?"#0e0e16":"#0a0a0c"}}>
              <S style={{color:"#475569",fontSize:11,letterSpacing:1,minWidth:85,flexShrink:0}}>{l}</S>
              <S style={{color:"#818cf8",fontSize:12}}>{v}</S>
            </div>
          ))}
        </div>
        <div style={{color:"#c8c8d0",fontSize:14,lineHeight:1.9}}>
          <p style={{color:"#6366f1",fontFamily:"'Cinzel', serif",fontSize:14,marginBottom:10}}>Step-by-Step:</p>
          {[
            ["Preparation (2 min)","Sit in stillness. Light a ghee lamp or incense. Set intention: \"I invoke the Bhairava to anchor my consciousness.\""],
            ["Pranayama (3 min)","10 rounds of Nadi Shodhana. Inhale left 4 counts, hold 4, exhale right 4. Reverse. Purifies the nadis."],
            ["Start the Sound","Begin the Bhairava Stillness track (432Hz). Let the drone fill the space. 30 seconds of just listening."],
            ["Bhairava Mantra Japa (15 min)","Chant with a Rudraksha mala (108 beads). First mala: aloud. Second: whisper (Upanshu). Third: silent (Manasik). The progression moves mantra from throat → mind → heart."],
            ["Dissolution (2 min)","Stop chanting. Sit in the vibration. Let the 432Hz carry you. Observe what arises — this is the Bhairava's teaching."],
            ["Seal the Practice","Palms over heart. Mentally recite the mantra 3 times. Bow."],
          ].map(([title,desc],i)=>(
            <p key={i} style={{marginBottom:8}}><S style={{color:"#d4af37"}}>{i+1}.</S> <S style={{color:"#e2e8f0"}}>{title}</S> — {desc}</p>
          ))}
        </div>
        <div style={{marginTop:14,background:"#6366f110",border:"1px solid #6366f120",borderRadius:8,padding:12}}>
          <p style={{color:"#818cf8",fontSize:13,fontStyle:"italic",lineHeight:1.7}}>
            Bhairava is the anchor — Shiva as pure awareness. This phase builds the container. Without the container, the Yogini's shakti has nowhere to rest.
          </p>
        </div>
      </div>

      {/* Transition */}
      <div style={{textAlign:"center",padding:"12px 0"}}>
        <div style={{color:"#475569",fontSize:11,letterSpacing:3}}>— AFTER 40 DAYS, TRANSITION TO —</div>
        <div style={{width:1,height:24,background:"#2a2a3e",margin:"8px auto"}}/>
      </div>

      {/* Phase 2: Yogini */}
      <div className="ks-card" style={{background:"linear-gradient(135deg,#1a0a1e 0%,#0f0f14 100%)",border:"1px solid #c084fc30"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <Sun size={16} color="#c084fc"/>
          <S style={{color:"#c084fc",fontSize:13,letterSpacing:2,fontFamily:"'Cinzel', serif",fontWeight:600}}>PHASE 2 — YOGINI SADHANA</S>
        </div>
        <div style={{display:"grid",gap:2,background:"#0a0a0c",borderRadius:8,overflow:"hidden",marginBottom:14}}>
          {[["WHEN","Sunrise (6:00–7:30 AM) or midday"],["DURATION","40 days minimum (begins after Bhairava completes)"],["FREQUENCY",'Play "Yogini Flow — 528Hz" for 20 minutes'],["DIRECTION","Face East"],["POSTURE","Padmasana or seated. Spine erect. Eyes half-open, soft gaze."]].map(([l,v],i)=>(
            <div key={i} style={{display:"flex",gap:12,padding:"10px 14px",background:i%2===0?"#0e0e16":"#0a0a0c"}}>
              <S style={{color:"#475569",fontSize:11,letterSpacing:1,minWidth:85,flexShrink:0}}>{l}</S>
              <S style={{color:"#d8b4fe",fontSize:12}}>{v}</S>
            </div>
          ))}
        </div>
        <div style={{color:"#c8c8d0",fontSize:14,lineHeight:1.9}}>
          <p style={{color:"#c084fc",fontFamily:"'Cinzel', serif",fontSize:14,marginBottom:10}}>Step-by-Step:</p>
          {[
            ["Invocation (2 min)","Sit with awareness in the heart center. Offer a mental flower to the Yogini. State your Sankalpa (intention)."],
            ["Breath of Fire (2 min)","Kapalabhati — 30 rapid exhalations, hold 15 seconds. Repeat 3 rounds. Ignites the Shakti channel."],
            ["Start the Sound","Begin the Yogini Flow track (528Hz). Feel it in your chest. Let it synchronize with your heartbeat."],
            ["Yogini Mantra Japa (15 min)","Crystal or Tulsi mala. First: whisper. Second: aloud — let it become song. Third: silent, visualize the Yogini's name as golden light at Ajna chakra."],
            ["Shakti Meditation (3 min)","Place awareness at base of spine. With each breath, feel energy rising from Muladhara to Sahasrara. Don't force — observe."],
            ["Seal the Practice","Touch the earth (Bhumi Sparsha mudra). Mentally say \"Swaha\" three times. Bow."],
          ].map(([title,desc],i)=>(
            <p key={i} style={{marginBottom:8}}><S style={{color:"#d4af37"}}>{i+1}.</S> <S style={{color:"#e2e8f0"}}>{title}</S> — {desc}</p>
          ))}
        </div>
        <div style={{marginTop:14,background:"#c084fc10",border:"1px solid #c084fc20",borderRadius:8,padding:12}}>
          <p style={{color:"#d8b4fe",fontSize:13,fontStyle:"italic",lineHeight:1.7}}>
            Yogini is the power — Shakti as creative intelligence. The mantra will begin to "speak itself" — this is the first sign of Siddhi.
          </p>
        </div>
      </div>

      {/* Phase 3: Integration */}
      <div className="ks-card" style={{background:"linear-gradient(135deg,#0a1a18 0%,#0f0f14 100%)",border:"1px solid #2dd4bf30"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
          <Zap size={16} color="#2dd4bf"/>
          <S style={{color:"#2dd4bf",fontSize:13,letterSpacing:2,fontFamily:"'Cinzel', serif",fontWeight:600}}>PHASE 3 — SIDDHA INTEGRATION</S>
        </div>
        <div style={{display:"grid",gap:2,background:"#0a0a0c",borderRadius:8,overflow:"hidden",marginBottom:14}}>
          {[["WHEN","Any time of day"],["DURATION","Ongoing. After both 40-day phases complete."],["FREQUENCY",'Play "Siddha Integration — 174Hz" for 20 minutes'],["DIRECTION","No fixed direction. You are the center."],["POSTURE","Any position. Even walking or lying down."]].map(([l,v],i)=>(
            <div key={i} style={{display:"flex",gap:12,padding:"10px 14px",background:i%2===0?"#0e0e16":"#0a0a0c"}}>
              <S style={{color:"#475569",fontSize:11,letterSpacing:1,minWidth:85,flexShrink:0}}>{l}</S>
              <S style={{color:"#5eead4",fontSize:12}}>{v}</S>
            </div>
          ))}
        </div>
        <div style={{color:"#c8c8d0",fontSize:14,lineHeight:1.9}}>
          <p style={{color:"#2dd4bf",fontFamily:"'Cinzel', serif",fontSize:14,marginBottom:10}}>Step-by-Step:</p>
          {[
            ["Start the Sound","Play the 174Hz track. Sit or lie down. Close your eyes."],
            ["Recall Both Mantras","Let Bhairava mantra arise in left channel. Yogini in right. Don't chant — witness them. If they merge, allow it."],
            ["The Witness Practice (15 min)","Drop mantras entirely. Rest as the one who was listening. Not the doer, not the knower — pure awareness watching itself."],
            ["Micro-Awareness Pulses","Every 3 minutes: \"Am I still witnessing, or have I become the thought?\" Each gentle return strengthens the Witness."],
            ["Closing","Remain still 2 minutes after the track ends. Slowly open your eyes. Feel the boundary between inner and outer dissolve."],
          ].map(([title,desc],i)=>(
            <p key={i} style={{marginBottom:8}}><S style={{color:"#d4af37"}}>{i+1}.</S> <S style={{color:"#e2e8f0"}}>{title}</S> — {desc}</p>
          ))}
        </div>
        <div style={{marginTop:14,background:"#2dd4bf10",border:"1px solid #2dd4bf20",borderRadius:8,padding:12}}>
          <p style={{color:"#5eead4",fontSize:13,fontStyle:"italic",lineHeight:1.7}}>
            The Siddha does not practice — the Siddha is what remains when practice dissolves.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="ks-card">
        <S style={{color:"#d4af37",fontSize:13,letterSpacing:2,fontFamily:"'Cinzel', serif",fontWeight:600}}>COMPLETE TIMELINE</S>
        <div style={{marginTop:14}}>
          {[
            {day:"Day 1–40",phase:"Bhairava Sadhana",time:"Brahma Muhurta / Evening",freq:"432Hz",color:"#6366f1"},
            {day:"Day 41–80",phase:"Yogini Sadhana",time:"Sunrise / Midday",freq:"528Hz",color:"#c084fc"},
            {day:"Day 81+",phase:"Siddha Integration",time:"Any time",freq:"174Hz",color:"#2dd4bf"},
          ].map((r,i)=>(
            <div key={i} style={{display:"grid",gridTemplateColumns:"90px 1fr 1fr 70px",gap:8,padding:"12px 0",borderBottom:i<2?"1px solid #1e1e2e":"none",alignItems:"center"}}>
              <S style={{color:r.color,fontSize:13,fontWeight:600}}>{r.day}</S>
              <S style={{color:"#e2e8f0",fontSize:13}}>{r.phase}</S>
              <S style={{color:"#94a3b8",fontSize:11}}>{r.time}</S>
              <S style={{color:r.color,fontSize:12,textAlign:"right"}}>{r.freq}</S>
            </div>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div className="ks-card" style={{border:"1px solid #ef444420"}}>
        <S style={{color:"#ef4444",fontSize:13,letterSpacing:2,fontFamily:"'Cinzel', serif",fontWeight:600}}>ESSENTIAL RULES</S>
        <div style={{marginTop:12,color:"#c8c8d0",fontSize:13,lineHeight:1.9}}>
          {[
            "Never mix Bhairava and Yogini mantras in the same sitting. Different energy channels, different times.",
            "Maintain the same sitting time each day. Circadian rhythm amplifies the mantra's effect.",
            "Do not share your mantra during the 40-day cycle. The mantra is accumulating charge.",
            "If you miss a day, restart the 40-day count. Siddhi requires completion.",
            "Keep a journal. One line after each session. Patterns emerge by day 20.",
            "Minimize tamasic food (heavy, processed, stale) during sadhana. The mantra works on subtle channels.",
            "Download tracks for offline practice. Consistency matters more than environment.",
          ].map((rule,i)=>(
            <p key={i} style={{marginBottom:8}}><S style={{color:"#ef4444"}}>{i+1}.</S> {rule}</p>
          ))}
        </div>
      </div>

      <div style={{textAlign:"center",padding:"20px 0 40px",color:"#2a2a3e",fontSize:11,letterSpacing:2}}>
        ॐ KALA-SYNC · THE 64-BIT AVATAR ॐ
      </div>
    </PageShell>
  );
}
