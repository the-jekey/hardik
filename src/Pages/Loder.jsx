// pages/Loader.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

export default function Loader() {
       const barRef = useRef(null);
       const navigate = useNavigate();
       const [percent, setPercent] = useState(0);


       useEffect(() => {
              let value = { p: 0 };

              const tl = gsap.timeline({
                     onComplete: () => {
                            setTimeout(() => {
                                   navigate("/reveal");
                            }, 500);
                     },
              });

              tl.to(value, {
                     p: 120,
                     duration: 10,
                     ease: "power1.inOut",
                     onUpdate: () => {
                            setPercent(Math.floor(value.p));
                            if (barRef.current) {
                                   barRef.current.style.width = `${value.p}%`;
                            }
                     },
              });

              return () => tl.kill();
       }, []);

       return (
              <div
                     style={{
                            minHeight: "100vh",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "24px",
                            background: "#0B0612",
                            color: "#fff",
                     }}
              >
                     <p style={{ marginBottom: "8px", opacity: 0.8 }}>
                            Measuring your cuteness…
                     </p>

                     <h2
                            style={{
                                   fontSize: "42px",
                                   color: "#FF4D8D",
                                   fontWeight: "700",
                                   marginBottom: "16px",
                            }}
                     >
                            {percent}%
                     </h2>

                     {/* Progress bar container */}
                     <div
                            style={{
                                   width: "100%",
                                   maxWidth: "320px",
                                   height: "12px",
                                   background: "#2A2A2A",
                                   borderRadius: "999px",
                                   overflow: "hidden",
                            }}
                     >
                            {/* Progress fill */}
                            <div
                                   ref={barRef}
                                   style={{
                                          height: "100%",
                                          width: "0%",
                                          background:
                                                 "linear-gradient(90deg, #FF4D8D, #FFB3C6)",
                                          borderRadius: "999px",
                                   }}
                            />
                     </div>

                     <p
                            style={{
                                   marginTop: "14px",
                                   fontSize: "13px",
                                   color: "#FF4D8D",
                            }}
                     >
                            ⚠ Too cute to handle
                     </p>
              </div>
       );
}
