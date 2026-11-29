import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Krono3DMascot } from './Krono3DMascot';

function resolveCompanion(pathname) {
  if (pathname.startsWith('/fitness')) {
    return { variant: 'titan', action: 'lift', label: 'Fitness Mode' };
  }
  if (pathname.startsWith('/map')) {
    return { variant: 'atlas', action: 'walk', label: 'Route Mode' };
  }
  return { variant: 'chrono', action: 'wave', label: 'Schedule Mode' };
}

export function MascotMomentumCompanion() {
  const { pathname } = useLocation();
  const companion = resolveCompanion(pathname);
  const [impulseKey, setImpulseKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, scale: 1 });
  const timerRef = useRef(null);

  const triggerMomentum = (clientX = null, clientY = null, el = null) => {
    let rx = -14;
    let ry = 18;
    let tx = -8;
    let ty = -18;

    if (clientX !== null && clientY !== null && el) {
      const rect = el.getBoundingClientRect();
      const nx = ((clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      ry = Math.round(nx * 28);
      rx = Math.round(-ny * 24);
      tx = Math.round(-nx * 14);
      ty = Math.round(-16 - Math.abs(ny) * 10);
    }

    setImpulseKey((k) => k + 1);
    setTilt({ rx, ry, tx, ty, scale: 1.16 });

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, scale: 1 });
    }, 340);
  };

  useEffect(() => {
    triggerMomentum();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname]);

  return (
    <button
      type="button"
      className="krono-momentum-companion"
      aria-label={`${companion.label} 3D Mascot`}
      title="Tap for 3D momentum"
      onClick={(e) => triggerMomentum(e.clientX, e.clientY, e.currentTarget)}
      style={{
        transform: `perspective(520px) translate3d(${tilt.tx}px, ${tilt.ty}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
      }}
    >
      <div key={`${companion.variant}-${impulseKey}`} className="krono-momentum-spring-body">
        <Krono3DMascot variant={companion.variant} action={companion.action} size={74} />
      </div>
    </button>
  );
}
