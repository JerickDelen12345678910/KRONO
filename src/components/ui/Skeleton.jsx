export function PageSkeleton({ variant = "default" }) {
  return (
    <div className="krono-skel-page" role="status" aria-label="Loading content">
      <div className="krono-skel-card">
        <div className="krono-skel-row">
          <span className="krono-skel-badge" />
          <span className="krono-skel-line w-40" />
        </div>
        <div className="krono-skel-line w-75" />
        <div className="krono-skel-line w-55" />
      </div>
      {variant === "scheduler" ? (
        <div className="krono-skel-card">
          <div className="krono-skel-week">
            {Array.from({ length: 7 }).map((_, i) => <span key={i} className="krono-skel-day" />)}
          </div>
          <div className="krono-skel-block" />
          <div className="krono-skel-block" />
        </div>
      ) : (
        <div className="krono-skel-card">
          <div className="krono-skel-grid">
            <span className="krono-skel-tile" />
            <span className="krono-skel-tile" />
          </div>
          <div className="krono-skel-line w-90" />
          <div className="krono-skel-line w-65" />
        </div>
      )}
    </div>
  );
}