import { useEffect, useRef, type ReactNode } from "react";

export function ScrollScene({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let restTimer: ReturnType<typeof setTimeout> | undefined;
    let previousScroll = window.scrollY;
    let activeTopic = "";
    const guides = Array.from(root.querySelectorAll<HTMLElement>("[data-robot-guide]"));
    const character = document.querySelector<HTMLElement>("[data-scroll-character]");
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-scroll-reveal], [data-scroll-group] > *"));

    const updateScroll = () => {
      frame = 0;
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
      root.style.setProperty("--reading-progress", String(progress));
      root.style.setProperty("--cover-shift", `${Math.min(window.scrollY * 0.14, 80)}px`);
      root.dataset['scrolling'] = window.scrollY > 80 ? "true" : "false";
      character?.style.setProperty("--robot-progress", String(progress));
      const distance = window.scrollY - previousScroll;
      if (character && Math.abs(distance) > 0.5) {
        character.dataset['direction'] = distance > 0 ? "down" : "up";
        character.dataset['moving'] = "true";
        clearTimeout(restTimer);
        restTimer = setTimeout(() => { character.dataset['moving'] = "false"; }, 350);
      }
      previousScroll = window.scrollY;
      let nearest: HTMLElement | undefined;
      let nearestDistance = Infinity;
      for (const guide of guides) {
        const rect = guide.getBoundingClientRect();
        const visible = rect.bottom > 80 && rect.top < window.innerHeight;
        guide.dataset['active'] = visible ? "true" : "false";
        guide.dataset['moving'] = !preference.matches && visible && Math.abs(distance) > 0.5 ? "true" : "false";
        guide.style.setProperty("--guide-travel", preference.matches ? "0px" : `${Math.max(-8, Math.min(8, (window.innerHeight * 0.4 - rect.top) * 0.035))}px`);
        if (visible && Math.abs(rect.top - window.innerHeight * 0.3) < nearestDistance) {
          nearest = guide;
          nearestDistance = Math.abs(rect.top - window.innerHeight * 0.3);
        }
      }
      const nextTopic = nearest?.dataset['robotGuide'];
      if (nextTopic && nextTopic !== activeTopic) {
        activeTopic = nextTopic;
        window.dispatchEvent(new CustomEvent("robot-topic-change", { detail: nextTopic }));
      }
      if (Math.abs(distance) > 0.5) {
        clearTimeout(guideTimer);
        guideTimer = setTimeout(() => { guides.forEach((guide) => { guide.dataset['moving'] = "false"; }); }, 350);
      }
    };
    let guideTimer: ReturnType<typeof setTimeout> | undefined;
    const scheduleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScroll);
    };
    const configureMotion = () => {
      observer?.disconnect();
      root.removeAttribute("data-motion-ready");
      if (preference.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          target.dataset['motionState'] = entry.isIntersecting ? "visible" : "waiting";
        }
      }, { threshold: 0.04, rootMargin: "-64px 0px -20px 0px" });
      targets.forEach((target, index) => {
        target.classList.add("scroll-reveal");
        target.style.setProperty("--reveal-delay", `${(index % 3) * 45}ms`);
        const rect = target.getBoundingClientRect();
        target.dataset['motionState'] = rect.top < window.innerHeight && rect.bottom > 64 ? "visible" : "waiting";
        observer?.observe(target);
      });
      root.dataset['motionReady'] = "true";
    };
    configureMotion();
    updateScroll();
    window.addEventListener("scroll", scheduleScroll, { passive: true });
    window.addEventListener("resize", scheduleScroll, { passive: true });
    preference.addEventListener("change", configureMotion);
    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(frame);
      clearTimeout(restTimer);
      clearTimeout(guideTimer);
      if (character) character.dataset['moving'] = "false";
      window.removeEventListener("scroll", scheduleScroll);
      window.removeEventListener("resize", scheduleScroll);
      preference.removeEventListener("change", configureMotion);
    };
  }, []);

  return (
    <article id="top" ref={rootRef} className="scroll-scene">
      <div aria-hidden="true" className="reading-trail pointer-events-none fixed left-1 top-1/2 z-10 h-44 w-2 -translate-y-1/2 sm:left-2">
        <div className="absolute inset-y-0 left-1/2 w-px bg-border" />
        <div className="reading-trail-fill absolute inset-y-0 left-1/2 w-px origin-top bg-primary" />
        {[0, 1, 2, 3, 4].map((tick) => <span key={tick} className={`absolute left-1/2 size-1 -translate-x-1/2 bg-primary/60 ${["top-0", "top-1/4", "top-1/2", "top-3/4", "bottom-0"][tick] ?? ""}`} />)}
        <span className="reading-trail-marker absolute left-0 top-0 size-2 border border-primary bg-background" />
      </div>
      {children}
    </article>
  );
}