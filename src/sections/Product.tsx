import React, { useState } from "react";

type Card = {
  title: string;
  subtitle: string;
  image: string;
};

const cards: Card[] = [
  { title: "Feeding a growing world", subtitle: "Food and beverage industry solutions", image: "https://images.unsplash.com/photo-1581091215367-59ab6bdf3f04" },
  { title: "Decarbonizing shipping", subtitle: "Sustainable maritime operations", image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec" },
  { title: "Energy transition partner", subtitle: "Smart oil and gas operations", image: "https://images.unsplash.com/photo-1581091012184-7f8e8b9c28c1" },
  { title: "Future of energy", subtitle: "Next-generation power systems", image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231" },
  { title: "Smart manufacturing", subtitle: "Industry 4.0 automation", image: "https://images.unsplash.com/photo-1581092334394-4c6c8e3e5c98" },

  { title: "Medical electronics", subtitle: "Life-critical systems", image: "https://images.unsplash.com/photo-1580281658629-30c3c49c7a45" },
  { title: "Aerospace systems", subtitle: "Electronics for extreme environments", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa" },
  { title: "Transport & mobility", subtitle: "Electrified transport platforms", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a" },
  { title: "Data centers", subtitle: "High-efficiency power control", image: "https://images.unsplash.com/photo-1581090700227-1c065c2b0e5b" },
  { title: "Smart grids", subtitle: "Resilient energy infrastructure", image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b" },

  { title: "Water management", subtitle: "Efficient treatment systems", image: "https://images.unsplash.com/photo-1509395062183-67c5ad6faff9" },
  { title: "Semiconductor fabs", subtitle: "Precision process control", image: "https://images.unsplash.com/photo-1581092918367-6c65b2c1b61b" },
  { title: "Mining operations", subtitle: "Rugged industrial electronics", image: "https://images.unsplash.com/photo-1505483531331-3df4d0d7c6ab" },
  { title: "Oil & gas upstream", subtitle: "Mission-critical reliability", image: "https://images.unsplash.com/photo-1581090700227-1c065c2b0e5b" },
  { title: "Chemical processing", subtitle: "Safe and scalable automation", image: "https://images.unsplash.com/photo-1581090700227-1c065c2b0e5b" },

  { title: "Battery systems", subtitle: "Energy storage electronics", image: "https://images.unsplash.com/photo-1581090700227-1c065c2b0e5b" },
  { title: "Rail infrastructure", subtitle: "Electrified rail solutions", image: "https://images.unsplash.com/photo-1502877338535-766e1452684a" },
  { title: "Renewables", subtitle: "Wind and solar platforms", image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231" },
  { title: "Defense systems", subtitle: "Secure electronics platforms", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa" },
  { title: "Industrial control", subtitle: "Continuous operation systems", image: "https://images.unsplash.com/photo-1581092334394-4c6c8e3e5c98" },
];

const VISIBLE = 5;
const CARD_WIDTH = 320;
const GAP = 16;

const Product: React.FC = () => {
  const [index, setIndex] = useState(0);

  const maxIndex = cards.length - VISIBLE;

  const next = () => {
    setIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prev = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className="bg-background py-24 overflow-hidden">
      <div className="max-w-full mx-auto px-6">

        {/* HEADER */}
        <div className="pl-20 flex items-end justify-between">
          <div className="max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-semibold text-text leading-tight">
              Enabling industries to be more sustainable and
              <br />
              resource-efficient
            </h2>

            <p className="mt-6 text-text-light max-w-2xl">
              We help industries become more productive, efficient and sustainable
              so they can outperform — or as we say, outrun.
            </p>
          </div>

          {/* CONTROLS */}
          <div className="flex gap-3">
            <button
              onClick={prev}
              disabled={index === 0}
              className="h-12 w-12 rounded-full border border-border flex items-center justify-center text-xl disabled:opacity-30 hover:bg-background-dark transition"
            >
              ←
            </button>

            <button
              onClick={next}
              disabled={index === maxIndex}
              className="h-12 w-12 rounded-full border border-border flex items-center justify-center text-xl disabled:opacity-30 hover:bg-background-dark transition"
            >
              →
            </button>
          </div>
        </div>

        {/* SLIDER */}
        <div className="mt-16 overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={{
              transform: `translateX(-${index * (CARD_WIDTH + GAP)}px)`,
            }}
          >
            {cards.map((card, i) => (
              <div
                key={i}
                className="mr-4 shrink-0"
                style={{ width: CARD_WIDTH }}
              >
                <div
                  className="relative h-[500px] rounded-lg overflow-hidden bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.15)), url('${card.image}')`,
                  }}
                >
                  <div className="absolute bottom-0 p-6 bg-[#000] w-full h-full">
                    <h3 className="text-xl font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/85 ">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-5">
          <button className="inline-flex items-center gap-2 rounded-full bg-[#A64D4D] px-6 py-3 text-sm font-medium text-text-inverse hover:bg-primary-hover transition font-semibold">
            Explore all industries
            <span className="text-lg">→</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Product;

