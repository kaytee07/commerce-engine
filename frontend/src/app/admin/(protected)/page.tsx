export default function AdminPage() {
  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-heading">
        <div>
          <p className="admin-eyebrow">{today}</p>
          <h1>Store overview</h1>
          <p>Your store’s essential signals will live here.</p>
        </div>
        <button className="admin-secondary-button" type="button" disabled>
          Export report
        </button>
      </div>

      <section className="admin-analytics-empty">
        <div className="admin-empty-visual" aria-hidden="true">
          <div className="admin-chart-axis">
            <span />
            <span />
            <span />
            <span />
          </div>
          <svg viewBox="0 0 540 180" role="presentation">
            <path
              d="M4 160 C72 155 92 130 145 137 S238 116 275 119 S340 90 382 98 S455 58 536 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className="admin-chart-end" />
        </div>

        <div className="admin-empty-copy">
          <span className="admin-empty-kicker">Analytics is ready</span>
          <h2>Your first order starts the story.</h2>
          <p>
            Revenue, order volume, conversion, and product performance will
            appear here as real activity arrives.
          </p>
          <div className="admin-empty-meta">
            <span>
              <i className="admin-status-dot" />
              Live data
            </span>
            <span>No sample metrics</span>
          </div>
        </div>
      </section>

      <section className="admin-next-steps">
        <div className="admin-section-heading">
          <div>
            <p className="admin-eyebrow">Store setup</p>
            <h2>Prepare for the first sale</h2>
          </div>
          <span>0 of 3 complete</span>
        </div>
        <div className="admin-step-grid">
          {[
            ["01", "Add your catalog", "Create products, pricing, and inventory."],
            ["02", "Review checkout", "Confirm delivery and payment settings."],
            ["03", "Open the storefront", "Preview the customer buying experience."],
          ].map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <button type="button" disabled>
                Coming next <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
