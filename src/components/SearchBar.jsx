import React, { useRef } from "react";

export default function SearchBar({ value, onChange, placeholder = "Search recipes..." }) {
  const inputRef = useRef(null);

  return (
    <div className="relative group">
      {/* Search icon */}
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg
          className="w-5 h-5 text-ink-400 group-focus-within:text-ember-500 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-12 pr-10 py-3.5 bg-white rounded-2xl border-2 border-cream-200 focus:border-ember-400 focus:outline-none text-ink-900 placeholder:text-ink-400 font-body transition-all duration-200 shadow-sm focus:shadow-md"
        aria-label="Search recipes"
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={() => { onChange(""); inputRef.current?.focus(); }}
          className="absolute inset-y-0 right-4 flex items-center text-ink-400 hover:text-ink-700 transition-colors"
          aria-label="Clear search"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
