"use client";

import { useEffect, useState } from "react";

type LoaderPhase = "visible" | "leaving" | "hidden";

export function BootLoader() {
  const [phase, setPhase] = useState<LoaderPhase>("visible");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasLoaded = window.sessionStorage.getItem("aldo-portfolio-loaded") === "true";
    const visibleFor = hasLoaded ? 0 : reducedMotion ? 300 : 1500;
    window.sessionStorage.setItem("aldo-portfolio-loaded", "true");

    let hideTimer = 0;
    let done = false;
    const leave = () => {
      if (done) return;
      done = true;
      setPhase("leaving");
      document.documentElement.dataset.booted = "true";
      window.dispatchEvent(new Event("boot-complete"));
      hideTimer = window.setTimeout(() => setPhase("hidden"), 260);
    };
    const leaveTimer = window.setTimeout(leave, visibleFor);
    const skip = () => leave();
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div className="boot-loader" data-state={phase} data-testid="boot-loader" role="status" aria-label="Loading portfolio">
      <div className="boot-loader-inner">
        <p>Loading portfolio</p>
        <div className="dino-stage" aria-hidden="true">
          <span className="dino-jumper"><span className="pixel-dino" /></span>
          <span className="pixel-cactus" />
        </div>
        <div className="boot-progress" role="progressbar" aria-label="Loading progress"><span /></div>
        <p className="boot-skip">Press any key to skip</p>
      </div>
    </div>
  );
}
