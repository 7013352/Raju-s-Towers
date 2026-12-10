"use client";

import React from "react";
import { ApartmentUnit } from "@/data/residences";
import { X, Compass, Calendar, Maximize2, BedDouble, Bath, Sun } from "lucide-react";

export default function ApartmentPlanModal({
  unit,
  floorName,
  onClose,
  onOpenTour,
  onBookViewing,
}: {
  unit: ApartmentUnit;
  floorName: string;
  onClose: () => void;
  onOpenTour: () => void;
  onBookViewing: () => void;
}) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-slate-900 p-6 text-white shadow-2xl md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 pb-5">
          <div>
            <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-400">
              {floorName} · Residence {unit.unitNumber}
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
              {unit.type}
            </h2>
            <p className="mt-1 text-lg font-semibold text-amber-400">{unit.price}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20 hover:text-white"
            aria-label="Close floor plan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Key Specs */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-slate-950/60 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Maximize2 className="h-3.5 w-3.5 text-amber-400" /> Total Area
            </div>
            <p className="mt-1 text-lg font-semibold">{unit.areaSqFt.toLocaleString()} sq ft</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950/60 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <BedDouble className="h-3.5 w-3.5 text-amber-400" /> Bedrooms
            </div>
            <p className="mt-1 text-lg font-semibold">{unit.bedrooms} Beds</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950/60 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Bath className="h-3.5 w-3.5 text-amber-400" /> Bathrooms
            </div>
            <p className="mt-1 text-lg font-semibold">{unit.bathrooms} Baths</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-slate-950/60 p-3.5">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Sun className="h-3.5 w-3.5 text-amber-400" /> Balconies
            </div>
            <p className="mt-1 text-lg font-semibold">{unit.balconies} Private</p>
          </div>
        </div>

        {/* Architectural Blueprint & Room Breakdown */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Clean SVG Architectural Schematic */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950 p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              Architectural Layout Schematic
            </p>
            <svg viewBox="0 0 360 260" className="w-full rounded-lg bg-slate-900/80 p-2">
              <rect x="10" y="10" width="340" height="240" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
              <rect x="10" y="10" width="195" height="135" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="107" y="75" fill="#f8fafc" fontSize="11" textAnchor="middle" fontWeight="bold">
                LIVING &amp; DINING
              </text>
              <text x="107" y="92" fill="#94a3b8" fontSize="9" textAnchor="middle">
                {unit.rooms[0]?.dimensions}
              </text>

              <rect x="205" y="10" width="145" height="90" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
              <text x="277" y="55" fill="#f8fafc" fontSize="10" textAnchor="middle" fontWeight="bold">
                SHOW KITCHEN
              </text>
              <text x="277" y="70" fill="#94a3b8" fontSize="9" textAnchor="middle">
                {unit.rooms[1]?.dimensions}
              </text>

              <rect x="205" y="100" width="145" height="150" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="277" y="172" fill="#f8fafc" fontSize="10" textAnchor="middle" fontWeight="bold">
                PRIMARY SUITE
              </text>
              <text x="277" y="188" fill="#94a3b8" fontSize="9" textAnchor="middle">
                {unit.rooms[2]?.dimensions}
              </text>

              <rect x="10" y="145" width="125" height="105" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
              <text x="72" y="198" fill="#f8fafc" fontSize="10" textAnchor="middle" fontWeight="bold">
                GUEST SUITE
              </text>

              <rect x="135" y="145" width="70" height="105" fill="#172554" stroke="#38bdf8" strokeDasharray="4 2" strokeWidth="1.5" />
              <text x="170" y="200" fill="#7dd3fc" fontSize="9" textAnchor="middle" fontWeight="bold">
                BALCONY
              </text>
            </svg>
          </div>

          {/* Room Dimensions Table */}
          <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              Room Dimensions &amp; Proportions
            </p>
            <div className="divide-y divide-white/10">
              {unit.rooms.map((room, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-slate-100">{room.name}</p>
                    <p className="text-xs text-slate-400">{room.dimensions}</p>
                  </div>
                  <span className="rounded bg-white/5 px-2.5 py-1 text-xs font-medium text-amber-300">
                    {room.area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
          <button
            onClick={onOpenTour}
            className="flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500/10 px-5 py-2.5 text-sm font-semibold text-amber-300 transition hover:bg-amber-500/20"
          >
            <Compass className="h-4 w-4" /> Explore 360° Room Tour
          </button>
          <button
            onClick={onBookViewing}
            className="flex items-center gap-2 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
          >
            <Calendar className="h-4 w-4" /> Book a Viewing
          </button>
        </div>
      </div>
    </div>
  );
}