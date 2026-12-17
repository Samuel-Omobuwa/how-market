"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import PredictorControls from "../../components/PredictorControls";
import ResultCard from "../../components/ResultCard";
import PriceChart from "../../components/PriceChart";
import EvaluationPanel from "../../components/EvaluationPanel";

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

export default function DashboardPage() {
  const [commodities, setCommodities] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [selectedCommodity, setSelectedCommodity] = useState("Rice");
  const [selectedLocation, setSelectedLocation] = useState("Lagos");
  const [selectedPeriod, setSelectedPeriod] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionData | null>(null);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [commoditiesResponse, locationsResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/commodities`),
          fetch(`${API_BASE_URL}/locations`),
        ]);
        if (!commoditiesResponse.ok || !locationsResponse.ok)
          throw new Error("Failed to load options");
        const commodityData = await commoditiesResponse.json();
        const locationData = await locationsResponse.json();
        setCommodities(commodityData);
        setLocations(locationData);
        if (commodityData.length > 0) setSelectedCommodity(commodityData[0]);
        if (locationData.length > 0) setSelectedLocation(locationData[0]);
      } catch (err) {
        console.error("API error:", err);
        setError(
          "Unable to connect to the backend server. Using local backup options.",
        );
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          commodity: selectedCommodity,
          location: selectedLocation,
          forecast_period: selectedPeriod,
        }),
      });
      if (!response.ok) {
        const details = await response.json();
        throw new Error(details.detail || "Prediction request failed");
      }
      setPrediction(await response.json());
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to contact the forecasting backend. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <main className="mx-auto flex w-full max-w-370 flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8 xl:px-10 xl:py-10">
        <section className="hero-glow relative overflow-hidden rounded-4xl px-4 py-8 sm:px-8 sm:py-10">
          <div className="floating-soft pointer-events-none absolute -right-8 top-4 h-28 w-28 rounded-full bg-primary-light/20 blur-3xl" />
          <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-primary-green">
            Forecast workspace
          </span>
          <div className="relative mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-text-main sm:text-4xl">
                Your market dashboard
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                Select a commodity, market location, and forecast period to
                explore estimated price direction.
              </p>
            </div>
            <span className="w-fit rounded-full border border-primary-green/20 bg-primary-green/10 px-3 py-1.5 text-xs font-bold text-primary-green">
              Preview access
            </span>
          </div>
        </section>

        {error && (
          <div className="mx-auto mb-6 flex w-full max-w-350 items-start gap-2.5 rounded-xl border border-alert-red/20 bg-alert-red/10 p-3.5 text-sm text-alert-red">
            <span className="font-bold">System Notice:</span> {error}
          </div>
        )}

        <section
          id="predictor"
          className="mx-auto grid w-full max-w-350 items-start gap-5 sm:gap-6 md:grid-cols-[minmax(240px,0.34fr)_minmax(0,0.66fr)] lg:grid-cols-[minmax(280px,320px)_minmax(0,1fr)] lg:gap-8"
        >
          <div className="min-w-0 space-y-5 sm:space-y-6">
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
            <div className="rounded-2xl border border-border-color bg-card-bg p-4 sm:p-5">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-text-main">
                Supported locations
              </h2>
              <p className="text-xs leading-relaxed text-text-muted">
                Explore major market hubs including Lagos, Kano, Abuja, Ibadan,
                and Port Harcourt.
              </p>
            </div>
          </div>
          <div className="min-w-0 space-y-5 sm:space-y-6">
            <ResultCard
              commodity={prediction?.commodity || selectedCommodity}
              location={prediction?.location || selectedLocation}
              latestPrice={prediction?.latest_price ?? null}
              predictedPrice={prediction?.predicted_price ?? null}
              percentageChange={prediction?.percentage_change ?? null}
              forecastPeriod={selectedPeriod}
            />
            {prediction && (
              <PriceChart
                data={prediction.chart_data}
                commodity={prediction.commodity}
                location={prediction.location}
              />
            )}
          </div>
        </section>

        <section
          id="metrics"
          className="mx-auto mt-10 grid w-full max-w-350 gap-5 sm:mt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-8"
        >
          <EvaluationPanel />
          <div id="how-it-works" className="space-y-5">
            <div className="rounded-2xl border border-border-color bg-card-bg p-5 sm:p-6">
              <h2 className="text-lg font-bold text-text-main">How It Works</h2>
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-text-muted">
                <p>
                  <strong>1. Select:</strong> Choose a supported commodity and
                  Nigerian market location.
                </p>
                <p>
                  <strong>2. Forecast:</strong> Set a horizon and request an
                  estimate from the forecasting service.
                </p>
                <p>
                  <strong>3. Explore:</strong> Compare the latest estimate with
                  the projected price direction.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-alert-red/15 bg-card-bg p-5 sm:p-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-alert-red">
                Disclaimer
              </h2>
              <p className="mt-2 text-[11px] leading-relaxed text-text-muted">
                Forecasts are model estimates based on historical price data and
                are not guarantees. Weather, transport, policy, and supply
                changes can affect real prices.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
