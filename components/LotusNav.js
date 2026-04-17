"use client"
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Eye, Grid3X3, Headphones, Timer, BookOpen, User, Lock } from "lucide-react";

const NAV_ITEMS = [
  { path:"/", label:"Observer", shortLabel:"ॐ", icon: Eye, chakra:"Muladhara", color:"#ef4444", glowColor:"#ef444460" },
  { path:"/mandala", label:"Mandala", shortLabel:"Sri", icon: Grid3X3, chakra:"Svadhisthana", color:"#f97316", glowColor:"#f9731660" },
  { path:"/vibe", label:"Vibe", shortLabel:"Nad", icon: Headphones, chakra:"Manipura", color:"#eab308", glowColor:"#eab30860" },
  { path:"/sadhana", label:"Sadhana", shortLabel:"Tap", icon: Timer, chakra:"Anahata", color:"#22c55e", glowColor:"#22c55e60" },
  { path:"/protocol", label:"Protocol", shortLabel:"Vid", icon: BookOpen, chakra:"Vishuddha", color:"#06b6d4", glowColor:"#06b6d460" },
  { path:"/account", label:"Self", shortLabel:"Atm", icon: User, chakra:"Ajna", color:"#8b5cf6", glowColor:"#8b5cf660" },
  { path:"/sanctum", label:"Sanctum", shortLabel:"OM", icon: Lock, chakra:"Sahasrara", color:"#d4af37", glowColor:"#d4af3760" },
];

export default function LotusNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  const navigate = (path) => {
    setOpen(false);
    router.push(path);
  };

  const activeIndex = NAV_ITEMS.findIndex(item => item.path === pathname);
  const activeItem = NAV_ITEMS[activeIndex] || NAV_ITEMS[0];

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position:"fixed", inset:0, zIndex:998,
            background:"rgba(5,5,7,0.85)",
            backdropFilter:"blur(8px)",
            animation:"fadeIn 0.3s ease",
          }}
        />
      )}

      {/* Petal Ring */}
      {open && (
        <div style={{
          position:"fixed", bottom:90, left:"50%", transform:"translateX(-50%)",
          zIndex:999, width:0, height:0,
        }}>
          {NAV_ITEMS.map((item, i) => {
            const total = NAV_ITEMS.length;
            // Semicircle: -90° (left) to +90° (right), spreading upward
            const angleRange = 160;
            const startAngle = -angleRange / 2;
            const angle = startAngle + (i / (total - 1)) * angleRange;
            const rad = (angle - 90) * Math.PI / 180;
            const radius = 140;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            const isActive = item.path === pathname;
            const Icon = item.icon;

            return (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  position:"absolute",
                  left: x, top: y,
                  transform:"translate(-50%, -50%)",
                  animation:`petalIn 0.4s ease ${i * 0.05}s both`,
                  cursor:"pointer",
                }}
              >
                {/* Petal shape */}
                <div style={{
                  width: isActive ? 64 : 56,
                  height: isActive ? 64 : 56,
                  borderRadius:"50%",
                  background: isActive
                    ? `radial-gradient(circle, ${item.color}30 0%, ${item.color}10 100%)`
                    : "rgba(15,15,20,0.9)",
                  border: `2px solid ${isActive ? item.color : "#2a2a3e"}`,
                  display:"flex", flexDirection:"column",
                  alignItems:"center", justifyContent:"center",
                  boxShadow: isActive ? `0 0 20px ${item.glowColor}, 0 0 40px ${item.glowColor}` : "0 4px 20px rgba(0,0,0,0.5)",
                  transition:"all 0.3s ease",
                }}>
                  <Icon size={isActive ? 20 : 16} color={isActive ? item.color : "#64748b"} strokeWidth={isActive ? 2.5 : 1.5}/>
                  <span style={{
                    fontSize:8, marginTop:2, letterSpacing:1,
                    color: isActive ? item.color : "#475569",
                    fontFamily:"'Cinzel', serif",
                  }}>
                    {item.shortLabel}
                  </span>
                </div>
                {/* Label */}
                <div style={{
                  textAlign:"center", marginTop:4,
                  fontSize:9, letterSpacing:1,
                  color: isActive ? item.color : "#64748b",
                  fontFamily:"'Cinzel', serif",
                  whiteSpace:"nowrap",
                }}>
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Center Lotus Button */}
      <div style={{
        position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)",
        zIndex:1000,
      }}>
        <button
          onClick={() => setOpen(!open)}
          style={{
            width:60, height:60, borderRadius:"50%",
            background: open
              ? "linear-gradient(135deg, #d4af37 0%, #b8860b 100%)"
              : `radial-gradient(circle, ${activeItem.color}20 0%, #0f0f14 100%)`,
            border: open ? "2px solid #d4af37" : `2px solid ${activeItem.color}60`,
            cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            boxShadow: open
              ? "0 0 30px #d4af3740, 0 0 60px #d4af3720"
              : `0 0 20px ${activeItem.glowColor}, 0 4px 20px rgba(0,0,0,0.5)`,
            transition:"all 0.4s ease",
            position:"relative",
          }}
        >
          {/* Rotating ring */}
          <div style={{
            position:"absolute", inset:-4,
            borderRadius:"50%",
            border:"1px solid transparent",
            borderTopColor: open ? "#d4af3750" : `${activeItem.color}30`,
            animation:"spin 8s linear infinite",
          }}/>
          <span style={{
            fontSize: open ? 22 : 20,
            color: open ? "#0a0a0c" : activeItem.color,
            fontFamily:"serif",
            transition:"all 0.3s ease",
            lineHeight:1,
          }}>
            ॐ
          </span>
        </button>

        {/* Current page indicator */}
        {!open && (
          <div style={{
            textAlign:"center", marginTop:4,
            fontSize:8, letterSpacing:2,
            color: activeItem.color,
            fontFamily:"'Cinzel', serif",
            opacity:0.7,
          }}>
            {activeItem.label.toUpperCase()}
          </div>
        )}
      </div>

      <style>{`
        @keyframes petalIn {
          from { opacity:0; transform:translate(-50%, -50%) scale(0.3); }
          to { opacity:1; transform:translate(-50%, -50%) scale(1); }
        }
        @keyframes spin {
          to { transform:rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity:0; }
          to { opacity:1; }
        }
      `}</style>
    </>
  );
}
