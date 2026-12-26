"use client";

import React, { useEffect, useRef, useState } from "react";
import { markIntroReady } from "@/hooks/use-intro-ready";

const SEEN_KEY = "pl-intro-played";

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // private mode etc. — loader simply replays, nothing breaks
  }
}

export function InitialLoader() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("starting");
  const [fading, setFading] = useState(false);
  // Start false so the first client render matches the server HTML.
  // The mount effect below checks sessionStorage and skips repeat visits.
  const [hidden, setHidden] = useState(false);
  const markedRef = useRef(false);

  const finish = () => {
    setHidden(true);
    rememberSeen();
    // Lift the curtain exactly once: waiting intro actors may start.
    if (!markedRef.current) {
      markedRef.current = true;
      markIntroReady();
    }
  };

  useEffect(() => {
    if (hidden) {
      if (!markedRef.current) {
        markedRef.current = true;
        markIntroReady();
      }
      return;
    }

    // Repeat visit in this tab: skip the boot. Runs after mount only, so
    // the first client render still matches the server HTML above.
    if (alreadySeen()) {
      const t = setTimeout(finish, 0);
      return () => clearTimeout(t);
    }

    // Real milestones only: each step completes when the browser reports
    // the work finished (fonts, first paint, window load). No timers
    // invent progress. On a fast connection this lifts almost instantly.
    // Two-stage lift: fonts + page load gate the curtain. The globe is
    // deliberately not a milestone: its chunk and first frame arrive on
    // their own signal (spinner fallback, then pop-in), so slow networks
    // show real text immediately instead of holding it behind the curtain.
    const milestones = [
      { id: "fonts", label: "fonts" },
      { id: "load", label: "page load" },
    ] as const;
    type MilestoneId = (typeof milestones)[number]["id"];

    const done = new Set<MilestoneId>();
    let cancelled = false;
    let lifted = false;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;

    const liftCurtain = () => {
      if (cancelled || lifted) return;
      lifted = true;
      setStatus("ready");
      setFading(true);
      // Content is already painted behind the curtain (final-frame gate
      // in complete()). Intro actors start now and play through the fade;
      // the curtain unmounts on transitionend. Timer is only a guard.
      if (!markedRef.current) {
        markedRef.current = true;
        markIntroReady();
      }
      fadeTimer = setTimeout(finish, 700);
    };

    const complete = (id: MilestoneId) => {
      if (cancelled || done.has(id)) return;
      done.add(id);
      setProgress(Math.round((done.size / milestones.length) * 85));
      const next = milestones.find((m) => !done.has(m.id));
      setStatus(next ? `waiting for ${next.label}` : "painting final frame");
      if (!next) {
        // Two presented frames with everything rendered behind the
        // curtain, then lift. rAF callbacks run before paint, so the
        // second frame guarantees the first was presented.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (cancelled) return;
            setProgress(100);
            liftCurtain();
          })
        );
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(
        () => complete("fonts"),
        () => complete("fonts")
      );
    } else {
      requestAnimationFrame(() => complete("fonts"));
    }

    const onLoad = () => complete("load");
    if (document.readyState === "complete") {
      requestAnimationFrame(onLoad);
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Safety cap: lift even if a milestone never reports, so a stuck
    // resource cannot trap the visitor behind the curtain.
    const safetyTimer = setTimeout(liftCurtain, 3000);

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 z-[300] bg-[#1A1A2E] flex flex-col items-center justify-center pointer-events-none"
      onTransitionEnd={(e) => {
        if (e.propertyName === "opacity") finish();
      }}
      style={{
        opacity: fading ? 0 : 1,
        transform: fading ? "scale(0.96)" : "scale(1)",
        transition:
          "opacity 0.4s cubic-bezier(0.76,0,0.24,1), transform 0.4s cubic-bezier(0.76,0,0.24,1)",
      }}
    >
      {/* Logo */}
      <div className="mb-8 animate-[fadeInUp_0.5s_ease_0.1s_both]">
        <div className="border-3 border-[#FF6B35] bg-[#0D0D1A] px-8 py-4 shadow-[6px_6px_0px_#FF6B35]">
          <span className="font-mono text-2xl md:text-3xl font-black text-white tracking-widest">
            PRATHAMESH<span className="text-[#FF6B35]">.</span>
          </span>
        </div>
      </div>

      {/* Terminal */}
      <div className="w-full max-w-sm animate-[fadeInUp_0.4s_ease_0.3s_both] px-4">
        <div className="border-2 border-[#FF6B35]/50 bg-[#0D0D1A] shadow-[4px_4px_0px_#7C3AED]">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[#FF6B35]/20">
            <div className="w-2 h-2 rounded-full bg-[#FF6B35]" />
            <div className="w-2 h-2 rounded-full bg-[#7C3AED]" />
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <div className="p-4 font-mono text-xs">
            <div className="text-[#FF6B35] mb-1">$ boot --portfolio</div>
            <div className="text-emerald-400 mb-1">
              [{progress}%] {status}
            </div>
            <div className="h-2 bg-[#1A1A2E] border border-[#FF6B35]/30 mt-3">
              <div
                className="h-full w-full origin-left bg-[#FF6B35]"
                style={{
                  transform: `scaleX(${progress / 100})`,
                  transition: "transform 0.2s ease-out",
                }}
              />
            </div>
            <div className="mt-2">
              <span className="w-2 h-3 bg-[#FF6B35] animate-pulse inline-block" />
            </div>
          </div>
        </div>
      </div>

      {/* Version */}
      <div className="mt-6 animate-[fadeIn_0.5s_ease_0.5s_both]">
        <span className="font-mono text-[10px] text-zinc-600 tracking-widest">
          v2.0.0 // devops engineer
        </span>
      </div>
    </div>
  );
}
