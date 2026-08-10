"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import PredictorControls from "../components/PredictorControls";
import ResultCard from "../components/ResultCard";
import PriceChart from "../components/PriceChart";
import EvaluationPanel from "../components/EvaluationPanel";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface ChartPoint {
  date: string;
  price: number;
  type: "historical" | "forecast";
}

interface PredictionData {
  commodity: string;
  location: string;
  latest_price: number;
  predicted_price: number;
  percentage_change: number;
  chart_data: ChartPoint[];
}

export default function Home() {
  const [commodities, setCommodities] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [selectedCommodity, setSelectedCommodity] = useState("Rice");
  const [selectedLocation, setSelectedLocation] = useState("Lagos");
  const [selectedPeriod, setSelectedPeriod] = useState(3);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionData | null>(null);

  // Fetch commodities and locations on mount
  useEffect(() => {
    async function loadInitialData() {
      try {
        setError(null);
        const [commRes, locRes] = await Promise.all([
          fetch(`${API_BASE_URL}/commodities`),
          fetch(`${API_BASE_URL}/locations`),
        ]);

        if (!commRes.ok || !locRes.ok) {
          throw new Error("Failed to fetch startup data from the API");
        }

        const commData = await commRes.json();
        const locData = await locRes.json();

        setCommodities(commData);
        setLocations(locData);

        if (commData.length > 0) setSelectedCommodity(commData[0]);
        if (locData.length > 0) setSelectedLocation(locData[0]);
      } catch (err: any) {
        console.error("API error:", err);
        setError(
          "Unable to connect to the backend server. Using local backup options.",
        );
        // Fallbacks for offline demo safety
        setCommodities(["Rice", "Beans", "Garri", "Yam", "Maize"]);
        setLocations(["Lagos", "Kano", "Abuja", "Ibadan", "Port Harcourt"]);
      }
    }
    loadInitialData();
  }, []);

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          commodity: selectedCommodity,
          location: selectedLocation,
          forecast_period: selectedPeriod,
        }),
      });

      if (!response.ok) {
        const errDetails = await response.json();
        throw new Error(errDetails.detail || "Prediction request failed");
      }

      const data = await response.json();
      setPrediction(data);
    } catch (err: any) {
      console.error(err);
      setError(
        err.message ||
          "Failed to contact forecasting model backend. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* Hero Section */}
        <section className="mx-auto max-w-3xl px-2 py-6 text-center sm:py-10 md:py-12">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary-green/10 px-3 py-1 text-xs font-bold text-primary-green">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-green animate-pulse"></span>
            Live MVP Forecasting
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-text-main sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            Know the price.
            <br />
            <span className="text-primary-green">See what's coming.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
            Input a Nigerian food commodity and city location to forecast price
            trends up to 12 months in advance using our validation-optimized
            models.
          </p>
        </section>

        {/* Global Error Banner */}
        {error && (
          <div className="mx-auto mb-6 flex max-w-4xl items-start gap-2.5 rounded-xl border border-alert-red/20 bg-alert-red/10 p-3.5 text-sm text-alert-red sm:p-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5 shrink-0 mt-0.5"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <span className="font-bold">System Notice:</span> {error}
            </div>
          </div>
        )}

        {/* Main Dashboard Layout */}
        <div
          id="predictor"
          className="mx-auto grid max-w-6xl items-start gap-5 sm:gap-6 lg:grid-cols-[minmax(230px,0.8fr)_minmax(0,2fr)]"
        >
          {/* Controls Column */}
          <div className="lg:col-span-1 space-y-6">
            <PredictorControls
              commodities={commodities}
              locations={locations}
              selectedCommodity={selectedCommodity}
              selectedLocation={selectedLocation}
              selectedPeriod={selectedPeriod}
              loading={loading}
              setCommodity={setSelectedCommodity}
              setLocation={setSelectedLocation}
              setPeriod={setSelectedPeriod}
              onPredict={handlePredict}
            />

            {/* Advisory Info card for Mobile */}
            <div className="rounded-2xl border border-border-color bg-card-bg p-4 transition-colors duration-300 sm:p-5">
              <h3 className="text-xs font-bold text-text-main uppercase tracking-wider mb-2">
                Supported Locations
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Currently optimized for major market hubs including: Lagos (Mile
                12), Kano (Dawanau), Abuja (Wuse), Ibadan (Bodija), and Port
                Harcourt (Oil Mill).
              </p>
            </div>
          </div>

          {/* Results/Chart Column */}
          <div className="space-y-5 sm:space-y-6">
            {/* Active Output Card */}
            <ResultCard
              commodity={prediction?.commodity || selectedCommodity}
              location={prediction?.location || selectedLocation}
              latestPrice={prediction?.latest_price ?? null}
              predictedPrice={prediction?.predicted_price ?? null}
              percentageChange={prediction?.percentage_change ?? null}
              forecastPeriod={selectedPeriod}
            />

            {/* Price Chart */}
            {prediction && (
              <PriceChart
                data={prediction.chart_data}
                commodity={prediction.commodity}
                location={prediction.location}
              />
            )}
          </div>
        </div>

        {/* Evaluation and Explainability Section */}
        <section className="mx-auto mt-10 grid max-w-6xl gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {/* Performance Panel */}
          <EvaluationPanel />

          {/* How It Works & Disclaimer */}
          <div id="how-it-works" className="space-y-6">
            {/* Method Explainer */}
            <div className="w-full rounded-2xl border border-border-color bg-card-bg p-4 transition-colors duration-300 sm:p-6">
              <h2 className="text-lg font-bold text-text-main mb-3 flex items-center gap-2">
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
                    d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                  />
                </svg>
                How It Works
              </h2>
              <div className="space-y-3 text-xs text-text-muted leading-relaxed">
                <p>
                  1. **Data Ingestion**: Historical monthly retail food prices
                  are collected from public indices representing various
                  Nigerian state capital markets.
                </p>
                <p>
                  2. **Feature Preprocessing**: Temporal variables are
                  generated, including calendar lags (1-month, 3-month,
                  12-month) and rolling averages to capture inflation trends.
                </p>
                <p>
                  3. **Model Inference**: Selected Ridge Regression and XGBoost
                  ensembles process features to generate a multi-step forecast
                  path for the selected forecast horizon.
                </p>
              </div>
            </div>

            {/* Disclaimer and Limitations */}
            <div className="w-full rounded-2xl border border-border-color bg-card-bg p-4 transition-colors duration-300 sm:p-6">
              <h2 className="text-xs font-bold text-alert-red uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                    clipRule="evenodd"
                  />
                </svg>
                Disclaimer & Limitations
              </h2>
              <p className="text-[11px] text-text-muted leading-relaxed">
                Forecasts are calculated model estimates based on historical
                price data. Real food commodity prices are subject to highly
                dynamic variables including transportation fuel costs,
                agricultural seasonal shifts, policy changes, and weather
                events. Do not rely on forecasts as guarantees of future
                pricing.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-border-color bg-card-bg py-6 transition-colors duration-300 sm:mt-12 sm:py-8">
        <div className="mx-auto max-w-7xl px-3 text-center text-xs text-text-muted sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} How Market? MVP. Developed for
            educational and demonstration purposes.
          </p>
          <p className="mt-2">
            Data sources: Simulated based on public Nigerian commodity market
            rates.
          </p>
        </div>
      </footer>
    </div>
  );
}
