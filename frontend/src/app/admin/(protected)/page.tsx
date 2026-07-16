import { getAnalyticsOverview } from "@/lib/admin/backend";

const FUNNEL_LABEL: Record<string, string> = {
  PENDING_PAYMENT: "Pending payment",
  PAID: "Paid",
  CANCELLED: "Cancelled",
  FAILED: "Failed",
};

const CONVERSION_FUNNEL_LABEL: Record<string, string> = {
  PRODUCT_VIEWED: "Product viewed",
  ADDED_TO_CART: "Added to cart",
  CHECKOUT_STARTED: "Checkout started",
  ORDER_PLACED: "Order placed",
};

const CONVERSION_FUNNEL_ORDER = [
  "PRODUCT_VIEWED",
  "ADDED_TO_CART",
  "CHECKOUT_STARTED",
  "ORDER_PLACED",
] as const;

function formatMoney(amountMinorUnits: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(amountMinorUnits / 100);
}

export default async function AdminPage() {
  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const overview = await getAnalyticsOverview();
  const hasSales = overview.ordersAllTime > 0;
  const maxDailyRevenue = Math.max(
    1,
    ...overview.dailySales.map((day) => day.revenue),
  );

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

      <section className="admin-analytics-panel admin-conversion-funnel">
        <h2>Conversion funnel (last 30 days)</h2>
        <ul className="admin-funnel-list">
          {CONVERSION_FUNNEL_ORDER.map((step) => (
            <li key={step}>
              <span>{CONVERSION_FUNNEL_LABEL[step]}</span>
              <strong>{overview.funnelEvents[step]}</strong>
            </li>
          ))}
        </ul>
      </section>

      {!hasSales ? (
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
      ) : (
        <>
          <section
            className="admin-catalog-summary admin-analytics-summary"
            aria-label="Sales summary"
          >
            <div>
              <span>Revenue (all time)</span>
              <strong>
                {formatMoney(overview.revenueAllTime, overview.currency)}
              </strong>
            </div>
            <div>
              <span>Orders (all time)</span>
              <strong>{overview.ordersAllTime}</strong>
            </div>
            <div>
              <span>Average order value</span>
              <strong>
                {formatMoney(overview.averageOrderValue, overview.currency)}
              </strong>
            </div>
            <div>
              <span>Revenue (last 30 days)</span>
              <strong>
                {formatMoney(overview.revenueLast30Days, overview.currency)}
              </strong>
            </div>
          </section>

          <section className="admin-analytics-grid">
            <div className="admin-analytics-panel">
              <h2>Order funnel</h2>
              <ul className="admin-funnel-list">
                {Object.entries(overview.funnel).map(([status, count]) => (
                  <li key={status}>
                    <span>{FUNNEL_LABEL[status] ?? status}</span>
                    <strong>{count}</strong>
                  </li>
                ))}
              </ul>
            </div>

            <div className="admin-analytics-panel">
              <h2>Top products</h2>
              {overview.topProducts.length === 0 ? (
                <p>No paid orders yet.</p>
              ) : (
                <ul className="admin-top-products-list">
                  {overview.topProducts.map((product) => (
                    <li key={product.productName}>
                      <span>{product.productName}</span>
                      <span>{product.quantitySold} sold</span>
                      <strong>
                        {formatMoney(product.revenue, overview.currency)}
                      </strong>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="admin-analytics-panel admin-daily-sales">
            <h2>Daily sales (last 30 days)</h2>
            <div className="admin-daily-sales-bars">
              {overview.dailySales.map((day) => (
                <div
                  className="admin-daily-sales-bar"
                  key={day.date}
                  title={`${day.date}: ${formatMoney(day.revenue, overview.currency)} across ${day.orders} order(s)`}
                >
                  <span
                    style={{
                      height: `${Math.max(4, (day.revenue / maxDailyRevenue) * 100)}%`,
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      )}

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
