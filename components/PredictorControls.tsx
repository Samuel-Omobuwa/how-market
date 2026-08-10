"use client";

interface PredictorControlsProps {
  commodities: string[];
  locations: string[];
  selectedCommodity: string;
  selectedLocation: string;
  selectedPeriod: number;
  loading: boolean;
  setCommodity: (val: string) => void;
  setLocation: (val: string) => void;
  setPeriod: (val: number) => void;
  onPredict: () => void;
}

export default function PredictorControls({
  commodities,
  locations,
  selectedCommodity,
  selectedLocation,
  selectedPeriod,
  loading,
  setCommodity,
  setLocation,
  setPeriod,
  onPredict,
}: PredictorControlsProps) {
  return (
    <div className="group w-full rounded-2xl border border-border-color bg-card-bg p-4 shadow-[0_12px_30px_rgba(26,37,44,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-green/25 hover:shadow-[0_18px_36px_rgba(26,37,44,0.08)] sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary-green">
            Start here
          </p>
          <h2 className="flex items-center gap-2 text-lg font-bold text-text-main">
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
                d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"
              />
            </svg>
            Prediction Settings
          </h2>
        </div>
        <span className="rounded-full bg-primary-green/10 px-2.5 py-1 text-[10px] font-bold text-primary-green">
          3 steps
        </span>
      </div>
      <div className="flex flex-col gap-3.5 sm:gap-4">
        {/* Commodity Select */}
        <div>
          <label
            htmlFor="commodity-select"
            className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2"
          >
            Commodity
          </label>
          <select
            id="commodity-select"
            value={selectedCommodity}
            onChange={(e) => setCommodity(e.target.value)}
            disabled={loading}
            className="w-full rounded-xl border border-border-color bg-background p-3 text-sm text-text-main shadow-sm outline-none transition-all focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {commodities.map((comm) => (
              <option key={comm} value={comm}>
                {comm}
              </option>
            ))}
          </select>
        </div>

        {/* Location Select */}
        <div>
          <label
            htmlFor="location-select"
            className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2"
          >
            Location / State
          </label>
          <select
            id="location-select"
            value={selectedLocation}
            onChange={(e) => setLocation(e.target.value)}
            disabled={loading}
            className="w-full rounded-xl border border-border-color bg-background p-3 text-sm text-text-main shadow-sm outline-none transition-all focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Forecast Period Select */}
        <div>
          <label
            htmlFor="period-select"
            className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2"
          >
            Forecast Period
          </label>
          <select
            id="period-select"
            value={selectedPeriod}
            onChange={(e) => setPeriod(Number(e.target.value))}
            disabled={loading}
            className="w-full rounded-xl border border-border-color bg-background p-3 text-sm text-text-main shadow-sm outline-none transition-all focus:border-primary-green focus:ring-2 focus:ring-primary-green/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>
                {m} {m === 1 ? "Month" : "Months"} ahead
              </option>
            ))}
          </select>
        </div>

        {/* Predict CTA Button */}
        <button
          onClick={onPredict}
          disabled={loading || commodities.length === 0}
          className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-green to-primary-hover p-3.5 font-bold text-white shadow-[0_10px_20px_rgba(46,125,50,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(46,125,50,0.25)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100"
        >
          {loading ? (
            <>
              {/* Spinner */}
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Predicting...
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904 9 21l8.982-11.795h-5.632L14 3 5 14.805h5.632Z"
                />
              </svg>
              Predict Price
            </>
          )}
        </button>
      </div>
    </div>
  );
}
