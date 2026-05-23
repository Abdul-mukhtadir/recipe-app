import React from "react";

export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
      {/* Image skeleton */}
      <div className="aspect-[4/3] skeleton" />
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        <div className="skeleton h-5 rounded-lg w-4/5" />
        <div className="skeleton h-4 rounded-lg w-2/5" />
        <div className="flex justify-between mt-3">
          <div className="skeleton h-3 rounded w-12" />
          <div className="skeleton h-3 rounded w-20" />
        </div>
      </div>
    </div>
  );
}
