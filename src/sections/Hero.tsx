import { useEffect, useState } from "react";

/* TIMING */
const HOLD_DURATION = 2500;
const ANIM_DURATION = 600;

/* DATA (unchanged shape) */
const heroStates = [
  {
    background: "bg-[#CBB89D]",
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
    background: "bg-[#D6C6AD]",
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
    background: "bg-[#E1D4BE]",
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setIndex((i) => (i + 1) % count);
    }, HOLD_DURATION);

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <section className="relative h-screen overflow-hidden">
      {/* BACKGROUND (STATIC OR SOFT CHANGE) */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${heroStates[index].background}`}
      />

      {/* CONTENT */}
      <div className="relative z-10 h-full w-full mx-auto px-6 flex">
        {/* LEFT — STATIC */}
        <div className="w-[60%] flex flex-col justify-center pr-20 pl-20 text-text-inverse">

          <span className="text-xs tracking-widest uppercase text-secondary underline underline-offset-4 decoration-secondary/70">
            FPIP limited
          </span>

          <h1 className="mt-6 text-7xl font-bold leading-tight">
            HELPING INDUSTRIES
            <br />
          <h1 className="mt-6 text-4xl font-bold leading-tight">
            IN SPECIALISED ELECTIONS
          </h1>

          </h1>

        </div>

        {/* RIGHT — OVERLAPPING CARD STACK */}
        <div className="w-[40%] relative flex items-center pl-20">
          {heroStates.map((state, i) => {
            const isActive = i === index;
            const depth = (count + i - index) % count;

            return (
              <div
                key={i}
                className="
                  absolute right-0
                  w-full max-w-[80%]
                  rounded-xl
                  bg-black
                  backdrop-blur-md
                  p-8
                  overflow-hidden
                  will-change-transform
                  text-white
                  
                "
                style={{
                  zIndex: isActive ? 30 : 20 - depth,
                  transform: isActive
                    ? "translateX(0)"
                    : `translateX(${depth * 48}px)`,
                  transition: `transform ${ANIM_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`,

                }}
              >
                <h2 className="text-2xl font-semibold mb-8 text-text-inverse">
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
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;

