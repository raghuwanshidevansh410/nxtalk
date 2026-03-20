import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Orbs() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"-20%", left:"-10%", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle, rgba(139,92,246,.3) 0%, transparent 68%)", animation:"orbA 13s ease-in-out infinite", filter:"blur(65px)" }}/>
      <div style={{ position:"absolute", bottom:"-16%", right:"-10%", width:580, height:580, borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,.26) 0%, transparent 65%)", animation:"orbB 16s ease-in-out infinite", filter:"blur(72px)" }}/>
      <div style={{ position:"absolute", top:"40%", right:"25%", width:320, height:320, borderRadius:"50%", background:"radial-gradient(circle, rgba(236,72,153,.13) 0%, transparent 65%)", animation:"orbC 11s ease-in-out infinite", filter:"blur(50px)" }}/>
    </div>
  );
}

function GlassCard({ icon, label, value, delay, accent }) {
  return (
    <div style={{
      padding:"28px 24px", borderRadius:20, textAlign:"center",
      background:"rgba(255,255,255,.06)", backdropFilter:"blur(24px)",
      border:"1px solid rgba(255,255,255,.11)",
      animation:`cardIn .5s cubic-bezier(.16,1,.3,1) ${delay}ms both`,
      cursor:"default", transition:"transform .22s ease, box-shadow .22s ease, border-color .22s ease",
      boxShadow:"0 4px 24px rgba(0,0,0,.25)",
    }}
      onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.boxShadow=`0 18px 48px rgba(0,0,0,.35), 0 0 0 1px ${accent}44`;e.currentTarget.style.borderColor=`${accent}44`}}
      onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 4px 24px rgba(0,0,0,.25)";e.currentTarget.style.borderColor="rgba(255,255,255,.11)"}}
    >
      <div style={{ fontSize:28, marginBottom:12 }}>{icon}</div>
      <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:700, fontSize:26, color:accent, marginBottom:4, letterSpacing:"-0.02em" }}>{value}</div>
      <div style={{ fontSize:11, letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(255,255,255,.35)", fontFamily:"'JetBrains Mono',monospace" }}>{label}</div>
    </div>
  );
}

export default function HomePage() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="mesh-bg" style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"48px 24px", position:"relative", overflow:"hidden" }}>
      <style>{`
        @keyframes orbA  { 0%,100%{transform:translate(0,0) scale(1)} 35%{transform:translate(55px,-48px) scale(1.08)} 70%{transform:translate(-38px,28px) scale(0.93)} }
        @keyframes orbB  { 0%,100%{transform:translate(0,0) scale(1)} 42%{transform:translate(-52px,38px) scale(1.07)} 78%{transform:translate(34px,-32px) scale(0.95)} }
        @keyframes orbC  { 0%,100%{transform:translate(0,0) scale(1)} 55%{transform:translate(28px,44px) scale(1.1)} }
        @keyframes pageIn { 0%{opacity:0;transform:translateY(24px) scale(.97)} 65%{opacity:1;transform:translateY(-2px) scale(1.003)} 100%{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes cardIn { 0%{opacity:0;transform:translateY(20px) scale(.96)} 65%{opacity:1;transform:translateY(-2px) scale(1.005)} 100%{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes breathe { 0%,100%{transform:scale(1) rotate(-1deg);filter:drop-shadow(0 10px 28px rgba(139,92,246,.6))} 50%{transform:scale(1.07) rotate(1.5deg);filter:drop-shadow(0 18px 44px rgba(139,92,246,.85))} }
        @keyframes shimmer { 0%{background-position:-300% center} 100%{background-position:300% center} }
        @keyframes spin { to{transform:rotate(360deg)} }
        .f1{animation:fadeUp .45s cubic-bezier(.16,1,.3,1) .1s both}
        .f2{animation:fadeUp .45s cubic-bezier(.16,1,.3,1) .22s both}
        .f3{animation:fadeUp .45s cubic-bezier(.16,1,.3,1) .34s both}
        .f4{animation:fadeUp .45s cubic-bezier(.16,1,.3,1) .46s both}
        .btn-shimmer{background:linear-gradient(120deg,#a78bfa 0%,#818cf8 35%,#c476ff 65%,#a78bfa 100%);background-size:300% auto;color:#fff;font-weight:600;border:none;transition:background-position .55s ease,transform .18s ease,box-shadow .22s ease;box-shadow:0 4px 20px rgba(139,92,246,.4),inset 0 1px 0 rgba(255,255,255,.18)}
        .btn-shimmer:hover{background-position:right center;transform:translateY(-3px) scale(1.02);box-shadow:0 14px 42px rgba(139,92,246,.65),inset 0 1px 0 rgba(255,255,255,.2)}
        .btn-shimmer:active{transform:scale(.98)}
        .logout-btn{transition:all .2s}
        .logout-btn:hover{border-color:rgba(167,139,250,.5)!important;color:rgba(167,139,250,.9)!important;background:rgba(167,139,250,.07)!important;transform:translateY(-1px)}
      `}</style>

      <Orbs />

      <div style={{ position:"relative", zIndex:1, maxWidth:560, width:"100%", animation:"pageIn .6s cubic-bezier(.16,1,.3,1) both", textAlign:"center" }}>

        {/* Emoji */}
        <div className="f1" style={{ marginBottom:28 }}>
          <span style={{ fontSize:72, display:"inline-block", animation:"breathe 5s ease-in-out infinite" }}>💬</span>
        </div>

        {/* Greeting */}
        <div className="f2" style={{ marginBottom:44 }}>
          <h1 style={{
            fontFamily:"'Outfit',sans-serif", fontWeight:800,
            fontSize:"clamp(30px,5vw,46px)",
            letterSpacing:"-0.04em", lineHeight:1.1,
            color:"rgba(255,255,255,.95)", marginBottom:12,
          }}>
            Hey, {user?.firstName} 👋
          </h1>
          <p style={{ color:"rgba(255,255,255,.45)", fontSize:16, lineHeight:1.6 }}>
            Your messages are waiting.<br/>Ready to connect?
          </p>
        </div>

        {/* Stat cards */}
        <div className="f3" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:44 }}>
          <GlassCard icon="💬" label="Chats"  value="6" delay={380} accent="#a78bfa" />
          <GlassCard icon="🟢" label="Online" value="3" delay={450} accent="#34d399" />
          <GlassCard icon="✉️" label="Unread" value="2" delay={520} accent="#f472b6" />
        </div>

        {/* CTAs */}
        <div className="f4" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:14 }}>
          <button
            onClick={()=>navigate("/chat")}
            className="btn-shimmer"
            style={{ padding:"16px 48px", borderRadius:16, fontSize:16, cursor:"pointer", fontFamily:"'Outfit',sans-serif", letterSpacing:"-0.01em" }}
          >
            Open Messages →
          </button>

          <button
            onClick={()=>{logout();navigate("/login");}}
            className="logout-btn"
            style={{
              padding:"12px 28px", borderRadius:12, fontFamily:"inherit",
              background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.1)",
              color:"rgba(255,255,255,.4)", fontSize:14, cursor:"pointer",
            }}
          >Logout</button>
        </div>
      </div>
    </div>
  );
}