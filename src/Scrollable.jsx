import React, { useRef, useState, useEffect, useMemo } from "react";
import { ScrollCard } from "./ScrollCard";

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

const containerStyle = {
  position: "relative",
  borderRadius: 12,
  border: "1px solid #e5e7eb",
  background: "#ffffff",
  boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  height: 520,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

// header removed; the component now only shows the sticky card stack

const scrollAreaStyle = {
  position: "relative",
  flex: 1,
  overflowY: "auto",
  overscrollBehavior: "contain",
  padding: 28,
};

const stageHeight = 420;
const stickyStageStyle = {
  position: "sticky",
  top: 0,
  height: stageHeight,
};
const topSpacer = 0;


const cardBaseStyle = {
  position: "absolute",
  inset: 0,
  borderRadius: 18,
  color: "#ffffff",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: 32,
  boxShadow:
    "0 15px 30px rgba(0,0,0,0.08), 0 3px 10px rgba(0,0,0,0.06)",
  transformOrigin: "center",
};

// card typography styles removed; cards render their own content via ScrollCard

const gradients = [
  {
    tag: "The Future of UI",
    title: "Futuristic UI Components &\nTemplates",
    body:
      "Lightswind UI offers a stunning collection of animated components, modern UI blocks, and ready-to-use templates — all crafted for a cutting-edge, professional look.",
    bg:
      "linear-gradient(135deg, rgba(255,183,197,1) 0%, rgba(255,231,169,1) 25%, rgba(179,221,255,1) 60%, rgba(216,180,254,1) 100%)",
  },
  {
    tag: "The Philosophy",
    title: "Designed for Developers",
    body:
      "Built with developer experience in mind, it focuses on clean code, intuitive APIs, and seamless integration into modern React projects.",
    bg: "linear-gradient(145deg, #1d1e60 0%, #6d0f7a 40%, #f4a261 100%)",
  },
  {
    tag: "Performance",
    title: "Silky smooth interactions",
    body:
      "GPU-accelerated transforms and lightweight logic power delightful, responsive animations that feel native.",
    bg: "linear-gradient(140deg, #0ea5e9 0%, #22c55e 55%, #f59e0b 100%)",
  },
];

export default function Scrollable({ cards, children }) {
  const areaRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const items = useMemo(() => {
    const childArray = React.Children.toArray(children);
    if (childArray.length) return childArray;
    if (cards && cards.length) return cards;
    return gradients.map((g) => (
      <ScrollCard
        key={g.tag}
        tag={g.tag}
        titleText={g.title}
        bodyText={g.body}
        bg={g.bg}
      />
    ));
  }, [cards, children]);

  const count = items.length;
  const travel = stageHeight * Math.max(0, count - 1);

  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const onScroll = () => {
      const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
      // If overall scrollable distance is larger, normalize by it; otherwise fall back to travel
      const raw = maxScroll > travel
        ? el.scrollTop / maxScroll
        : (el.scrollTop - topSpacer) / Math.max(1, travel);
      setProgress(clamp(raw, 0, 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener("scroll", onScroll);
  }, [travel]);

  const activeIndex = Math.round(progress * Math.max(0, count - 1));

  return (
    <div style={containerStyle}>
      <div ref={areaRef} style={scrollAreaStyle}>
        <div style={{ height: topSpacer }} />
        <div style={stickyStageStyle}>
          <div style={{ position: "relative", height: "100%" }}>
          {items.map((node, i) => {
            const dist = Math.abs(i - progress * (count - 1));
            const t = clamp(1 - dist, 0, 1);
            const scale = lerp(0.92, 1.0, t);
            const opacity = lerp(0.0, 1.0, t);
            const rel = i - progress * (count - 1);
            const y = rel * 140; // stronger upward motion
            const shadow = `0 24px 50px rgba(31,41,55,${lerp(0.06, 0.18, t)}), 0 6px 18px rgba(31,41,55,${lerp(0.04, 0.12, t)})`;
            const z = Math.round(t * 100);
            return (
              <div
                key={i}
                style={{
                  ...cardBaseStyle,
                  transform: `translateY(${y}px) scale(${scale})`,
                  opacity: i === activeIndex ? 1 : opacity,
                   zIndex: z,
                  transition: "transform 260ms cubic-bezier(.2,.7,.2,1), opacity 160ms linear, box-shadow 260ms ease",
                  boxShadow: shadow,
                  pointerEvents: i === activeIndex ? 'auto' : 'none',
                  display: opacity <= 0.001 && i !== activeIndex ? 'none' : 'block',
                }}
              >
                {node}
              </div>
            );
          })}
          </div>
        </div>
        <div style={{ height: travel + stageHeight + 120 }} />
      </div>
    </div>
  );
}
