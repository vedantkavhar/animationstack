import React from "react";

const baseCard = {
  width: "100%",
  height: "100%",
  borderRadius: 18,
  color: "#111827",
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: 32,
  boxShadow:
    "0 15px 30px rgba(0,0,0,0.08), 0 3px 10px rgba(0,0,0,0.06)",
};

const chip = {
  position: "absolute",
  top: 16,
  right: 16,
  padding: "6px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 700,
  color: "#111827",
  background: "rgba(255,255,255,0.8)",
  boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
  backdropFilter: "saturate(180%) blur(8px)",
};

const title = {
  fontSize: 28,
  lineHeight: 1.15,
  fontWeight: 800,
  marginBottom: 10,
};

const body = {
  fontSize: 14,
  maxWidth: 560,
  opacity: 0.9,
};

export function ScrollCard({ tag, titleText, bodyText, bg, children, style }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <div style={{ ...baseCard, background: bg || baseCard.background, ...style }}>
        {children ? (
          children
        ) : (
          <>
            <div style={{ ...title, color: "#ffffff", textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>{titleText}</div>
            <div style={{ ...body, color: "#ffffff", textShadow: "0 1px 6px rgba(0,0,0,0.2)" }}>{bodyText}</div>
          </>
        )}
      </div>
      {tag ? <div style={chip}>{tag}</div> : null}
    </div>
  );
}

export function MobilePromoCard() {
  const wrapper = {
    width: "100%",
    height: "100%",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 24,
    alignItems: "center",
  };
  const heading = {
    fontSize: 32,
    lineHeight: 1.1,
    fontWeight: 800,
    color: "#1f2355",
    marginBottom: 12,
  };
  const sub = { color: "#64748b", maxWidth: 420 };
  const phoneShell = {
    width: 420,
    maxWidth: "100%",
    height: 300,
    borderRadius: 28,
    background: "#f8fafc",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 20px 40px rgba(0,0,0,0.08)",
    padding: 24,
    position: "relative",
    margin: "0 auto",
  };
  const row = { display: "flex", gap: 12 };
  const tile = (bg) => ({ flex: 1, background: bg, color: "#fff", borderRadius: 14, padding: 16, fontWeight: 700, fontSize: 12, minHeight: 92 });
  const button = { marginTop: 16, background: "#2563eb", color: "#fff", borderRadius: 14, padding: "12px 16px", textAlign: "center", fontWeight: 700 };

  return (
    <div style={wrapper}>
      <div>
        <div style={heading}>Stay motivated and reach your goals</div>
        <div style={sub}>Speak Tutor keeps you motivated and accountable to achieve your goals. Learning a language is better with someone by your side.</div>
      </div>
      <div style={phoneShell}>
        <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 60, height: 6, borderRadius: 6, background: "#e5e7eb" }} />
        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>Your plan</div>
        <div style={row}>
          <div style={tile("#ef5b87")}>You're interested in traveling, and exploring new cultures.</div>
          <div style={tile("#2563eb")}>We've created unique lessons and conversations based on those goals.</div>
        </div>
        <div style={button}>Get Started</div>
      </div>
    </div>
  );
}

export function MobileMockCard() {
  const phone = {
    width: 420,
    maxWidth: "100%",
    height: 280,
    margin: "0 auto",
    borderRadius: 28,
    background: "#f8fafc",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 20px 40px rgba(0,0,0,0.08)",
    padding: 24,
    position: "relative",
  };
  const row = { display: "flex", gap: 12 };
  const tile = (bg) => ({ flex: 1, background: bg, color: "#fff", borderRadius: 14, padding: 16, fontWeight: 700, fontSize: 12, minHeight: 92 });
  const button = { marginTop: 16, background: "#2563eb", color: "#fff", borderRadius: 14, padding: "12px 16px", textAlign: "center", fontWeight: 700 };

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={phone}>
        <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 60, height: 6, borderRadius: 6, background: "#e5e7eb" }} />
        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>Stay motivated and reach your goals</div>
        <div style={row}>
          <div style={tile("#ef5b87")}>You're interested in traveling, and exploring new cultures.</div>
          <div style={tile("#2563eb")}>We've created unique lessons and conversations based on those goals.</div>
        </div>
        <div style={button}>Get Started</div>
      </div>
    </div>
  );
}

export default ScrollCard;

// Generic promo card with left text and right phone mock
function PromoCardBase({ titleText, subtitleText, leftTile, rightTile, buttonText }) {
  const wrapper = {
    width: "100%",
    height: "100%",
    display: "grid",
    gridTemplateColumns: "1.05fr 1fr",
    gap: 32,
    alignItems: "center",
  };
  const heading = {
    fontSize: 40,
    lineHeight: 1.08,
    fontWeight: 800,
    color: "#1f2355",
    marginBottom: 14,
    paddingBottom:140,
  };
  const sub = { color: "#6b7280", maxWidth: 440 };
  const phoneShell = {
    width: 460,
    maxWidth: "100%",
    height: 320,
    borderRadius: 28,
    background: "#ffffff",
    border: "1px solid #eef2f7",
    boxShadow: "0 24px 50px rgba(31,41,55,0.12), 0 6px 18px rgba(31,41,55,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
    padding: 22,
    position: "relative",
    margin: "0 auto",
  };
  const row = { display: "flex", gap: 14 };
  const tile = (bg) => ({ flex: 1, background: bg, color: "#fff", borderRadius: 18, padding: 18, fontWeight: 700, fontSize: 13, minHeight: 110, display: "flex", alignItems: "flex-start" });
  const icon = { width: 22, height: 22, borderRadius: 999, background: "rgba(255,255,255,0.9)", color: "#0f172a", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, marginRight: 10 };
  const button = { marginTop: 18, background: "#2563eb", color: "#fff", borderRadius: 16, padding: "14px 16px", textAlign: "center", fontWeight: 800 };

  return (
    <div style={wrapper}>
      <div>
        <div style={heading}>{titleText}</div>
        <div style={sub}>{subtitleText}</div>
      </div>
      <div style={phoneShell}>
        <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 64, height: 6, borderRadius: 6, background: "#e5e7eb" }} />
        {/* avatar bubble */}
        <div style={{ position: "absolute", top: 18, left: 22, width: 30, height: 30, borderRadius: 999, background: "#e0f2fe", boxShadow: "0 2px 6px rgba(2,132,199,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 14, marginTop: 10 }}>Your plan</div>
        <div style={row}>
          <div style={tile("#ef5b87")}><span style={icon}>❤</span><span>{leftTile}</span></div>
          <div style={tile("#2563eb")}><span style={icon}>≡</span><span>{rightTile}</span></div>
        </div>
        <div style={button}>{buttonText}</div>
        {/* soft ground shadow */}
        <div style={{ position: "absolute", left: 30, right: 30, bottom: -14, height: 18, borderRadius: 18, background: "radial-gradient(50% 60% at 50% 50%, rgba(37,99,235,0.25) 0%, rgba(37,99,235,0.0) 70%)", filter: "blur(4px)" }} />
      </div>
    </div>
  );
}

export function PromoCardOne() {
  return (
    <PromoCardBase
      titleText="Stay motivated and reach your goals"
      subtitleText="Speak Tutor keeps you motivated and accountable to achieve your goals. Learning a language is better with someone by your side."
      leftTile="You're interested in traveling, and exploring new cultures."
      rightTile="We've created unique lessons and conversations based on those goals."
      buttonText="Get Started"
    />
  );
}

export function PromoCardTwo() {
  return (
    <PromoCardBase
      titleText="Talk about anything, anytime, anywhere"
      subtitleText="Practice speaking on any topic, anytime, no matter how niche."
      leftTile="Create your own: Tourist"
      rightTile="New friend, dinner in San Francisco"
      buttonText="Start chatting"
    />
  );
}

export function PromoCardThree() {
  return (
    <PromoCardBase
      titleText="Build a relationship with your tutor"
      subtitleText="We design a personalized curriculum by getting to know you on a deep level."
      leftTile="Trip to Mexico in 6 days"
      rightTile="Let's practice vocabulary for your trip"
      buttonText="Continue"
    />
  );
}
