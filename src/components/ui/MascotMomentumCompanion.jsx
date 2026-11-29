import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Krono3DMascot } from "./Krono3DMascot";

const OUCH_LINES = [
  "Aray! Masakit!",
  "Grabe makahagis!",
  "Whoa, dahan-dahan!",
  "Aray ko po, nabato!"
];

function resolveCompanion(pathname) {
  if (pathname.startsWith("/fitness")) return { variant: "titan", action: "lift", label: "Fitness" };
  if (pathname.startsWith("/map")) return { variant: "atlas", action: "walk", label: "Route" };
  return { variant: "chrono", action: "wave", label: "Schedule" };
}

const ALLOWED_PREFIXES = ["/schedule", "/fitness", "/map"];

export function MascotMomentumCompanion() {
  const { pathname } = useLocation();
  const isVisible = ALLOWED_PREFIXES.some((p) => pathname.startsWith(p));
  const companion = resolveCompanion(pathname);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [rot, setRot] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [bubble, setBubble] = useState("");
  const [popKey, setPopKey] = useState(0);

  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0, lastX: 0, lastY: 0, lastT: 0, vx: 0, vy: 0 });
  const rafRef = useRef(null);
  const bubbleTimer = useRef(null);

  const showBubble = (text) => {
    setBubble(text);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(""), 1900);
  };

  useEffect(() => { setPopKey((k) => k + 1); }, [pathname]);
  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
  }, []);

  const clampPos = (x, y) => {
    const maxLeft = -(window.innerWidth - 96);
    const maxUp = -(window.innerHeight - 170);
    return { x: Math.max(maxLeft, Math.min(10, x)), y: Math.max(maxUp, Math.min(10, y)) };
  };

  const onPointerDown = (e) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    const now = performance.now();
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y, lastX: e.clientX, lastY: e.clientY, lastT: now, vx: 0, vy: 0 };
    setDragging(true);
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    const now = performance.now();
    const dt = Math.max(8, now - d.lastT);
    d.vx = ((e.clientX - d.lastX) / dt) * 16;
    d.vy = ((e.clientY - d.lastY) / dt) * 16;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.lastT = now;
    setPos(clampPos(d.origX + (e.clientX - d.startX), d.origY + (e.clientY - d.startY)));
    setRot(Math.max(-28, Math.min(28, d.vx * 1.4)));
  };

  const onPointerUp = () => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    setDragging(false);
    let { x, y } = pos;
    let { vx, vy } = d;
    if (Math.hypot(vx, vy) > 7) {
      showBubble(OUCH_LINES[Math.floor(Math.random() * OUCH_LINES.length)]);
      setPopKey((k) => k + 1);
    }
    const maxLeft = -(window.innerWidth - 96);
    const maxUp = -(window.innerHeight - 170);
    const step = () => {
      vx *= 0.91;
      vy *= 0.91;
      x += vx;
      y += vy;
      if (x < maxLeft) { x = maxLeft; vx = -vx * 0.65; }
      if (x > 10) { x = 10; vx = -vx * 0.65; }
      if (y < maxUp) { y = maxUp; vy = -vy * 0.65; }
      if (y > 10) { y = 10; vy = -vy * 0.65; }
      setPos({ x, y });
      setRot(Math.max(-35, Math.min(35, vx * 1.8)));
      if (Math.hypot(vx, vy) > 0.45) rafRef.current = requestAnimationFrame(step);
      else setRot(0);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  if (!isVisible) return null;

  return (
    <div
      className="krono-momentum-companion"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${rot}deg) scale(${dragging ? 1.12 : 1})`,
        transition: dragging ? "none" : "transform 0.12s ease-out",
        touchAction: "none"
      }}
    >
      {bubble && <div className="krono-mascot-ouch-bubble krono-pop-in" role="status">{bubble}</div>}
      <div key={`${companion.variant}-${popKey}`} className="krono-momentum-spring-body">
        <Krono3DMascot variant={companion.variant} action={companion.action} size={76} />
      </div>
    </div>
  );
}