import { useEffect, useState } from "react";
import { features } from "../data/featuresData";


export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    window.innerWidth < 768
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <div className="mb-16 text-center">
        <span className="text-sm font-medium text-[#FFC801]">
          Platform Capabilities
        </span>

        <h2 className="mt-4 font-mono text-4xl font-bold md:text-5xl">
          Built For Modern AI Operations
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-slate-300">
          Powerful tools engineered for scale,
          performance and intelligent automation.
        </p>
      </div>

      {/* MOBILE ACCORDION */}

      {isMobile ? (
        <div className="space-y-4">
          {features.map((item, index) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <button
                onClick={() =>
                  setActiveIndex(
                    activeIndex === index
                      ? -1
                      : index
                  )
                }
                className="flex w-full items-center justify-between px-5 py-5 text-left"
              >
                <span className="font-semibold">
                  {item.title}
                </span>

                <span
                  className={`transition-transform duration-300 ${
                    activeIndex === index
                      ? "rotate-180"
                      : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out ${
                  activeIndex === index
                    ? "max-h-40 px-5 pb-5"
                    : "max-h-0"
                } overflow-hidden`}
              >
                <p className="text-slate-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* DESKTOP BENTO GRID */

        <div className="grid gap-6 md:grid-cols-2">
          {features.map((item, index) => (
            <div
              key={item.title}
              onMouseEnter={() =>
                setActiveIndex(index)
              }
              className={`group cursor-pointer rounded-3xl border p-8 transition-all duration-300 ease-out ${
                activeIndex === index
                  ? "border-[#FFC801] bg-[#114C5A]"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFC801]/10">
                <img
                    src={item.icon}
                    alt={item.title}
                    className="h-7 w-7"
                />
                </div>

              <h3 className="mb-4 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}