import { useState } from "react";

const C = {
  saffron: "#FF6B00",
  saffronLight: "#FF8C3A",
  saffronGlow: "rgba(255,107,0,0.15)",
  green: "#00C853",
  greenGlow: "rgba(0,200,83,0.15)",
  navy: "#0A0F1E",
  navyMid: "#111827",
  navyLight: "#1C2537",
  navyCard: "#161D2E",
  white: "#FFFFFF",
  offWhite: "#F4F1EC",
  gold: "#FFB300",
  teal: "#00BCD4",
  red: "#FF3D57",
  gray: "#6B7280",
  grayLight: "#E5E7EB",
  textMuted: "rgba(255,255,255,0.45)",
  textSub: "rgba(255,255,255,0.65)",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  :root{--saffron:${C.saffron};--navy:${C.navy};}
  body{font-family:'Plus Jakarta Sans',sans-serif;background:#0A0F1E;}
  .hindi{font-family:'Tiro Devanagari Hindi',serif;}

  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
  @keyframes livePulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(255,61,87,0.7)}70%{transform:scale(1.05);box-shadow:0 0 0 8px rgba(255,61,87,0)}}
  @keyframes scanLine{0%{top:0}100%{top:100%}}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}

  .fu{animation:fadeUp 0.4s ease both}
  .fu1{animation:fadeUp 0.4s 0.1s ease both}
  .fu2{animation:fadeUp 0.4s 0.2s ease both}
  .fu3{animation:fadeUp 0.4s 0.3s ease both}
  .fu4{animation:fadeUp 0.4s 0.4s ease both}

  .card{background:${C.navyCard};border-radius:16px;border:1px solid rgba(255,255,255,0.06);}
  .card-hover{transition:all 0.2s;cursor:pointer;}
  .card-hover:hover{transform:translateY(-2px);border-color:rgba(255,107,0,0.3);box-shadow:0 8px 32px rgba(255,107,0,0.1);}

  .btn{border:none;cursor:pointer;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;transition:all 0.2s;border-radius:12px;}
  .btn-primary{background:${C.saffron};color:white;padding:12px 24px;font-size:14px;}
  .btn-primary:hover{background:${C.saffronLight};transform:translateY(-1px);box-shadow:0 4px 20px rgba(255,107,0,0.4);}
  .btn-ghost{background:rgba(255,255,255,0.07);color:white;padding:10px 18px;font-size:13px;border:1px solid rgba(255,255,255,0.1);}
  .btn-ghost:hover{background:rgba(255,255,255,0.12);}

  .tag{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:100px;font-size:11px;font-weight:700;}
  .tag-saffron{background:rgba(255,107,0,0.15);color:${C.saffron};}
  .tag-green{background:rgba(0,200,83,0.15);color:${C.green};}
  .tag-red{background:rgba(255,61,87,0.15);color:${C.red};}
  .tag-teal{background:rgba(0,188,212,0.15);color:${C.teal};}
  .tag-gold{background:rgba(255,179,0,0.15);color:${C.gold};}

  .input{width:100%;padding:12px 16px;border:1.5px solid rgba(255,255,255,0.1);border-radius:12px;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;color:white;outline:none;transition:border-color 0.2s;background:rgba(255,255,255,0.05);}
  .input:focus{border-color:${C.saffron};}
  .input::placeholder{color:rgba(255,255,255,0.3);}

  .progress{height:6px;background:rgba(255,255,255,0.08);border-radius:100px;overflow:hidden;}
  .progress-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,${C.saffron},${C.gold});}

  .scroll{overflow-y:auto;scrollbar-width:thin;scrollbar-color:${C.saffron} transparent;}
  .scroll::-webkit-scrollbar{width:3px;}
  .scroll::-webkit-scrollbar-thumb{background:${C.saffron};border-radius:4px;}

  .live-dot{width:8px;height:8px;background:${C.red};border-radius:50%;animation:livePulse 1.5s infinite;}

  .verified{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;background:${C.teal};border-radius:50%;flex-shrink:0;}

  .bottom-nav{position:absolute;bottom:0;left:0;right:0;background:${C.navyCard};border-top:1px solid rgba(255,255,255,0.06);display:flex;padding:8px 0 12px;z-index:50;}
  .bnav-tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;transition:all 0.2s;}
  .bnav-label{font-size:10px;font-weight:600;color:${C.gray};}
  .bnav-tab.active .bnav-label{color:${C.saffron};}

  .page-selector{position:fixed;top:0;left:0;right:0;background:rgba(5,8,16,0.95);backdrop-filter:blur(12px);padding:10px 16px;display:flex;gap:6px;overflow-x:auto;z-index:999;border-bottom:1px solid rgba(255,255,255,0.06);}
  .page-selector::-webkit-scrollbar{display:none;}
  .ps-btn{padding:6px 14px;border-radius:8px;border:none;font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;font-family:'Plus Jakarta Sans',sans-serif;transition:all 0.2s;}

  .phone{width:375px;background:${C.navy};border-radius:44px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,0.7),0 0 0 8px #1a1a2e,0 0 0 10px rgba(255,255,255,0.05);position:relative;height:780px;display:flex;flex-direction:column;}
  .phone-notch{background:#000;height:28px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px;flex-shrink:0;}
  .phone-pill{width:90px;height:5px;background:#222;border-radius:100px;}
  .phone-screen{flex:1;overflow:hidden;position:relative;}
  .screen-content{height:100%;overflow-y:auto;scrollbar-width:none;}
  .screen-content::-webkit-scrollbar{display:none;}
`;

// ICONS
const I = ({ n, s = 20, c = "currentColor" }) => {
  const icons = {
    home: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    alert: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    live: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>,
    crown: <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><path d="M2 20h20l-3-14-5 8-2-10-2 10-5-8-3 14z"/></svg>,
    user: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    camera: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>,
    chart: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    location: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    check: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    bell: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
    arrow: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    plus: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    thumb: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>,
    star: <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    shield: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    msg: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    users: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
    trend: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    lock: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>,
    money: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
    poll: <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="8" x2="14" y2="8"/><line x1="7" y1="16" x2="11" y2="16"/></svg>,
  };
  return icons[n] || null;
};

// Logo
const Logo = ({ size = 20 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ width: size + 8, height: size + 8, borderRadius: 8, background: `linear-gradient(135deg, ${C.saffron}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <I n="users" s={size - 2} c="white" />
    </div>
    <span style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 800, fontSize: size, color: "white", letterSpacing: -0.5 }}>
      Jan<span style={{ color: C.saffron }}>Setu</span>
    </span>
  </div>
);

// ── SCREENS ─────────────────────────────────────────────────────────────────

const Landing = ({ go }) => (
  <div style={{ minHeight: "100%", background: `linear-gradient(160deg, ${C.navy} 0%, #0f1729 60%, #1a0a00 100%)`, padding: "0 0 32px" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 30% 20%, rgba(255,107,0,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,179,0,0.08) 0%, transparent 40%)`, pointerEvents: "none" }} />
    <div style={{ position: "relative", padding: "24px 20px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
        <Logo size={18} />
        <button className="btn btn-ghost" style={{ fontSize: 12, padding: "7px 14px" }} onClick={() => go("register")}>Login</button>
      </div>

      <div className="fu" style={{ marginBottom: 32 }}>
        <div className="tag tag-saffron fu" style={{ marginBottom: 16 }}>🇮🇳 Built for Indian Democracy</div>
        <h1 style={{ fontSize: 34, fontWeight: 800, color: "white", lineHeight: 1.15, marginBottom: 16, letterSpacing: -1 }}>
          Know your<br /><span style={{ color: C.saffron }}>constituency</span><br />before your<br />competitor does.
        </h1>
        <p style={{ color: C.textSub, fontSize: 14, lineHeight: 1.7, marginBottom: 28 }}>
          India's first political intelligence platform — connecting leaders and citizens with real data, hyper-local live sessions, and civic accountability.
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-primary" style={{ flex: 1, padding: "13px 0" }} onClick={() => go("register")}>I'm a Citizen</button>
          <button className="btn btn-ghost" style={{ flex: 1, padding: "13px 0" }} onClick={() => go("leader-login")}>I'm a Leader</button>
        </div>
      </div>

      <div className="fu1" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 28 }}>
        {[["900M+", "Voters"], ["4000+", "Leaders"], ["100%", "Verified"]].map(([n, l]) => (
          <div key={l} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "16px 10px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.saffron, fontFamily: "'Plus Jakarta Sans'" }}>{n}</div>
            <div style={{ fontSize: 10, color: C.textMuted, fontWeight: 600, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {[
        { icon: "live", title: "Hyper-Local Live", desc: "Go live for one specific village. Only verified locals can join.", c: C.red },
        { icon: "chart", title: "Constituency Intelligence", desc: "Real-time area data, sentiment analysis, manifesto builder.", c: C.teal },
        { icon: "camera", title: "One-Tap Reporting", desc: "Photo → category → post. Problem reaches leader in seconds.", c: C.saffron },
      ].map((f, i) => (
        <div key={i} className={`card fu${i + 2}`} style={{ padding: 16, marginBottom: 10, display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: f.c + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <I n={f.icon} s={20} c={f.c} />
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{f.title}</div>
            <div style={{ color: C.textMuted, fontSize: 12, lineHeight: 1.5 }}>{f.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Register = ({ go }) => {
  const [step, setStep] = useState(1);
  return (
    <div style={{ minHeight: "100%", background: C.navy }}>
      <div style={{ background: `linear-gradient(135deg, ${C.navyMid}, #1a0f00)`, padding: "24px 20px 36px" }}>
        <button onClick={() => go("landing")} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, color: "white", padding: "6px 12px", fontSize: 12, cursor: "pointer", marginBottom: 20 }}>← Back</button>
        <Logo size={16} />
        <div style={{ color: "white", fontSize: 22, fontWeight: 800, marginTop: 16, marginBottom: 4 }}>Create Account</div>
        <div style={{ color: C.textMuted, fontSize: 13 }}>Join India's political revolution</div>
        <div style={{ display: "flex", gap: 6, marginTop: 20 }}>
          {[1, 2, 3].map(s => <div key={s} style={{ height: 3, flex: 1, borderRadius: 4, background: s <= step ? C.saffron : "rgba(255,255,255,0.1)", transition: "all 0.3s" }} />)}
        </div>
      </div>

      <div style={{ padding: "0 20px", marginTop: -16 }}>
        <div className="card" style={{ padding: 22 }}>
          {step === 1 && (
            <div className="fu">
              <div style={{ color: "white", fontWeight: 800, fontSize: 16, marginBottom: 6 }}>Who are you?</div>
              <div style={{ color: C.textMuted, fontSize: 13, marginBottom: 20 }}>Choose your role on JanSetu</div>
              {[
                { id: "citizen", label: "Citizen", desc: "Follow leaders, report problems, vote on issues", icon: "user", badge: "Free", bc: C.green },
                { id: "leader", label: "Leader / Politician", desc: "Constituency data, live sessions, manifesto tools", icon: "crown", badge: "Premium", bc: C.saffron },
              ].map(r => (
                <div key={r.id} onClick={() => setStep(2)} style={{ border: `1.5px solid rgba(255,255,255,0.08)`, borderRadius: 14, padding: 16, marginBottom: 10, cursor: "pointer", transition: "all 0.2s", background: "rgba(255,255,255,0.03)" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = C.saffron}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: `${C.saffron}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <I n={r.icon} s={16} c={C.saffron} />
                      </div>
                      <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>{r.label}</span>
                    </div>
                    <span className="tag" style={{ background: r.bc + "18", color: r.bc }}>{r.badge}</span>
                  </div>
                  <div style={{ color: C.textMuted, fontSize: 12, paddingLeft: 46 }}>{r.desc}</div>
                </div>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="fu">
              <div style={{ color: "white", fontWeight: 800, fontSize: 16, marginBottom: 20 }}>Your Details</div>
              {["Full Name", "Phone Number", "Email Address", "Password"].map(f => (
                <div key={f} style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.textSub, marginBottom: 6 }}>{f}</div>
                  <input className="input" placeholder={`Enter ${f.toLowerCase()}`} type={f === "Password" ? "password" : "text"} />
                </div>
              ))}
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={() => setStep(3)}>Continue</button>
            </div>
          )}
          {step === 3 && (
            <div className="fu" style={{ textAlign: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: `${C.teal}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <I n="shield" s={28} c={C.teal} />
              </div>
              <div style={{ color: "white", fontWeight: 800, fontSize: 16, marginBottom: 8 }}>Verify with DigiLocker</div>
              <div style={{ color: C.textMuted, fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>Link your DigiLocker to get verified, unlock your area, and get the blue tick</div>
              {["Real identity — no fake accounts", "Auto-detected home area", "Verified tick on profile", "Trusted by leaders"].map(b => (
                <div key={b} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, textAlign: "left" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: C.teal, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <I n="check" s={10} c="white" />
                  </div>
                  <span style={{ color: C.textSub, fontSize: 13 }}>{b}</span>
                </div>
              ))}
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 16 }} onClick={() => go("home")}>🔐 Connect DigiLocker</button>
              <button className="btn btn-ghost" style={{ width: "100%", marginTop: 8, fontSize: 12 }} onClick={() => go("home")}>Skip for now</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const LeaderLogin = ({ go }) => (
  <div style={{ minHeight: "100%", background: C.navy }}>
    <div style={{ background: `linear-gradient(135deg, #0a0f1e, #1a0800)`, padding: "24px 20px 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 80%, rgba(255,107,0,0.15), transparent 60%)` }} />
      <button onClick={() => go("landing")} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, color: "white", padding: "6px 12px", fontSize: 12, cursor: "pointer", marginBottom: 24, position: "relative" }}>← Back</button>
      <div style={{ position: "relative", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: 20, background: `linear-gradient(135deg, ${C.saffron}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: `0 8px 32px rgba(255,107,0,0.4)` }}>
          <I n="crown" s={28} c="white" />
        </div>
        <div style={{ color: "white", fontWeight: 800, fontSize: 20, marginBottom: 4 }}>Leader Portal</div>
        <div style={{ color: C.textMuted, fontSize: 13 }}>Verified political representatives only</div>
      </div>
    </div>

    <div style={{ padding: "0 20px", marginTop: -16 }}>
      <div className="card" style={{ padding: 22, marginBottom: 12 }}>
        <div style={{ background: `rgba(255,61,87,0.08)`, border: `1px solid rgba(255,61,87,0.2)`, borderRadius: 10, padding: 12, marginBottom: 20, display: "flex", alignItems: "center", gap: 8 }}>
          <I n="lock" s={14} c={C.red} />
          <span style={{ color: C.red, fontSize: 12, fontWeight: 600 }}>Unauthorized access is monitored and reported</span>
        </div>
        {["Registered Email / Phone", "Password"].map(f => (
          <div key={f} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.textSub, marginBottom: 6 }}>{f}</div>
            <input className="input" placeholder={`Enter ${f.toLowerCase()}`} type={f === "Password" ? "password" : "text"} />
          </div>
        ))}
        <button className="btn btn-primary" style={{ width: "100%", marginBottom: 12 }} onClick={() => go("leader-dashboard")}>Login to Dashboard</button>
        <div style={{ textAlign: "center", color: C.textMuted, fontSize: 12, marginBottom: 12 }}>or</div>
        <button className="btn btn-ghost" style={{ width: "100%" }} onClick={() => go("leader-dashboard")}>🔐 Login with DigiLocker</button>
      </div>
      <div style={{ textAlign: "center", color: C.saffron, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Apply for Leader Account →</div>
    </div>
  </div>
);

const Home = ({ go, setP }) => (
  <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 80 }}>
    <div style={{ background: `linear-gradient(160deg, ${C.navyMid} 0%, #12081a 100%)`, padding: "20px 20px 28px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <div style={{ color: C.textMuted, fontSize: 11, marginBottom: 2 }}>Namaste,</div>
          <div style={{ color: "white", fontSize: 17, fontWeight: 800, display: "flex", alignItems: "center", gap: 6 }}>
            Rahul Kumar
            <div className="verified"><I n="check" s={8} c="white" /></div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={{ width: 38, height: 38, borderRadius: 12, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <I n="bell" s={16} c="white" />
            <span style={{ position: "absolute", top: 7, right: 7, width: 7, height: 7, background: C.saffron, borderRadius: "50%" }} />
          </button>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: `linear-gradient(135deg, ${C.saffron}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }} onClick={() => setP("profile")}>
            <span style={{ fontSize: 16 }}>👤</span>
          </div>
        </div>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "9px 14px", display: "flex", alignItems: "center", gap: 8 }}>
        <I n="location" s={14} c={C.saffron} />
        <span style={{ color: "white", fontSize: 12, fontWeight: 600 }}>Hazratganj, Lucknow, UP</span>
        <span style={{ marginLeft: "auto", color: C.saffron, fontSize: 11, fontWeight: 700 }}>Change</span>
      </div>
    </div>

    <div style={{ padding: "18px 20px 0" }}>
      {/* Quick actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 22 }}>
        {[
          { label: "Report", icon: "camera", c: C.saffron, p: "report" },
          { label: "Problems", icon: "alert", c: C.red, p: "problems" },
          { label: "Leaders", icon: "crown", c: C.gold, p: "leaders" },
          { label: "Live", icon: "live", c: C.red, p: "live-list" },
        ].map(a => (
          <div key={a.label} onClick={() => setP(a.p)} style={{ background: C.navyCard, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "14px 8px", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: a.c + "18", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" }}>
              <I n={a.icon} s={18} c={a.c} />
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.textSub }}>{a.label}</div>
          </div>
        ))}
      </div>

      {/* Live now banner */}
      <div onClick={() => setP("live-session")} className="card card-hover" style={{ padding: 16, marginBottom: 18, background: "linear-gradient(135deg, #1a0808, #2a0f0f)", border: "1px solid rgba(255,61,87,0.25)", cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: `${C.red}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <I n="live" s={20} c={C.red} />
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div className="live-dot" />
                <span style={{ color: C.red, fontSize: 11, fontWeight: 800 }}>LIVE NOW</span>
              </div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 13 }}>Anil Kumar MLA</div>
              <div style={{ color: C.textMuted, fontSize: 11 }}>Kakori Village — 1.2K watching</div>
            </div>
          </div>
          <button className="btn btn-primary" style={{ padding: "8px 14px", fontSize: 12 }}>Join</button>
        </div>
      </div>

      {/* Area stats */}
      <div className="card" style={{ padding: 18, marginBottom: 20, background: "linear-gradient(135deg, #111827, #1c1230)" }}>
        <div style={{ color: "white", fontWeight: 800, fontSize: 14, marginBottom: 14 }}>Your Area This Week</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
          {[["38", "Problems", C.red], ["22", "Resolved", C.green], ["91%", "Active", C.saffron]].map(([n, l, c]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: c, fontFamily: "'Plus Jakarta Sans'" }}>{n}</div>
              <div style={{ fontSize: 10, color: C.textMuted, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Problems */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ color: "white", fontWeight: 800, fontSize: 15 }}>Recent Problems</div>
        <span style={{ color: C.saffron, fontSize: 12, fontWeight: 700, cursor: "pointer" }} onClick={() => setP("problems")}>See all</span>
      </div>
      {[
        { emoji: "🚧", area: "Hazratganj", issue: "Large pothole near bus stop causing accidents", votes: 247, status: "pending", time: "2h" },
        { emoji: "💡", area: "Gomti Nagar", issue: "Street lights out on Viram Khand stretch", votes: 183, status: "resolved", time: "5h" },
        { emoji: "🗑️", area: "Aliganj", issue: "Garbage not collected for 4 days near market", votes: 94, status: "in-progress", time: "1d" },
      ].map((p, i) => (
        <div key={i} className="card card-hover" style={{ padding: 14, marginBottom: 10 }} onClick={() => setP("problems")}>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{p.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: C.textMuted, display: "flex", alignItems: "center", gap: 3 }}><I n="location" s={9} c={C.textMuted} />{p.area}</span>
                <span className={`tag tag-${p.status === "resolved" ? "green" : p.status === "in-progress" ? "teal" : "red"}`} style={{ fontSize: 9 }}>
                  {p.status === "resolved" ? "✓ Resolved" : p.status === "in-progress" ? "⚡ Active" : "⏳ Pending"}
                </span>
              </div>
              <div style={{ color: "white", fontSize: 12, fontWeight: 500, lineHeight: 1.4, marginBottom: 8 }}>{p.issue}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4, color: C.saffron, fontSize: 11, fontWeight: 700 }}><I n="thumb" s={11} c={C.saffron} />{p.votes}</span>
                <span style={{ fontSize: 10, color: C.textMuted }}>{p.time} ago</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Report = ({ setP }) => {
  const [step, setStep] = useState(1);
  const [cat, setCat] = useState("");
  const cats = [
    { label: "Pothole / Road", emoji: "🚧" }, { label: "Street Light", emoji: "💡" },
    { label: "Garbage", emoji: "🗑️" }, { label: "Waterlogging", emoji: "🌊" },
    { label: "Water Supply", emoji: "🚰" }, { label: "Public Space", emoji: "🌳" },
    { label: "School / Hospital", emoji: "🏫" },
  ];
  return (
    <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 32 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.navyMid}, #1a0800)`, padding: "20px 20px 32px" }}>
        <button onClick={() => setP("home")} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, color: "white", padding: "6px 12px", fontSize: 12, cursor: "pointer", marginBottom: 16 }}>← Back</button>
        <div style={{ color: "white", fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Report a Problem</div>
        <div style={{ color: C.textMuted, fontSize: 12, marginBottom: 18 }}>Goes directly to your area leaders</div>
        <div style={{ display: "flex", gap: 6 }}>
          {[1, 2, 3].map(s => <div key={s} style={{ height: 3, flex: 1, borderRadius: 4, background: s <= step ? C.saffron : "rgba(255,255,255,0.1)", transition: "all 0.3s" }} />)}
        </div>
      </div>

      <div style={{ padding: "0 20px", marginTop: -16 }}>
        {step === 1 && (
          <div className="card fu" style={{ padding: 20 }}>
            <div style={{ color: "white", fontWeight: 800, fontSize: 15, marginBottom: 16 }}>Click a Photo</div>
            <div style={{ border: `2px dashed rgba(255,107,0,0.3)`, borderRadius: 16, padding: 36, textAlign: "center", marginBottom: 18, background: "rgba(255,107,0,0.03)", cursor: "pointer" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: `${C.saffron}18`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                <I n="camera" s={24} c={C.saffron} />
              </div>
              <div style={{ color: "white", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Take a Photo</div>
              <div style={{ color: C.textMuted, fontSize: 12 }}>Or upload from gallery</div>
            </div>
            <div style={{ background: `${C.green}10`, border: `1px solid ${C.green}30`, borderRadius: 12, padding: 12, display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <I n="location" s={14} c={C.green} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>Location Auto-Detected</div>
                <div style={{ fontSize: 11, color: C.textMuted }}>Hazratganj, Lucknow, UP 226001</div>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => setStep(2)}>Next: Select Problem</button>
          </div>
        )}

        {step === 2 && (
          <div className="card fu" style={{ padding: 20 }}>
            <div style={{ color: "white", fontWeight: 800, fontSize: 15, marginBottom: 6 }}>What's the Problem?</div>
            <div style={{ color: C.textMuted, fontSize: 12, marginBottom: 16 }}>Tap to select — AI will verify after posting</div>

            {/* Simulated photo preview */}
            <div style={{ height: 120, background: "rgba(255,255,255,0.04)", borderRadius: 12, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.06)", position: "relative", overflow: "hidden" }}>
              <span style={{ fontSize: 40 }}>🚧</span>
              <div style={{ position: "absolute", bottom: 8, left: 8 }}>
                <div style={{ background: `${C.saffron}CC`, borderRadius: 6, padding: "3px 8px", fontSize: 10, fontWeight: 700, color: "white" }}>📷 Photo Added</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 8, marginBottom: 18 }}>
              {cats.map(c => (
                <div key={c.label} onClick={() => setCat(c.label)} style={{ border: `1.5px solid ${cat === c.label ? C.saffron : "rgba(255,255,255,0.08)"}`, borderRadius: 12, padding: "11px 12px", cursor: "pointer", transition: "all 0.2s", background: cat === c.label ? `${C.saffron}12` : "rgba(255,255,255,0.02)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{c.emoji}</span>
                  <span style={{ color: cat === c.label ? C.saffron : "white", fontSize: 12, fontWeight: 600 }}>{c.label}</span>
                </div>
              ))}
            </div>

            <textarea className="input" style={{ height: 72, resize: "none", marginBottom: 14 }} placeholder="Optional: Add a short description..." />
            <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => setStep(3)} disabled={!cat}>Next: Review & Post</button>
          </div>
        )}

        {step === 3 && (
          <div className="card fu" style={{ padding: 20 }}>
            <div style={{ color: "white", fontWeight: 800, fontSize: 15, marginBottom: 16 }}>Review & Post</div>
            <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 14, marginBottom: 16 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 28 }}>🚧</span>
                <div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: 13 }}>Pothole / Road Damage</div>
                  <div style={{ color: C.textMuted, fontSize: 11 }}>Hazratganj, Lucknow, UP</div>
                </div>
              </div>
              <div style={{ background: `${C.saffron}10`, border: `1px solid ${C.saffron}20`, borderRadius: 8, padding: 10 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.saffron, marginBottom: 6 }}>Will be sent to:</div>
                {["Ritu Singh — MLA Lucknow Central", "Ward Officer — Hazratganj"].map(l => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "white", marginBottom: 4 }}>
                    <I n="check" s={10} c={C.green} /> {l}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: `${C.teal}10`, border: `1px solid ${C.teal}20`, borderRadius: 10, padding: 12, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18 }}>🤖</span>
              <div style={{ fontSize: 11, color: C.textSub, lineHeight: 1.5 }}>AI will verify your photo after posting and auto-group with similar reports nearby</div>
            </div>
            <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => setP("home")}>🚀 Post Problem Report</button>
          </div>
        )}
      </div>
    </div>
  );
};

const Problems = ({ setP }) => {
  const [filter, setFilter] = useState("all");
  const probs = [
    { emoji: "🚧", area: "Hazratganj", issue: "Large pothole near bus stop — causing daily accidents", votes: 312, status: "pending", time: "2h", leader: "Ritu Singh" },
    { emoji: "💡", area: "Gomti Nagar", issue: "Entire Viram Khand stretch dark for 2 weeks", votes: 247, status: "in-progress", time: "5h", leader: "Anil Kumar" },
    { emoji: "🗑️", area: "Aliganj", issue: "Garbage pile near Sector C market — health hazard", votes: 183, status: "resolved", time: "1d", leader: "Priya Verma" },
    { emoji: "🌊", area: "Indira Nagar", issue: "Severe waterlogging during rains — major traffic jam", votes: 429, status: "pending", time: "3d", leader: "Ritu Singh" },
    { emoji: "🚰", area: "Aminabad", issue: "No water supply for 3 days in Sector 14", votes: 156, status: "in-progress", time: "1w", leader: "Anil Kumar" },
  ];
  const filtered = filter === "all" ? probs : probs.filter(p => p.status === filter);
  return (
    <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 80 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.navyMid}, #150010)`, padding: "20px 20px 28px" }}>
        <div style={{ color: "white", fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Problems in Your Area</div>
        <div style={{ color: C.textMuted, fontSize: 12 }}>Hazratganj & nearby — 38 issues reported</div>
      </div>
      <div style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
          {[["all", "All"], ["pending", "Pending"], ["in-progress", "Active"], ["resolved", "Resolved"]].map(([v, l]) => (
            <button key={v} onClick={() => setFilter(v)} style={{ padding: "7px 14px", borderRadius: 100, border: "none", background: filter === v ? C.saffron : C.navyCard, color: filter === v ? "white" : C.gray, fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'Plus Jakarta Sans'", border: `1px solid ${filter === v ? "transparent" : "rgba(255,255,255,0.06)"}` }}>{l}</button>
          ))}
        </div>
        {filtered.map((p, i) => (
          <div key={i} className="card card-hover" style={{ padding: 14, marginBottom: 10 }}>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{p.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 10, color: C.textMuted }}><I n="location" s={9} c={C.textMuted} /> {p.area}</span>
                  <span className={`tag tag-${p.status === "resolved" ? "green" : p.status === "in-progress" ? "teal" : "red"}`} style={{ fontSize: 9 }}>
                    {p.status === "resolved" ? "✓ Done" : p.status === "in-progress" ? "⚡ Active" : "⏳ Pending"}
                  </span>
                </div>
                <div style={{ color: "white", fontSize: 12, fontWeight: 500, lineHeight: 1.4, marginBottom: 8 }}>{p.issue}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <button style={{ display: "flex", alignItems: "center", gap: 4, background: `${C.saffron}15`, border: "none", borderRadius: 8, padding: "5px 10px", color: C.saffron, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
                    <I n="thumb" s={11} c={C.saffron} /> {p.votes}
                  </button>
                  <span style={{ fontSize: 10, color: C.textMuted }}>→ {p.leader} · {p.time} ago</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div onClick={() => setP("report")} style={{ position: "absolute", bottom: 90, right: 20, width: 52, height: 52, borderRadius: "50%", background: C.saffron, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 20px rgba(255,107,0,0.5)`, cursor: "pointer" }}>
        <I n="plus" s={22} c="white" />
      </div>
    </div>
  );
};

const LiveList = ({ setP }) => (
  <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 80 }}>
    <div style={{ background: "linear-gradient(135deg, #1a0808, #0a0f1e)", padding: "20px 20px 28px" }}>
      <div style={{ color: "white", fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Live Sessions</div>
      <div style={{ color: C.textMuted, fontSize: 12 }}>Hyper-local — only your area</div>
    </div>
    <div style={{ padding: "16px 20px" }}>
      {/* Live now */}
      <div style={{ color: C.red, fontSize: 11, fontWeight: 800, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
        <div className="live-dot" /> LIVE NOW
      </div>
      <div className="card card-hover" onClick={() => setP("live-session")} style={{ padding: 16, marginBottom: 20, border: "1px solid rgba(255,61,87,0.25)", background: "linear-gradient(135deg, #1a0808, #160d16)" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `${C.red}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, position: "relative" }}>
            👨‍💼
            <div className="live-dot" style={{ position: "absolute", top: 4, right: 4 }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "white", fontWeight: 800, fontSize: 14 }}>Anil Kumar MLA</div>
            <div style={{ color: C.textMuted, fontSize: 11, marginBottom: 6 }}>Lucknow West — Kakori Village only</div>
            <div style={{ display: "flex", gap: 8 }}>
              <span className="tag tag-red" style={{ fontSize: 10 }}>🔴 LIVE</span>
              <span className="tag tag-teal" style={{ fontSize: 10 }}>👥 1.2K watching</span>
            </div>
          </div>
          <button className="btn btn-primary" style={{ padding: "8px 14px", fontSize: 12 }}>Join</button>
        </div>
      </div>

      <div style={{ color: C.textMuted, fontSize: 11, fontWeight: 700, marginBottom: 10 }}>UPCOMING SESSIONS</div>
      {[
        { name: "Ritu Singh MLA", area: "Lucknow Central — Hazratganj Ward", time: "Today 6:00 PM", emoji: "👩‍💼" },
        { name: "Priya Verma", area: "Ward 12 — Aliganj Sector C", time: "Tomorrow 5:00 PM", emoji: "👩‍⚕️" },
        { name: "Rajesh Gupta", area: "Kakori Gram Panchayat", time: "Thu 7:00 PM", emoji: "👨‍🌾" },
      ].map((s, i) => (
        <div key={i} className="card card-hover" style={{ padding: 14, marginBottom: 10 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 46, height: 46, borderRadius: 14, background: `${C.saffron}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: "white", fontWeight: 700, fontSize: 13 }}>{s.name}</div>
              <div style={{ color: C.textMuted, fontSize: 11, marginBottom: 4 }}>{s.area}</div>
              <span className="tag tag-saffron" style={{ fontSize: 10 }}>🕐 {s.time}</span>
            </div>
            <button className="btn btn-ghost" style={{ padding: "6px 12px", fontSize: 11 }}>Remind</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const LiveSession = ({ setP }) => {
  const [voted, setVoted] = useState(null);
  const polls = [
    { label: "Road & Potholes", pct: 42 },
    { label: "Street Lights", pct: 28 },
    { label: "Water Supply", pct: 18 },
    { label: "Garbage Collection", pct: 12 },
  ];
  return (
    <div style={{ background: "#000", minHeight: "100%", paddingBottom: 80 }}>
      {/* Video area */}
      <div style={{ height: 240, background: "linear-gradient(160deg, #1a0a00, #0a0f1e)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(255,107,0,0.1), transparent 60%)" }} />
        <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 8, zIndex: 10 }}>
          <div style={{ background: C.red, borderRadius: 6, padding: "4px 10px", display: "flex", alignItems: "center", gap: 5 }}>
            <div className="live-dot" style={{ width: 6, height: 6 }} />
            <span style={{ color: "white", fontSize: 11, fontWeight: 800 }}>LIVE</span>
          </div>
          <div style={{ background: "rgba(0,0,0,0.6)", borderRadius: 6, padding: "4px 10px" }}>
            <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>👥 1,247 watching</span>
          </div>
        </div>
        <div style={{ position: "absolute", top: 14, right: 14 }}>
          <div style={{ background: "rgba(0,0,0,0.6)", borderRadius: 8, padding: "4px 10px" }}>
            <span style={{ color: C.saffron, fontSize: 10, fontWeight: 700 }}>📍 Kakori Village Only</span>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${C.saffron}30`, border: `2px solid ${C.saffron}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👨‍💼</div>
            <div>
              <div style={{ color: "white", fontWeight: 800, fontSize: 14 }}>Anil Kumar</div>
              <div style={{ color: C.textMuted, fontSize: 11 }}>MLA — Lucknow West</div>
            </div>
          </div>
          <button style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, padding: "6px 12px", color: "white", fontSize: 12, cursor: "pointer" }} onClick={() => setP("live-list")}>✕</button>
        </div>
        {/* Center presenter avatar */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 72, animation: "float 3s ease-in-out infinite" }}>👨‍💼</div>
        </div>
      </div>

      <div style={{ padding: "16px 16px 0", background: C.navyMid }}>
        {/* Live poll */}
        <div className="card" style={{ padding: 16, marginBottom: 14, border: "1px solid rgba(255,107,0,0.2)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <I n="poll" s={16} c={C.saffron} />
            <div style={{ color: "white", fontWeight: 800, fontSize: 14 }}>Live Poll — Vote Now</div>
            <span className="tag tag-saffron" style={{ fontSize: 9, marginLeft: "auto" }}>1,102 votes</span>
          </div>
          <div style={{ color: C.textSub, fontSize: 12, marginBottom: 12 }}>What is the biggest problem in Kakori village?</div>
          {polls.map((p, i) => (
            <div key={i} onClick={() => setVoted(i)} style={{ marginBottom: 10, cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ color: voted === i ? C.saffron : "white", fontSize: 12, fontWeight: voted === i ? 700 : 500 }}>{p.label}</span>
                <span style={{ color: C.textMuted, fontSize: 12, fontWeight: 700 }}>{p.pct}%</span>
              </div>
              <div className="progress">
                <div className="progress-fill" style={{ width: voted !== null ? p.pct + "%" : "0%", background: voted === i ? `linear-gradient(90deg, ${C.saffron}, ${C.gold})` : "rgba(255,255,255,0.15)", transition: "width 0.6s ease" }} />
              </div>
            </div>
          ))}
          {voted !== null && (
            <div style={{ background: `${C.green}12`, border: `1px solid ${C.green}25`, borderRadius: 8, padding: 10, marginTop: 10, fontSize: 11, color: C.green, fontWeight: 600, textAlign: "center" }}>
              ✓ Vote recorded — Anil Kumar can see your response
            </div>
          )}
        </div>

        {/* Live comments */}
        <div style={{ color: C.textMuted, fontSize: 11, fontWeight: 700, marginBottom: 10 }}>LIVE COMMENTS</div>
        {[
          { user: "Ramesh K.", msg: "Sahab road ka kya hoga? 3 saal se pothole hai", time: "now" },
          { user: "Sunita D.", msg: "Street lights bhi theek karwa do please", time: "1m" },
          { user: "Anil Kumar MLA", msg: "Haan Ramesh ji, road repair ka kaam is mahine shuru hoga", isLeader: true, time: "2m" },
          { user: "Mohd Raza", msg: "Naali ka kaam kab hoga Sahab?", time: "3m" },
        ].map((c, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, padding: c.isLeader ? "10px 12px" : "8px 0", background: c.isLeader ? `${C.saffron}08` : "transparent", borderRadius: c.isLeader ? 10 : 0, border: c.isLeader ? `1px solid ${C.saffron}20` : "none" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: c.isLeader ? `${C.saffron}25` : "rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>{c.isLeader ? "👨‍💼" : "👤"}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: c.isLeader ? C.saffron : "white", fontWeight: 700, fontSize: 11 }}>{c.user}</span>
                {c.isLeader && <span className="tag tag-saffron" style={{ fontSize: 9, padding: "1px 6px" }}>LEADER</span>}
                <span style={{ color: C.textMuted, fontSize: 10, marginLeft: "auto" }}>{c.time}</span>
              </div>
              <div style={{ color: c.isLeader ? "white" : C.textSub, fontSize: 12, marginTop: 2 }}>{c.msg}</div>
            </div>
          </div>
        ))}

        <div style={{ display: "flex", gap: 8, paddingBottom: 16 }}>
          <input className="input" style={{ flex: 1, fontSize: 12, padding: "10px 14px" }} placeholder="Ask your leader something..." />
          <button className="btn btn-primary" style={{ padding: "10px 14px" }}>Send</button>
        </div>
      </div>
    </div>
  );
};

const Leaders = ({ setP }) => (
  <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 80 }}>
    <div style={{ background: "linear-gradient(135deg, #0a1020, #150a00)", padding: "20px 20px 28px" }}>
      <div style={{ color: "white", fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Your Leaders</div>
      <div style={{ color: C.textMuted, fontSize: 12 }}>Leaders representing Hazratganj area</div>
    </div>
    <div style={{ padding: "16px 20px" }}>
      <div style={{ background: `${C.gold}10`, border: `1px solid ${C.gold}25`, borderRadius: 14, padding: "12px 16px", marginBottom: 20, display: "flex", gap: 10, alignItems: "center" }}>
        <span style={{ fontSize: 22 }}>🏆</span>
        <div>
          <div style={{ color: "white", fontWeight: 800, fontSize: 13 }}>Top performer this month</div>
          <div style={{ color: C.textMuted, fontSize: 11 }}>Priya Verma — 91% resolution rate</div>
        </div>
      </div>
      {[
        { name: "Priya Verma", role: "Corporator — Ward 12", score: 91, resolved: 89, total: 98, emoji: "👩‍⚕️", rank: 1 },
        { name: "Ritu Singh", role: "MLA — Lucknow Central", score: 88, resolved: 312, total: 354, emoji: "👩‍💼", rank: 2 },
        { name: "Anil Kumar", role: "MLA — Lucknow West", score: 74, resolved: 248, total: 336, emoji: "👨‍💼", rank: 3 },
        { name: "Rajesh Gupta", role: "Sarpanch — Kakori", score: 56, resolved: 34, total: 61, emoji: "👨‍🌾", rank: 4 },
      ].map((l, i) => (
        <div key={i} className="card card-hover" style={{ padding: 16, marginBottom: 12 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 50, height: 50, borderRadius: 16, background: `${C.navyLight}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{l.emoji}</div>
              <div style={{ position: "absolute", top: -6, left: -6, background: [C.gold, "#C0C0C0", "#CD7F32", C.gray][i], borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "white" }}>#{l.rank}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: 14 }}>{l.name}</span>
                <div className="verified"><I n="check" s={8} c="white" /></div>
              </div>
              <div style={{ color: C.textMuted, fontSize: 11 }}>{l.role}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: l.score > 80 ? C.green : l.score > 60 ? C.saffron : C.red, fontFamily: "'Plus Jakarta Sans'" }}>{l.score}</div>
              <div style={{ fontSize: 9, color: C.textMuted }}>Score</div>
            </div>
          </div>
          <div className="progress" style={{ marginBottom: 8 }}>
            <div className="progress-fill" style={{ width: l.score + "%", background: l.score > 80 ? `linear-gradient(90deg, ${C.green}, #4ade80)` : l.score > 60 ? `linear-gradient(90deg, ${C.saffron}, ${C.gold})` : `linear-gradient(90deg, ${C.red}, #f87171)` }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: C.textMuted, fontSize: 11 }}>{l.resolved}/{l.total} resolved</span>
            <button className="btn btn-ghost" style={{ padding: "5px 12px", fontSize: 11 }}>View Profile</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const LeaderDashboard = ({ setP }) => (
  <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 80 }}>
    <div style={{ background: "linear-gradient(160deg, #1a0800, #0a0f1e)", padding: "20px 20px 32px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -30, top: -30, width: 160, height: 160, borderRadius: "50%", background: `${C.saffron}10` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, position: "relative" }}>
        <div>
          <span className="tag tag-gold" style={{ marginBottom: 8, display: "inline-block", fontSize: 10 }}>👑 PREMIUM DASHBOARD</span>
          <div style={{ color: "white", fontSize: 20, fontWeight: 800 }}>Anil Kumar</div>
          <div style={{ color: C.textMuted, fontSize: 12 }}>MLA — Lucknow West, UP</div>
        </div>
        <div style={{ width: 50, height: 50, borderRadius: 16, background: `linear-gradient(135deg, ${C.saffron}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>👨‍💼</div>
      </div>
      <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ color: "white", fontWeight: 800, fontSize: 14 }}>Accountability Score</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: C.saffron, fontFamily: "'Plus Jakarta Sans'" }}>74/100</div>
        </div>
        <div className="progress">
          <div className="progress-fill" style={{ width: "74%" }} />
        </div>
        <div style={{ color: C.textMuted, fontSize: 10, marginTop: 8 }}>248 resolved out of 336 total problems</div>
      </div>
    </div>

    <div style={{ padding: "16px 20px 0", marginTop: -14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 10, marginBottom: 18 }}>
        {[
          { n: "336", l: "Total Reports", icon: "alert", c: C.red },
          { n: "248", l: "Resolved", icon: "check", c: C.green },
          { n: "12.4K", l: "Constituents", icon: "users", c: C.teal },
          { n: "4.2★", l: "Citizen Rating", icon: "star", c: C.gold },
        ].map(s => (
          <div key={s.l} className="card" style={{ padding: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "white", fontFamily: "'Plus Jakarta Sans'" }}>{s.n}</div>
                <div style={{ fontSize: 11, color: C.textMuted }}>{s.l}</div>
              </div>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: s.c + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <I n={s.icon} s={16} c={s.c} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sentiment */}
      <div className="card" style={{ padding: 16, marginBottom: 16 }}>
        <div style={{ color: "white", fontWeight: 800, fontSize: 14, marginBottom: 14 }}>Sentiment Analysis</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {[["62%", "Positive", C.green], ["23%", "Neutral", C.gray], ["15%", "Negative", C.red]].map(([p, l, c]) => (
            <div key={l} style={{ flex: 1, textAlign: "center", background: c + "12", borderRadius: 12, padding: "10px 4px" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: c, fontFamily: "'Plus Jakarta Sans'" }}>{p}</div>
              <div style={{ fontSize: 10, color: C.textMuted }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ color: C.textMuted, fontSize: 11, fontStyle: "italic", lineHeight: 1.5 }}>"Citizens appreciate road repairs near Civil Lines but concerned about water supply delays"</div>
      </div>

      {/* Go Live button */}
      <div onClick={() => setP("live-session")} className="card card-hover" style={{ padding: 16, marginBottom: 16, background: "linear-gradient(135deg, #1a0808, #160d16)", border: "1px solid rgba(255,61,87,0.25)", cursor: "pointer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: `${C.red}20`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <I n="live" s={22} c={C.red} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "white", fontWeight: 800, fontSize: 14 }}>Go Live for Your Constituency</div>
            <div style={{ color: C.textMuted, fontSize: 11, marginTop: 2 }}>Select village → Only verified locals join → Run live poll</div>
          </div>
          <I n="arrow" s={18} c={C.saffron} />
        </div>
      </div>

      {/* Manifesto builder */}
      <div className="card" style={{ padding: 16, marginBottom: 16, background: "linear-gradient(135deg, #0a1a30, #0f1525)" }}>
        <div style={{ color: "white", fontWeight: 800, fontSize: 14, marginBottom: 4 }}>📋 Manifesto Builder</div>
        <div style={{ color: C.textMuted, fontSize: 12, marginBottom: 14, lineHeight: 1.5 }}>Build election promises from real citizen complaint data</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {[["Road & Potholes", 42], ["Water Supply", 28], ["Street Lights", 18]].map(([l, p]) => (
            <div key={l} style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 10, padding: 10, textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: C.saffron }}>{p}%</div>
              <div style={{ fontSize: 9, color: C.textMuted, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-primary" style={{ width: "100%", fontSize: 13 }}>Build Manifesto</button>
      </div>
    </div>
  </div>
);

const Profile = ({ setP }) => (
  <div style={{ background: C.navy, minHeight: "100%", paddingBottom: 80 }}>
    <div style={{ background: "linear-gradient(160deg, #0f0a1a, #1a0800)", padding: "24px 20px 56px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 60%, ${C.saffron}12, transparent 60%)` }} />
      <div style={{ position: "relative" }}>
        <div style={{ width: 76, height: 76, borderRadius: "50%", background: `linear-gradient(135deg, ${C.saffron}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 12px", border: "3px solid rgba(255,255,255,0.1)" }}>👤</div>
        <div style={{ color: "white", fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Rahul Kumar</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 4 }}>
          <div className="verified"><I n="check" s={8} c="white" /></div>
          <span style={{ color: C.teal, fontSize: 12, fontWeight: 600 }}>DigiLocker Verified</span>
        </div>
        <div style={{ color: C.textMuted, fontSize: 11, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
          <I n="location" s={11} c={C.textMuted} /> Hazratganj, Lucknow, UP
        </div>
      </div>
    </div>

    <div style={{ padding: "0 20px", marginTop: -28 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
        {[["14", "Reports"], ["89", "Votes"], ["6", "Resolved"]].map(([n, l]) => (
          <div key={l} className="card" style={{ padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.saffron }}>{n}</div>
            <div style={{ fontSize: 10, color: C.textMuted }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Award badge */}
      <div style={{ background: `linear-gradient(135deg, ${C.gold}15, ${C.saffron}10)`, border: `1px solid ${C.gold}30`, borderRadius: 16, padding: 16, marginBottom: 20, display: "flex", gap: 12, alignItems: "center" }}>
        <span style={{ fontSize: 28 }}>🏅</span>
        <div>
          <div style={{ color: C.gold, fontWeight: 800, fontSize: 13 }}>Best Citizen — February 2026</div>
          <div style={{ color: C.textMuted, fontSize: 11 }}>Top problem reporter in Lucknow Central</div>
        </div>
      </div>

      {[
        { label: "My Reported Problems", icon: "alert", c: C.red },
        { label: "Leaders I Follow", icon: "crown", c: C.gold },
        { label: "Live Session History", icon: "live", c: C.red },
        { label: "Home Area Settings", icon: "location", c: C.teal },
        { label: "Verification & Privacy", icon: "shield", c: C.green },
        { label: "Settings", icon: "lock", c: C.gray },
      ].map(item => (
        <div key={item.label} className="card card-hover" style={{ padding: "14px 16px", marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: item.c + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <I n={item.icon} s={16} c={item.c} />
            </div>
            <span style={{ color: "white", fontWeight: 600, fontSize: 13 }}>{item.label}</span>
          </div>
          <I n="arrow" s={15} c={C.gray} />
        </div>
      ))}
    </div>
  </div>
);

// Bottom Nav
const BottomNav = ({ page, setP }) => {
  const tabs = [
    { id: "home", icon: "home", label: "Home" },
    { id: "problems", icon: "alert", label: "Issues" },
    { id: "report", icon: "camera", label: "" },
    { id: "live-list", icon: "live", label: "Live" },
    { id: "leaders", icon: "crown", label: "Leaders" },
  ];
  return (
    <div className="bottom-nav">
      {tabs.map(t => (
        <div key={t.id} className={`bnav-tab ${page === t.id ? "active" : ""}`} onClick={() => setP(t.id)}>
          {t.id === "report"
            ? <div style={{ width: 46, height: 46, borderRadius: 14, background: `linear-gradient(135deg, ${C.saffron}, ${C.gold})`, display: "flex", alignItems: "center", justifyContent: "center", marginTop: -24, boxShadow: `0 4px 20px rgba(255,107,0,0.5)` }}>
                <I n={t.icon} s={20} c="white" />
              </div>
            : <>
                <I n={t.icon} s={22} c={page === t.id ? C.saffron : C.gray} />
                <span className="bnav-label">{t.label}</span>
              </>
          }
        </div>
      ))}
    </div>
  );
};

// Pages config
const APP_PAGES = ["home", "report", "problems", "live-list", "live-session", "leaders", "leader-dashboard", "profile"];

export default function App() {
  const [page, setPage] = useState("landing");
  const [activePage, setActivePage] = useState("home");

  const go = (p) => { setPage(p); if (APP_PAGES.includes(p)) setActivePage(p); };
  const setP = (p) => { setPage(p); setActivePage(p); };

  const isApp = APP_PAGES.includes(page);

  const screens = {
    landing: <Landing go={go} />,
    register: <Register go={go} />,
    "leader-login": <LeaderLogin go={go} />,
    home: <Home go={go} setP={setP} />,
    report: <Report setP={setP} />,
    problems: <Problems setP={setP} />,
    "live-list": <LiveList setP={setP} />,
    "live-session": <LiveSession setP={setP} />,
    leaders: <Leaders setP={setP} />,
    "leader-dashboard": <LeaderDashboard setP={setP} />,
    profile: <Profile setP={setP} />,
  };

  const pages = [
    ["landing", "🏠 Landing"], ["register", "📝 Register"], ["leader-login", "🔐 Leader Login"],
    ["home", "📱 Home"], ["report", "📷 Report"], ["problems", "⚠️ Problems"],
    ["live-list", "📡 Live List"], ["live-session", "🔴 Live Session"],
    ["leaders", "👑 Leaders"], ["leader-dashboard", "📊 Dashboard"], ["profile", "👤 Profile"],
  ];

  return (
    <>
      <style>{css}</style>
      <div className="page-selector">
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, whiteSpace: "nowrap", marginRight: 4 }}>SCREENS:</span>
        {pages.map(([id, label]) => (
          <button key={id} className="ps-btn" onClick={() => go(id)} style={{ background: page === id ? C.saffron : "rgba(255,255,255,0.08)", color: "white" }}>{label}</button>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", minHeight: "100vh", background: "#050810", paddingTop: 56, paddingBottom: 32 }}>
        <div className="phone">
          <div className="phone-notch"><div className="phone-pill" /></div>
          <div className="phone-screen">
            <div className="screen-content">
              {screens[page]}
            </div>
            {isApp && (
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
                <BottomNav page={activePage} setP={setP} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
