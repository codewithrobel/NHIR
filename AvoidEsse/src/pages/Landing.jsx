import { useEffect, useRef } from "react";

export default function Landing() {
  const videoRef = useRef(null);
  useEffect(() => {
    const textElement = document.getElementById("scrolling-text");
    if (!textElement) return;
    const onScroll = () => {
      const scrollY = window.scrollY;
      const triggerDistance = window.innerHeight * 0.8;
      const progress = Math.min(scrollY / triggerDistance, 1);
      const scale = 1 - progress * 0.9;
      const translateY = -progress * (window.innerHeight * 0.4);
      textElement.style.transform = `translate(-50%, -50%) translateY(${translateY}px) scale(${scale})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const tryPlay = async () => {
      try {
        await v.play();
      } catch (e) {
        // Autoplay might be blocked if not muted; ensure muted is true
        v.muted = true;
        try { await v.play(); } catch {}
      }
    };
    if (v.readyState >= 2) tryPlay(); else v.onloadeddata = tryPlay;
  }, []);

  return (
    <div>
      <style>{`
        html { background-color: black; }
        html, body { margin: 0; padding: 0; font-family: system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen,Ubuntu,Cantarell,'Open Sans','Helvetica Neue',sans-serif; }
        .bg-video {
          position: fixed; top: 50%; left: 50%; width: auto; height: 100vh; min-width: 100vw; min-height: 100vh; transform: translate(-50%, -50%); object-fit: cover; z-index: -1; pointer-events: none;
        }
        .overlay { position: fixed; inset: 0; z-index: 0; background: rgba(0,0,0,0.35); pointer-events:none; }
        #scrolling-text { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%) scale(1); color: #fff; font-size: clamp(2.5rem, 20vw, 250px); font-weight: 700; text-align: center; z-index: 1; margin: 0; text-shadow: 0 4px 20px rgba(0,0,0,0.5); will-change: transform; }
        .page-content { position: relative; z-index: 1; color: #fff; }
        .hero { height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 0 1rem; }
        .card { background: rgba(0,0,0,0.45); padding: 2rem; border-radius: 12px; max-width: 800px; box-shadow: 0 8px 32px rgba(0,0,0,0.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1); }
      `}</style>

      <video ref={videoRef} id="bgVideo" className="bg-video" autoPlay muted loop playsInline preload="auto">
        <source src="public/BgVideo.mp4" type="video/mp4" />
      </video>

      <div className="overlay" />

      <h1 id="scrolling-text">AvoidEsse</h1>

      <div style={{ height: "150vh" }} />

      <div className="page-content">
        <div className="hero">
          <div className="card">
            <h1>Background video demo</h1>
            <p>This video is fixed and loops in the background.</p>
          </div>
        </div>
        <div className="hero">
          <div className="card">
            <h2>More content</h2>
            <p>Scroll down to see the video stay fixed behind everything.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


