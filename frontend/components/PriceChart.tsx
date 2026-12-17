"use client";

// No React hooks needed
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface ChartPoint {
  date: string;
  price: number;
  type: "historical" | "forecast";
}

interface PriceChartProps {
  data: ChartPoint[];
  commodity: string;
  location: string;
}

export default function PriceChart({
  data,
  commodity,
  location,
}: PriceChartProps) {
  // Avoid setState inside an effect by deriving mounted from `window` presence.
  const mounted = typeof window !== "undefined";

  if (!mounted || data.length === 0) {
    return (
      <div className="flex min-h-80 w-full items-center justify-center rounded-2xl border border-border-color bg-card-bg p-6 shadow-[0_12px_30px_rgba(26,37,44,0.04)] transition-colors duration-300 sm:min-h-87.5">
        <div className="text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-light-gray rounded w-32 mx-auto"></div>
            <div className="h-32 bg-light-gray rounded w-64 mx-auto"></div>
          </div>
          <span className="text-xs text-text-muted mt-4 block">
            Loading price chart...
          </span>
        </div>
      </div>
    );
  }

  // Find transition point to connect the historical and forecast lines
  const firstForecastIndex = data.findIndex((item) => item.type === "forecast");
  const transitionIndex = firstForecastIndex > 0 ? firstForecastIndex - 1 : -1;

  // Process data for Recharts
  const processedData = data.map((d, index) => {
    const isHistorical = d.type === "historical";
    const isForecast = d.type === "forecast";
    const isTransition = index === transitionIndex;

    return {
      date: d.date,
      // Solid line values: either historical, or the transition point connecting them
      Historical: isHistorical || isTransition ? d.price : null,
      // Dashed line values: either forecast, or the transition point connecting them
      Forecast: isForecast || isTransition ? d.price : null,
    };
  });

  const formatNaira = (value: number) => {
    return `₦${value.toLocaleString()}`;
  };

  return (
    <div className="w-full rounded-2xl border border-border-color bg-card-bg p-4 shadow-[0_12px_30px_rgba(26,37,44,0.05)] transition-all duration-300 hover:border-primary-green/20 sm:p-6">
      <div className="mb-4">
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
              d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z"
            />
          </svg>
          Price Trend & Projections
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-text-muted">
          Showing 12-month historical prices and model forecasts for {commodity}{" "}
          in {location}
        </p>
      </div>

      <div className="mt-5 h-65 w-full sm:mt-6 sm:h-75">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={processedData}
            margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border-color)"
            />
            <XAxis
              dataKey="date"
              tick={{ fill: "var(--text-muted)", fontSize: 10 }}
              axisLine={{ stroke: "var(--border-color)" }}
              tickLine={{ stroke: "var(--border-color)" }}
            />
            <YAxis
              tickFormatter={formatNaira}
              tick={{ fill: "var(--text-muted)", fontSize: 10 }}
              axisLine={{ stroke: "var(--border-color)" }}
              tickLine={{ stroke: "var(--border-color)" }}
              domain={["auto", "auto"]}
            />
            <Tooltip
              formatter={(value) => [formatNaira(Number(value ?? 0)), ""]}
              contentStyle={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--border-color)",
                borderRadius: "12px",
                color: "var(--text-main)",
                fontSize: "12px",
              }}
              labelStyle={{
                fontWeight: "bold",
                color: "var(--text-main)",
                marginBottom: "4px",
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="circle"
              wrapperStyle={{ fontSize: "12px", color: "var(--text-muted)" }}
            />
            {/* Solid line for historical */}
            <Line
              type="monotone"
              dataKey="Historical"
              stroke="var(--primary-green)"
              strokeWidth={3}
              dot={{
                r: 3,
                stroke: "var(--primary-green)",
                strokeWidth: 1,
                fill: "var(--card-bg)",
              }}
              activeDot={{ r: 6 }}
              connectNulls
            />
            {/* Dashed line for forecast */}
            <Line
              type="monotone"
              dataKey="Forecast"
              stroke="var(--primary-hover)"
              strokeWidth={3}
              strokeDasharray="5 5"
              dot={{
                r: 4,
                stroke: "var(--primary-hover)",
                strokeWidth: 1,
                fill: "var(--card-bg)",
              }}
              activeDot={{ r: 6 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
