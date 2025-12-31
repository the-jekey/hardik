import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";

export default function Card() {
  const navigate = useNavigate();
  const contentRef = useRef(null);
  const btnRef = useRef(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;

    const tl = gsap.timeline();

    tl.fromTo(
      contentRef.current.children,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.18,
        ease: "power2.out",
      }
    ).fromTo(
      btnRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.4 },
      "+=0.3" // ✅ gap before button reveal
    );
  }, [opened]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black px-4 relative overflow-hidden">
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* Title */}
      <h2
        className="relative z-10 text-3xl mb-6 text-white"
        style={{ fontFamily: "Pacifico, cursive" }}
      >
        A little note for you Nisha
      </h2>

      {/* Card */}
      <div
        onClick={() => !opened && setOpened(true)}
        className="
          relative z-10 w-full max-w-sm rounded-2xl
          bg-gradient-to-br from-pink-200 to-pink-400
          shadow-[0_25px_70px_rgba(255,105,180,0.45)]
          cursor-pointer overflow-hidden
        "
      >
        {/* CLOSED STATE */}
        {!opened && (
          <div className="p-8 text-center flex flex-col items-center justify-center">
            <div className="mx-auto w-16 h-16 flex items-center justify-center mb-4">
              <span className="text-4xl">💗</span>
            </div>
            <p className="text-pink-700 text-xl font-medium">
              Tap to open
            </p>
          </div>
        )}

        {/* OPEN STATE */}
        {opened && (
          <div
            ref={contentRef}
            className="p-14 boxpadding  text-center space-y-4 tracking-tighter leading-5 text-black"
          >
            <p className="text-sm leading-relaxed opacity-0">
              Happy New Year to the most incredible woman I know! As we step into 2025,
              I want you to know how much your friendship means to me—you’ve been my rock,
              my confidante, and my constant source of laughter through it all.
            </p>

            <p className="text-sm leading-relaxed opacity-0">
              I hope this year brings you as much joy as you bring to everyone around you,
              filled with new adventures, achieved goals, and endless happiness.
            </p>

            <p className="text-sm leading-relaxed opacity-0">
              Thank you for being the person who knows me best and still stays by my side.
              I can’t wait to see all the amazing things you’ll accomplish this year.
            </p>

            <p className="text-sm leading-relaxed opacity-0">
              Let’s make 2025 our best chapter yet ✨
            </p>

            {/* EXTRA GAP BEFORE BUTTON */}
            <div className="pt-10">
              <button
                ref={btnRef}
                onClick={() => navigate("/final")}
                className="py
                  w-[50%] py-13 rounded-full
                  bg-black text-white font-medium
                  active:scale-95 transition
                  opacity-0
                "
              >
                One more thing →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
