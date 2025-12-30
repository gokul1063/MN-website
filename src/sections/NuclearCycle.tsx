import React, { useEffect, useRef } from "react";
import "./NuclearCycle.css";

const topItems = [
  "Mining",
  "Conversion",
  "Enrichment",
  "Recycling",
  "Decommissioning",
];

const bottomItems = [
  "Supporting operations",
  "Engineering",
  "Nuclear Packages and Services",
  "Nuclear Medicine",
];

const NuclearCycle: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("cycle-active");
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="nuclear-cycle"
    >
      {/* RADIAL SWEEP */}
      <div className="cycle-rings">
        <div className="ring ring-1" />
        <div className="ring ring-2" />
        <div className="ring ring-3" />
      </div>

      <div className="cycle-container">
        {/* TITLE */}
        <h2 className="cycle-title">
          The nuclear fuel,
        </h2>
        <p className="cycle-subtitle">
          The expertise all along the cycle
        </p>

        {/* TOP */}
        <div className="cycle-grid top">
          {topItems.map((label, i) => (
            <CycleItem key={label} label={label} delay={i * 120} />
          ))}
        </div>

        {/* BOTTOM */}
        <div className="cycle-grid bottom">
          {bottomItems.map((label, i) => (
            <CycleItem
              key={label}
              label={label}
              delay={(i + 5) * 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NuclearCycle;

/* ---------------- ITEM ---------------- */

const CycleItem = ({
  label,
  delay,
}: {
  label: string;
  delay: number;
}) => {
  return (
    <div
      className="cycle-item"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="cycle-content">
        <div className="cycle-icon">
          {/* FREE SVG */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 44 44"
            fill="none"
          >
            <circle cx="22" cy="22" r="4" />
            <g strokeWidth="2">
              <circle cx="22" cy="10" r="5" />
              <circle cx="10" cy="26" r="5" />
              <circle cx="34" cy="26" r="5" />
            </g>
          </svg>
        </div>

        <p className="cycle-label">{label}</p>
        <span className="cycle-plus">+</span>
      </div>
    </div>
  );
};

