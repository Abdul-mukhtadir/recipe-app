import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { favorites } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: "/", label: "Browse" },
    { to: "/favorites", label: "Favorites" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/95 backdrop-blur-md shadow-sm border-b border-cream-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🍽️</span>
            <span className="font-display text-2xl font-bold text-ink-900 group-hover:text-ember-500 transition-colors">
              Receipe-Guide
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative px-4 py-2 rounded-full font-body font-medium text-sm transition-all duration-200 ${
                  location.pathname === to
                    ? "bg-ember-500 text-white"
                    : "text-ink-700 hover:bg-cream-200 hover:text-ink-900"
                }`}
              >
                {label}
                {label === "Favorites" && favorites.length > 0 && (
                  <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-ember-400 text-white text-xs font-bold">
                    {favorites.length}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-ink-700 hover:bg-cream-200 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-cream-50 border-t border-cream-200 px-4 py-3 space-y-1 animate-fade-in">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-colors ${
                location.pathname === to
                  ? "bg-ember-500 text-white"
                  : "text-ink-700 hover:bg-cream-200"
              }`}
            >
              <span>{label}</span>
              {label === "Favorites" && favorites.length > 0 && (
                <span className="w-5 h-5 rounded-full bg-ember-400 text-white text-xs font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}