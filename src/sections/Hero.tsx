import { useEffect, useState } from "react";

const INTERVAL = 5000; // ms
const ANIM_DURATION = 700;

const heroStates = [
  {
    background: "#8A3A3A",
    right: {
      title: "Impact at Scale",
      items: [
        { value: "140+", label: "Years of engineering excellence" },
        { value: "100+", label: "Countries served globally" },
        { value: "4", label: "Core technology domains" },
      ],
    },
  },
  {
    background: "#153A50",
    right: {
      title: "Built for Industry",
      items: [
        { value: "99.9%", label: "System uptime" },
        { value: "30%", label: "Energy efficiency gain" },
        { value: "24/7", label: "Operational reliability" },
      ],
    },
  },
  {
    background: "#524B49",
    right: {
      title: "Future Ready",
      items: [
        { value: "AI", label: "Integrated intelligence" },
        { value: "EV", label: "Electrification focus" },
        { value: "Net-Zero", label: "Sustainability driven" },
      ],
    },
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const count = heroStates.length;

  /* AUTO SLIDE — PRODUCT STYLE */
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, INTERVAL);

    return () => clearInterval(timer);
  }, [count]);

  return (
    <section className="relative h-screen overflow-hidden">

      {/* BACKGROUND TRACK */}
      <div
        className="absolute inset-0 flex"
        style={{
          transform: `translateX(-${index * 100}vw)`,
          transition: `transform ${ANIM_DURATION}ms cubic-bezier(0.4,0,0.2,1)`,
        }}
      >
        {heroStates.map((s, i) => (
          <div
            key={i}
            className="min-w-full h-full"
            style={{ background: s.background }}
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="relative z-10 h-full flex px-20">

        {/* LEFT — STATIC */}
        <div className="w-[60%] flex flex-col justify-center ">
          <span className="text-xs tracking-widest uppercase text-white underline underline-offset-4">
            FPIP limited
          </span>

          <h1 className="mt-6 text-7xl font-bold leading-tight text-white">
            HELPING INDUSTRIES
          </h1>

          <h2 className="mt-4 text-4xl font-bold text-white">
            IN SPECIALISED ELECTIONS
          </h2>
        </div>

        {/* RIGHT — SLIDER */}
        <div className="w-[40%] overflow-hidden flex items-center">

          <div
            className="flex"
            style={{
              transform: `translateX(-${index * 100}%)`,
              transition: `transform ${ANIM_DURATION}ms cubic-bezier(0.4,0,0.2,1)`,
            }}
          >
            {heroStates.map((state, i) => (
              <div
                key={i}
                className="min-w-full flex justify-center"
              >
                <div className="w-[80%] rounded-xl p-8 text-white">
                  <h2 className="text-2xl font-semibold mb-8">
                    {state.right.title}
                  </h2>

                  <ul className="space-y-6 text-text-light">
                    {state.right.items.map((item, j) => (
                      <li key={j}>
                        <span className="text-3xl font-bold text-secondary">
                          {item.value}
                        </span>
                        <br />
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

