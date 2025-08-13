import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "../components/Navbar";

const images = {
  kreedakumbh: Object.values(import.meta.glob("/src/assets/images/kreedakumbh/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  aikyam: Object.values(import.meta.glob("/src/assets/images/aikyam/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  classroom: Object.values(import.meta.glob("/src/assets/images/classroom/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  groups: Object.values(import.meta.glob("/src/assets/images/groups/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  webathon: Object.values(import.meta.glob("/src/assets/images/webathon/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
  farewell: Object.values(import.meta.glob("/src/assets/images/farewell/*.{png,jpg,jpeg}", { eager: true, import: "default" })),
};

const sections = [
  { title: "Kreeda-Kumbh", desc: "🪩 A celebration of unity, talent, and energy — our biggest cultural event!", key: "kreedakumbh" },
  { title: "Aikyam 2.0", desc: "🪩 A celebration of unity, talent, and energy — our biggest cultural event!", key: "aikyam" },
  { title: "📚Classroom Chronicles", desc: "📸Memorable moments from our time together — from lectures to laughs.", key: "classroom" },
  { title: "🧩Group Galore", desc: "🎞Snapshots from every squad and circle — friends that became family.", key: "groups" },
  { title: "👨‍💻Webathon 2.0", desc: "💡 A throwback to our first technical adventure — code, chaos, and caffeine!", key: "webathon" },
  { title: "Farewell Moments 🎉", desc: "Bittersweet smiles, last hugs, and unforgettable goodbyes.", key: "farewell" },
];

const Memories = () => {
  const [visibleCounts, setVisibleCounts] = useState({});

  useEffect(() => {
    AOS.init({ duration: 800 });
    const init = {};
    sections.forEach((s) => (init[s.key] = 14));
    setVisibleCounts(init);
  }, []);

  const loadMore = (key) => {
    setVisibleCounts((prev) => ({
      ...prev,
      [key]: prev[key] + 10,
    }));
  };

  return (
    <>
      <Navbar />
      <section className="pt-24 min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-white to-gray-100">
        <h1 data-aos="fade-down" className="text-5xl md:text-7xl font-bold text-black tracking-tight mb-4">
          Echoes of ECE 2026
        </h1>
        <p data-aos="fade-up" className="text-lg md:text-xl text-gray-600 max-w-2xl">
          Not just a batch — a forever bond in memory, code, antennas and chaos.
        </p>
        <div className="mt-8 animate-bounce text-2xl text-purple-600">↓</div>
      </section>

      {sections.map((section, idx) => {
        const allImages = images[section.key] || [];
        const visible = visibleCounts[section.key] || 0;
        const visibleImages = allImages.slice(0, visible);

        const columns = [[], [], [], []];
        visibleImages.forEach((img, i) => {
          columns[i % 4].push(img);
        });

        return (
          <section key={idx} className="p-6 md:p-12 bg-white">
            <div className="text-center mb-8">
              <h2 data-aos="fade-down" className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-800 mb-4 leading-tight">
                {section.title}
              </h2>
              <p data-aos="fade-up" className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                {section.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 px-4">
              {columns.map((col, colIdx) => (
                <div key={colIdx} className="flex-1 min-w-[200px] flex flex-col gap-4">
                  {col.map((src, i) => (
                    <div
                      key={i}
                      data-aos="fade-up"
                      data-aos-delay={(i % 10) * 100}
                      className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
                    >
                      <img
                        src={src}
                        alt={`${section.title} ${i + 1}`}
                        className="w-full h-auto object-contain transition-transform duration-500 hover:scale-105 cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {visible < allImages.length && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => loadMore(section.key)}
                  className="px-6 py-2 bg-[#5e63b6] text-white rounded-lg shadow-md hover:scale-105 transition-transform"
                >
                  Load More
                </button>
              </div>
            )}
          </section>
        );
      })}

      {/* Footer Section */}
        <footer className="py-10 bg-gray-100 text-center text-sm text-gray-500">
        © IERT Electronics Department Batch 2022–26 · Signed off on DD/MM/YYYY <br />
        Made with ❤ by{" "}
        <a
          href="https://linkedin.com/in/yuvrajsingh001"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-blue-500"
        >
          Yuvraj
        </a>
      </footer>
    </>
  );
};

export default Memories;
