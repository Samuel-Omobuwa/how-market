"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Initialize theme based on localStorage or document class
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("color-scheme", "dark");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("color-scheme", "light");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-color/70 bg-card-bg/80 shadow-[0_1px_0_rgba(46,125,50,0.04)] backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex h-16 w-full max-w-370 items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Logo and Brand */}
        <Link
          href="/"
          aria-label="Return to How Market landing page"
          className="flex items-center gap-3"
        >
          {/* Custom SVG Logo */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-primary-green text-primary-hover font-bold text-lg shadow-[0_6px_16px_rgba(46,125,50,0.18)] transition-transform duration-300 hover:-rotate-3 hover:scale-105">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="h-6 w-6 text-primary-green"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
              />
            </svg>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-text-main">
              How Market<span className="text-primary-green">?</span>
            </span>
            <p className="hidden text-[10px] text-text-muted sm:block">
              Nigerian Food Price Forecasts
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-border-color/70 bg-background/60 p-1 md:flex">
          <a
            href="/dashboard#predictor"
            className="rounded-full px-3 py-2 text-sm font-medium text-text-muted transition-all hover:bg-card-bg hover:text-primary-green"
          >
            Predictor
          </a>
          <a
            href="/dashboard#metrics"
            className="rounded-full px-3 py-2 text-sm font-medium text-text-muted transition-all hover:bg-card-bg hover:text-primary-green"
          >
            Model Performance
          </a>
          <a
            href="/dashboard#how-it-works"
            className="rounded-full px-3 py-2 text-sm font-medium text-text-muted transition-all hover:bg-card-bg hover:text-primary-green"
          >
            How It Works
          </a>
          <a
            href="/#about"
            className="rounded-full px-3 py-2 text-sm font-medium text-text-muted transition-all hover:bg-card-bg hover:text-primary-green"
          >
            About
          </a>
          <Link
            href="/login"
            className="rounded-full px-3 py-2 text-sm font-medium text-text-muted transition-all hover:bg-card-bg hover:text-primary-green"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-primary-green px-3 py-2 text-sm font-bold text-white transition-all hover:bg-primary-hover"
          >
            Sign Up
          </Link>
        </nav>

        {/* Actions (Theme & Menu Button) */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-color bg-background text-text-muted shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-light-gray hover:text-text-main"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              // Moon Icon for turning dark
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                />
              </svg>
            ) : (
              // Sun Icon for turning light
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v2.25m0 13.5V21m9-9h-2.25C18 12 15.75 9.75 12 9.75S6 12 3.75 12H1.5m15.657-5.657-1.591 1.591M6.343 17.657l-1.591 1.591m12.022 0-1.591-1.591M6.343 6.343l-1.591-1.591M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
                />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-color bg-background text-text-muted shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-light-gray hover:text-text-main md:hidden"
            aria-label="Open navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Navigation Drawer Panel */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-64 max-w-xs transform bg-card-bg p-6 shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-text-main">Menu</span>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-color hover:bg-light-gray text-text-muted transition-all"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="mt-8 flex flex-col gap-4">
          <a
            href="/dashboard#predictor"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg p-2 text-base font-medium text-text-muted hover:bg-light-gray hover:text-primary-green transition-all"
          >
            Predictor
          </a>
          <a
            href="/dashboard#metrics"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg p-2 text-base font-medium text-text-muted hover:bg-light-gray hover:text-primary-green transition-all"
          >
            Model Performance
          </a>
          <a
            href="/dashboard#how-it-works"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg p-2 text-base font-medium text-text-muted hover:bg-light-gray hover:text-primary-green transition-all"
          >
            How It Works
          </a>
          <a
            href="/#about"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg p-2 text-base font-medium text-text-muted transition-all hover:bg-light-gray hover:text-primary-green"
          >
            About
          </a>
          <Link
            href="/login"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg p-2 text-base font-medium text-text-muted transition-all hover:bg-light-gray hover:text-primary-green"
          >
            Login
          </Link>
          <Link
            href="/signup"
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg bg-primary-green p-2 text-center text-base font-bold text-white transition-all hover:bg-primary-hover"
          >
            Sign Up
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6 border-t border-border-color pt-4 text-center">
          <span className="text-xs text-text-muted">How Market? MVP v1.0</span>
        </div>
      </div>
    </header>
  );
}
