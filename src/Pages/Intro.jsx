import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Intro() {
  const navigate = useNavigate();

  const avatarRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const btnRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        avatarRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(
          titleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          textRef.current,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.4"
        )
        .fromTo(
          btnRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5 },
          "-=0.3"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* dotted background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:18px_18px]" />

      {/* content */}
      <div className="relative z-10 w-full max-w-sm px-6 text-center">
        {/* avatar */}
        <div
          ref={avatarRef}
          className="mx-auto w-28 h-28 rounded-full flex items-center justify-center
                     bg-gradient-to-br from-[#ff4d8d] to-[#7a1d3f]
                     shadow-[0_0_60px_rgba(255,77,141,0.6)] overflow-hidden  mb-6"
        >
          <img
            src="../Frontimg.jpeg"
            alt="cute avatar"
            className=" w-full h-full object-cover"
          />
        </div>

        {/* title */}
        <h1
          ref={titleRef}
          className="text-4xl text-[#ff4d8d] mb-2"
          style={{ fontFamily: "Pacifico, cursive" }}
        >
          Hey Beautiful Nisha
        </h1>

        {/* subtitle */}
        <p
          ref={textRef}
          className="text-gray-300 text-sm mb-8"
          style={{padding:"12px "}}
        >
          Do you even know how cute you are?
        </p>

        {/* button */}
        <button
          ref={btnRef}
          onClick={() => navigate("/loading")}
          className="
            w-[50%] px-6 py-6 rounded-full text-white font-medium text-lg
            bg-gradient-to-r from-[#ff4d8d] to-[#ff8fb3]
            shadow-[0_10px_40px_rgba(255,77,141,0.5)]
            active:scale-95 transition
          "
        >
          Open My Heart 🤍
        </button>
      </div>
    </div>
  );
}
