import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="text-center animate-fade-up">
        <div className="text-8xl mb-6">🍳</div>
        <h1 className="font-display text-5xl font-bold text-ink-900 mb-3">404</h1>
        <p className="text-xl text-ink-600 mb-2 font-display">Recipe not on the menu!</p>
        <p className="text-ink-500 mb-8">The page you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-ember-500 text-white rounded-xl font-medium hover:bg-ember-600 transition-colors shadow-md"
        >
          ← Back to Kitchen
        </button>
      </div>
    </div>
  );
}
