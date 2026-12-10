import { useEffect, useRef } from "react";

// Project a rotating torus knot onto a responsive, high-DPI canvas.
export default function Signal() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, strength: 0, target: 0 };
    function aim(event) {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.target = 1;
    }
    function release() { pointer.target = 0; }
    function touchEnd(event) { if (event.pointerType !== "mouse") release(); }
    const events = { pointermove: aim, pointerdown: aim, pointerenter: aim, pointerleave: release, pointercancel: release, pointerup: touchEnd };
    for (const [type, handler] of Object.entries(events)) canvas.addEventListener(type, handler);
    let frame;
    let visible = true;
    function draw(time = 0) {
      cancelAnimationFrame(frame);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      pointer.strength += ((reduced.matches ? 0 : pointer.target) - pointer.strength) * 0.1;
      const spin = reduced.matches ? 0.4 : time * 0.00012;
      for (let strand = 0; strand < 16; strand++) {
        const offset = strand * Math.PI / 8;
        ctx.beginPath();
        ctx.strokeStyle = strand < 8 ? "#68e5dc" : "#9692fc";
        ctx.globalAlpha = 0.36 + 0.18 * Math.cos(offset);
        for (let i = 0; i <= 192; i++) {
          const t = i * Math.PI / 96;
          const radius = 1.65 + 0.65 * Math.cos(3*t) + 0.18 * Math.cos(offset);
          const x = radius * Math.cos(2*t), y = radius * Math.sin(2*t);
          const z = 0.8 * Math.sin(3*t) + 0.18 * Math.sin(offset);
          const a = x * Math.cos(spin) - y * Math.sin(spin);
          const b = x * Math.sin(spin) + y * Math.cos(spin);
          const scale = Math.min(w/5.6,h/3.5);
          const px = w/2 + a*scale, py = h/2 + (b*0.52 + z*0.83)*scale;
          const dx = pointer.x - px, dy = pointer.y - py;
          const radiusOfInfluence = Math.max(50, scale * 1.65);
          const pull = 0.40 * pointer.strength * Math.exp(-(dx*dx + dy*dy) / radiusOfInfluence**2);
          if (i === 0) ctx.moveTo(px + dx*pull, py + dy*pull);
          else ctx.lineTo(px + dx*pull, py + dy*pull);
        }
        ctx.stroke();
      }
      if (!reduced.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
    }
    const refresh = () => draw(performance.now());
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    observer.observe(canvas);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    reduced.addEventListener("change",refresh);
    document.addEventListener("visibilitychange",refresh);
    return () => { for (const [type, handler] of Object.entries(events)) canvas.removeEventListener(type, handler); cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); reduced.removeEventListener("change",refresh); document.removeEventListener("visibilitychange",refresh); };
  }, []);
  return <canvas className="signal" ref={ref} aria-hidden="true"/>;
}
