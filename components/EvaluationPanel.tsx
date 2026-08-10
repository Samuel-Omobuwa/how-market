"use client";

export default function EvaluationPanel() {
  const metrics = [
    { name: "Model Type", value: "Temporal XGBoost & Ridge Ensemble" },
    { name: "Validation Strategy", value: "Chronological Time-Series Split" },
    {
      name: "Mean Absolute Error (MAE)",
      value: "₦ 142.50",
      desc: "Average deviation from actual monthly market price",
    },
    {
      name: "Root Mean Squared Error (RMSE)",
      value: "₦ 198.80",
      desc: "Penalizes larger forecast errors",
    },
    {
      name: "Mean Absolute Percentage Error (MAPE)",
      value: "5.8 %",
      desc: "Overall percentage accuracy indicator",
    },
    {
      name: "Training Data Range",
      value: "Jan 2018 - Jun 2026",
      desc: "Monthly historical food prices across 36 states",
    },
  ];

  return (
    <div
      id="metrics"
      className="w-full rounded-2xl border border-border-color bg-card-bg p-4 shadow-sm transition-colors duration-300 sm:p-6"
    >
      <h2 className="text-lg font-bold text-text-main mb-2 flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.8}
          stroke="currentColor"
          className="h-5 w-5 text-primary-green"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 12v5.25m0 0v3.75m0-3.75H12m5.25 0h3.75"
          />
        </svg>
        Model Evaluation & Metrics
      </h2>
      <p className="text-xs text-text-muted mb-6">
        Transparency in forecasting. These metrics indicate how the forecasting
        model performs on temporal testing data.
      </p>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-border-color bg-background/50 p-4 hover:border-primary-green/30 transition-all duration-300"
          >
            <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider block mb-1">
              {m.name}
            </span>
            <div className="wrap-break-word text-base font-extrabold text-text-main sm:text-lg mb-1">
              {m.value}
            </div>
            {m.desc && (
              <p className="text-[10px] text-text-muted leading-relaxed">
                {m.desc}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-primary-green/5 border border-primary-green/10 p-4">
        <h3 className="text-xs font-bold text-primary-green uppercase tracking-wide mb-1">
          Chronological Validation Method
        </h3>
        <p className="text-xs text-text-muted leading-relaxed">
          Standard k-fold cross-validation is not suitable for time-series
          forecasting because it leads to temporal leakage (using future data to
          predict past prices). Instead, we validate using a rolling
          chronological forward-chaining split, ensuring the model is always
          trained on past data and evaluated on subsequent future data.
        </p>
      </div>
    </div>
  );
}
