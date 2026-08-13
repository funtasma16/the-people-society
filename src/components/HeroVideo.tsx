"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const DESKTOP_SRC = "/hero-loop.mp4";
const MOBILE_SRC = "/hero-loop-mobile.mp4";
const POSTER_SRC = "/hero-poster.jpg";

/**
 * Renders the hero loop onto a canvas so native browser play/skip chrome
 * (iOS / Low Power Mode) never appears on screen. The <video> stays hidden.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const src = isMobile ? MOBILE_SRC : DESKTOP_SRC;
    let raf = 0;
    let running = true;
    let painted = false;

    const prepare = () => {
      video.controls = false;
      video.removeAttribute("controls");
      video.defaultMuted = true;
      video.muted = true;
      video.volume = 0;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
    };

    const playNow = () => {
      prepare();
      if (reduceMotion.matches) {
        video.pause();
        video.currentTime = 0;
        return;
      }
      const attempt = video.play();
      if (attempt) void attempt.catch(() => undefined);
    };

    const draw = () => {
      if (!running) return;
      if (video.readyState >= 2 && video.videoWidth > 0) {
        if (
          canvas.width !== video.videoWidth ||
          canvas.height !== video.videoHeight
        ) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        if (!painted) {
          painted = true;
          setLive(true);
        }
      }
      raf = window.requestAnimationFrame(draw);
    };

    prepare();
    if (video.getAttribute("src") !== src) {
      video.src = src;
      video.load();
    }
    playNow();
    raf = window.requestAnimationFrame(draw);

    const onReady = () => playNow();
    const onGesture = () => {
      playNow();
      if (!video.paused) {
        window.removeEventListener("pointerdown", onGesture);
        window.removeEventListener("touchstart", onGesture);
        window.removeEventListener("click", onGesture);
        window.removeEventListener("scroll", onGesture);
      }
    };

    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    video.addEventListener("playing", onReady);
    document.addEventListener("visibilitychange", onReady);
    reduceMotion.addEventListener("change", onReady);
    window.addEventListener("pointerdown", onGesture, { passive: true });
    window.addEventListener("touchstart", onGesture, { passive: true });
    window.addEventListener("click", onGesture, { passive: true });
    window.addEventListener("scroll", onGesture, { passive: true });

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      video.removeEventListener("playing", onReady);
      document.removeEventListener("visibilitychange", onReady);
      reduceMotion.removeEventListener("change", onReady);
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("click", onGesture);
      window.removeEventListener("scroll", onGesture);
    };
  }, []);

  return (
    <div
      className={cn(
        "hero-video-root absolute inset-0 overflow-hidden",
        live && "is-live",
      )}
    >
      {/* Hidden media element — never shown, so native chrome can't appear */}
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER_SRC}
        controls={false}
        controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
        src={MOBILE_SRC}
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        style={{ objectFit: "cover", width: "100%", height: "100%" }}
      />
      <img
        src={POSTER_SRC}
        alt=""
        aria-hidden="true"
        className="hero-video-poster pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
