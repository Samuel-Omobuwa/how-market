"use client";

interface ResultCardProps {
  commodity: string;
  location: string;
  latestPrice: number | null;
  predictedPrice: number | null;
  percentageChange: number | null;
  forecastPeriod: number;
}

export default function ResultCard({
  commodity,
  location,
  latestPrice,
  predictedPrice,
  percentageChange,
  forecastPeriod,
}: ResultCardProps) {
  if (
    latestPrice === null ||
    predictedPrice === null ||
    percentageChange === null
  ) {
    return (
      <div className="flex h-full min-h-55 flex-col items-center justify-center rounded-2xl border border-dashed border-border-color bg-card-bg p-4 text-center shadow-[0_12px_30px_rgba(26,37,44,0.04)] transition-colors duration-300 sm:p-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.2}
          stroke="currentColor"
          className="mb-3 h-12 w-12 text-primary-green/40"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
          />
        </svg>
        <h3 className="text-base font-bold text-text-main">
          No Forecast Generated Yet
        </h3>
        <p className="mt-1 max-w-60 text-xs text-text-muted">
          Select a food commodity and supported city above, then click Predict.
        </p>
      </div>
    );
  }

  const formatNaira = (num: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  const isPriceIncrease = percentageChange > 0;

  return (
    <div className="w-full rounded-2xl border border-border-color bg-card-bg p-4 shadow-[0_12px_30px_rgba(26,37,44,0.05)] transition-all duration-300 hover:border-primary-green/20 sm:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-border-color pb-3">
        <div className="min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-green">
            Active Prediction
          </span>
          <h2 className="wrap-break-word text-lg font-bold text-text-main">
            {commodity} in {location}
          </h2>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
            isPriceIncrease
              ? "bg-alert-red/10 text-alert-red"
              : "bg-primary-green/10 text-primary-green"
          }`}
        >
          {isPriceIncrease ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3.5 w-3.5"
            >
              <path
                fillRule="evenodd"
                d="M10 17a.75.75 0 0 1-.75-.75V5.612L5.29 9.77a.75.75 0 0 1-1.08-1.04l5.25-5.5a.75.75 0 0 1 1.08 0l5.25 5.5a.75.75 0 1 1-1.08 1.04l-3.96-4.158V16.25A.75.75 0 0 1 10 17Z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3.5 w-3.5"
            >
              <path
                fillRule="evenodd"
                d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z"
                clipRule="evenodd"
              />
            </svg>
          )}
          {isPriceIncrease ? "+" : ""}
          {percentageChange}%
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {/* Latest Price */}
        <div className="rounded-xl border border-border-color bg-linear-to-br from-light-gray to-card-bg p-3.5 transition-colors sm:p-4">
          <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider block mb-1">
            Current Price
          </span>
          <span className="text-xl font-extrabold text-text-main md:text-2xl">
            {formatNaira(latestPrice)}
          </span>
        </div>

        {/* Predicted Price */}
        <div className="rounded-xl border border-border-color bg-linear-to-br from-light-gray to-card-bg p-3.5 transition-colors sm:p-4">
          <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider block mb-1">
            Forecast ({forecastPeriod}{" "}
            {forecastPeriod === 1 ? "month" : "months"})
          </span>
          <span className="text-xl font-extrabold text-text-main md:text-2xl">
            {formatNaira(predictedPrice)}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl border border-neutral-gray/10 bg-neutral-gray/5 p-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-5 w-5 text-neutral-gray mt-0.5 shrink-0"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
          />
        </svg>
        <p className="text-[11px] text-text-muted leading-relaxed">
          {isPriceIncrease
            ? `Price is expected to rise by ${percentageChange}% over the next ${forecastPeriod} month(s). Retailers and consumers are advised to plan purchasing accordingly.`
            : `Price is predicted to remain stable or decrease slightly by ${Math.abs(percentageChange)}% in the next ${forecastPeriod} month(s).`}
        </p>
      </div>
    </div>
  );
}
