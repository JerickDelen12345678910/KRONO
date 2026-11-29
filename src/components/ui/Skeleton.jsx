import { useLocation } from "react-router-dom";

function resolveVariant(pathname, explicitVariant) {
  if (explicitVariant && explicitVariant !== "auto") return explicitVariant;
  if (pathname.startsWith("/schedule")) return "scheduler";
  if (pathname.startsWith("/fitness")) return "fitness";
  if (pathname.startsWith("/map")) return "map";
  if (pathname.startsWith("/account")) return "account";
  return "home";
}

export function PageSkeleton({ variant = "auto" }) {
  let pathname = "/";
  try {
    pathname = useLocation().pathname || "/";
  } catch (_) {}
  const mode = resolveVariant(pathname, variant);

  if (mode === "scheduler") {
    return (
      <div className="krono-skel-page" role="status" aria-label="Loading schedule">
        <div className="krono-skel-card">
          <div className="krono-skel-row" style={{ justifyContent: "space-between" }}>
            <span className="krono-skel-line w-40" />
            <span className="krono-skel-badge" />
          </div>
          <div className="krono-skel-week">
            {Array.from({ length: 7 }).map((_, i) => <span key={i} className="krono-skel-day" />)}
          </div>
        </div>
        <div className="krono-skel-card">
          <div className="krono-skel-timeline-row"><span className="krono-skel-time" /><span className="krono-skel-event" /></div>
          <div className="krono-skel-timeline-row"><span className="krono-skel-time" /><span className="krono-skel-event tall" /></div>
          <div className="krono-skel-timeline-row"><span className="krono-skel-time" /><span className="krono-skel-event" /></div>
        </div>
      </div>
    );
  }

  if (mode === "fitness") {
    return (
      <div className="krono-skel-page" role="status" aria-label="Loading fitness">
        <div className="krono-skel-card">
          <div className="krono-skel-pills">
            <span className="krono-skel-pill" />
            <span className="krono-skel-pill" />
            <span className="krono-skel-pill" />
          </div>
          <div className="krono-skel-grid">
            <span className="krono-skel-tile" />
            <span className="krono-skel-tile" />
            <span className="krono-skel-tile" />
            <span className="krono-skel-tile" />
          </div>
        </div>
        <div className="krono-skel-card">
          <span className="krono-skel-line w-65" />
          <span className="krono-skel-line w-90" />
          <span className="krono-skel-line w-75" />
        </div>
        <div className="krono-skel-card">
          <span className="krono-skel-line w-40" />
          <div className="krono-skel-chart" />
        </div>
      </div>
    );
  }

  if (mode === "map") {
    return (
      <div className="krono-skel-page" role="status" aria-label="Loading map">
        <div className="krono-skel-card">
          <span className="krono-skel-input" />
          <span className="krono-skel-input" />
          <div className="krono-skel-pills">
            <span className="krono-skel-pill" />
            <span className="krono-skel-pill" />
          </div>
        </div>
        <div className="krono-skel-map-canvas" />
        <div className="krono-skel-card">
          <span className="krono-skel-line w-55" />
          <span className="krono-skel-block" />
        </div>
      </div>
    );
  }

  if (mode === "account") {
    return (
      <div className="krono-skel-page" role="status" aria-label="Loading account">
        <div className="krono-skel-card" style={{ alignItems: "center", textAlign: "center" }}>
          <span className="krono-skel-avatar" />
          <span className="krono-skel-line w-55" />
          <span className="krono-skel-line w-40" />
        </div>
        <div className="krono-skel-card">
          <span className="krono-skel-block" />
          <span className="krono-skel-block" />
          <span className="krono-skel-block" />
        </div>
      </div>
    );
  }

  // Default: Home Overview + Today Schedule Skeleton
  return (
    <div className="krono-skel-page" role="status" aria-label="Loading home overview">
      <div className="krono-skel-card krono-skel-overview-highlight">
        <div className="krono-skel-row" style={{ justifyContent: "space-between" }}>
          <span className="krono-skel-line w-40" />
          <span className="krono-skel-badge" />
        </div>
        <div className="krono-skel-grid">
          <span className="krono-skel-tile" />
          <span className="krono-skel-tile" />
          <span className="krono-skel-tile" />
          <span className="krono-skel-tile" />
        </div>
      </div>
      <div className="krono-skel-card">
        <span className="krono-skel-line w-55" />
        <span className="krono-skel-block" />
        <span className="krono-skel-block" />
      </div>
    </div>
  );
}