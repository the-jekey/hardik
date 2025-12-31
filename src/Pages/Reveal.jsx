import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const lines = [
  "You look adorable 💕",
  "You have the sweetest vibe ✨",
  "You make everything lighter 🌸",
  "You are naturally charming 💖",
];

export default function Reveal() {
  const navigate = useNavigate();
  const [revealed, setRevealed] = useState(
    Array(lines.length).fill(false)
  );

  const btnRefs = useRef([]);

  useEffect(() => {
    btnRefs.current.forEach((btn, i) => {
      if (revealed[i] && btn) {
        gsap.fromTo(
          btn,
          { scale: 0.95, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      }
    });
  }, [revealed]);

  const handleReveal = (index) => {
    if (!revealed[index]) {
      const updated = [...revealed];
      updated[index] = true;
      setRevealed(updated);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative overflow-hidden">
      
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:18px_18px]" />

      <div className="relative z-10 w-full max-w-sm text-center">

        {/* Heart icon */}
        <div className="mx-auto w-24 h-24 rounded-full flex items-center justify-center
                        bg-gradient-to-br from-pink-500 to-pink-300 overflow-hidden
                        shadow-[0_0_50px_rgba(255,77,141,0.6)] mb-6">
          <span className="text-3xl">
              <img src="../IMG1.jpeg " className="object-bottom w-full h-full" alt="" />
          </span>
        </div>

        {/* Title */}
        <h2
          className="text-3xl mb-1 text-white"
          style={{ fontFamily: "Pacifico, cursive", padding: "10px", paddingBottom:"12px" }}
        >
          Just for you Madam ji 
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          Tap each one to reveal
        </p>

        {/* Reveal buttons */}
        <div className="space-y-3">
          {lines.map((line, i) => (
            <button
              key={i}
              ref={(el) => (btnRefs.current[i] = el)}
              onClick={() => handleReveal(i)}
              className="
                w-full py-4 rounded-full
                bg-white/10 backdrop-blur
                border border-white/20
                text-white text-sm
                active:scale-95 transition
              "
               style={{padding:"16px ", marginBottom:"8px"}}
            >
              {revealed[i] ? line : "♡"}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/card")}
          className=" py 
            mt-18 w-[50%] py-4 rounded-full
            text-white font-medium
            bg-gradient-to-r from-[#ff4d8d] to-[#ff8fb3]
            shadow-[0_10px_40px_rgba(255,77,141,0.5)]
            active:scale-95 transition
          "
        >
          See more →
        </button>
      </div>
    </div>
  );
}
