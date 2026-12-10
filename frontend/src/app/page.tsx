"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { FLOORS, FloorData, ApartmentUnit } from "@/data/residences";
import ApartmentPlanModal from "@/components/ApartmentPlanModal";
import PanoramaTour from "@/components/PanoramaTour";
import {
  Building2,
  ArrowLeft,
  Compass,
  Calendar,
  CheckCircle2,
  X,
  Send,
  Layers,
  Sparkles,
} from "lucide-react";

const TowerScene = dynamic(() => import("@/components/TowerScene"), {
  ssr: false,
});

export default function HomePage() {
  const [viewMode, setViewMode] = useState<"hero" | "floor">("hero");
  const [selectedFloor, setSelectedFloor] = useState<FloorData | null>(FLOORS[9]);
  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<ApartmentUnit | null>(null);
  const [planUnit, setPlanUnit] = useState<ApartmentUnit | null>(null);
  const [tourUnitLabel, setTourUnitLabel] = useState<string | null>(null);

  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [bookingUnit, setBookingUnit] = useState<string>("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const openBookingModal = (unitDescription = "") => {
    setBookingUnit(unitDescription);
    setSubmitStatus("idle");
    setSubmitMessage("");
    setShowContact(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus("idle");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      const res = await fetch(apiUrl + "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          unit: bookingUnit || "General Residence Inquiry",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitStatus("success");
        setSubmitMessage("Thank you! Your private viewing request has been sent.");
        setFormData({ name: "", email: "", phone: "", preferredDate: "", message: "" });
      } else {
        setSubmitStatus("error");
        setSubmitMessage(data.message || "Could not send request. Please verify your SMTP setup.");
      }
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Cannot reach backend server. Make sure Bun backend is running on port 4000.");
    } finally {
      setSubmitting(false);
    }
  };
  const floorBtnClass = (active: boolean) =>
    active
      ? "flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-semibold transition bg-amber-500 text-slate-950"
      : "flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs font-medium transition text-slate-300 hover:bg-white/10";

  const statusBadgeClass = (available: boolean) =>
    available
      ? "rounded-full px-2.5 py-0.5 text-xs font-medium bg-emerald-500/20 text-emerald-300"
      : "rounded-full px-2.5 py-0.5 text-xs font-medium bg-slate-700 text-slate-300";

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-slate-950 text-white select-none">
      <div className="absolute inset-0 z-0">
        <TowerScene
          mode={viewMode}
          selectedFloor={selectedFloor}
          hoveredFloor={hoveredFloor}
          onSelectFloor={(floor) => setSelectedFloor(floor)}
          onHoverFloor={setHoveredFloor}
          selectedUnit={selectedUnit}
          onSelectUnit={(unit) => setSelectedUnit(unit)}
        />
      </div>

      <header className="pointer-events-none absolute top-0 right-0 left-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
        <div
          onClick={() => {
            setViewMode("hero");
            setSelectedUnit(null);
          }}
          className="pointer-events-auto flex cursor-pointer items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-slate-950/80 backdrop-blur">
            <Building2 className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wider uppercase">Raju's Towers</h1>
            <p className="text-[11px] tracking-widest text-amber-400/90 uppercase">
              Skyline Residences
            </p>
          </div>
        </div>

        <nav className="pointer-events-auto flex items-center gap-3 md:gap-5">
          <button
            onClick={() => setShowAbout(true)}
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            About
          </button>
          <button
            onClick={() => openBookingModal("")}
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            Contact
          </button>
          <button
            onClick={() =>
              openBookingModal(
                selectedUnit && selectedFloor
                  ? selectedFloor.name + " · Unit " + selectedUnit.unitNumber + " (" + selectedUnit.type + ")"
                  : selectedFloor
                  ? selectedFloor.name + " Residence"
                  : ""
              )
            }
            className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
          >
            Book a viewing
          </button>
        </nav>
      </header>
      {viewMode === "hero" && (
        <>
          <div className="pointer-events-none absolute bottom-8 left-6 z-10 max-w-md md:left-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-slate-950/75 px-3 py-1 text-xs font-medium text-amber-300 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Interactive 3D Architecture
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              Elevated Living Above the Clouds
            </h2>
            <p className="mt-2 text-sm text-slate-300 md:text-base">
              Click any level on the tower or choose from the floor picker to explore residences, floor plans, and 360° interiors.
            </p>
          </div>

          <div className="pointer-events-none absolute top-24 right-6 bottom-8 z-10 flex flex-col justify-between gap-4 md:right-10">
            <div className="pointer-events-auto w-56 rounded-2xl border border-white/15 bg-slate-950/80 p-3.5 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <Layers className="h-3.5 w-3.5 text-amber-400" /> Select Floor
              </div>
              <div className="max-h-56 space-y-1 overflow-y-auto pr-1">
                {[...FLOORS].reverse().map((floor) => {
                  const active = selectedFloor?.level === floor.level;
                  return (
                    <button
                      key={floor.level}
                      onMouseEnter={() => setHoveredFloor(floor.level)}
                      onMouseLeave={() => setHoveredFloor(null)}
                      onClick={() => setSelectedFloor(floor)}
                      className={floorBtnClass(active)}
                    >
                      <span>{floor.name}</span>
                      <span className={active ? "text-slate-900" : "text-slate-400"}>
                        {floor.apartments.filter((a) => a.available).length} avail
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedFloor && (
              <div className="pointer-events-auto w-72 rounded-2xl border border-amber-400/30 bg-slate-950/85 p-5 shadow-2xl backdrop-blur-md">
                <p className="text-xs font-medium tracking-wider text-amber-400 uppercase">
                  Selected Level
                </p>
                <h3 className="mt-1 text-2xl font-bold">{selectedFloor.name}</h3>
                <p className="mt-1 text-xs text-slate-300">
                  {selectedFloor.apartments.filter((a) => a.available).length} of{" "}
                  {selectedFloor.apartments.length} luxury residences available
                </p>
                <button
                  onClick={() => {
                    setSelectedUnit(selectedFloor.apartments[0]);
                    setViewMode("floor");
                  }}
                  className="mt-4 w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
                >
                  View floor plan
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {viewMode === "floor" && selectedFloor && (
        <>
          <div className="pointer-events-auto absolute top-24 left-6 z-20 md:left-10">
            <button
              onClick={() => {
                setViewMode("hero");
                setSelectedUnit(null);
              }}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/85 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/15"
            >
              <ArrowLeft className="h-4 w-4 text-amber-400" /> Back to 3D Tower
            </button>
            <div className="mt-4">
              <p className="text-xs tracking-widest text-amber-400 uppercase">Floor Plate View</p>
              <h2 className="text-3xl font-bold">{selectedFloor.name}</h2>
              <p className="mt-1 text-xs text-slate-300">
                Click any residence block in 3D to inspect specs
              </p>
            </div>
          </div>

          {selectedUnit && (
            <div className="pointer-events-auto absolute right-6 bottom-8 z-20 w-80 rounded-2xl border border-white/15 bg-slate-950/90 p-5 shadow-2xl backdrop-blur-md md:right-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
                  Unit {selectedUnit.unitNumber}
                </span>
                <span className={statusBadgeClass(selectedUnit.available)}>
                  {selectedUnit.available ? "Available" : "Reserved"}
                </span>
              </div>
              <h3 className="mt-1 text-xl font-bold">{selectedUnit.type}</h3>
              <p className="mt-0.5 text-base font-semibold text-amber-400">{selectedUnit.price}</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5 border-y border-white/10 py-3 text-xs">
                <div>
                  <span className="text-slate-400">Area</span>
                  <p className="font-semibold">{selectedUnit.areaSqFt.toLocaleString()} sq ft</p>
                </div>
                <div>
                  <span className="text-slate-400">Bedrooms</span>
                  <p className="font-semibold">{selectedUnit.bedrooms}</p>
                </div>
                <div>
                  <span className="text-slate-400">Bathrooms</span>
                  <p className="font-semibold">{selectedUnit.bathrooms}</p>
                </div>
                <div>
                  <span className="text-slate-400">Balconies</span>
                  <p className="font-semibold">{selectedUnit.balconies}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  onClick={() => setPlanUnit(selectedUnit)}
                  className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
                >
                  Open Detailed Plan
                </button>
                <button
                  onClick={() =>
                    setTourUnitLabel(selectedFloor.name + " · Unit " + selectedUnit.unitNumber)
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  <Compass className="h-3.5 w-3.5 text-amber-400" /> 360° Room Tour
                </button>
              </div>
            </div>
          )}
        </>
      )}
      {planUnit && selectedFloor && (
        <ApartmentPlanModal
          unit={planUnit}
          floorName={selectedFloor.name}
          onClose={() => setPlanUnit(null)}
          onOpenTour={() => {
            setTourUnitLabel(selectedFloor.name + " · Unit " + planUnit.unitNumber);
            setPlanUnit(null);
          }}
          onBookViewing={() => {
            const label = selectedFloor.name + " · Unit " + planUnit.unitNumber + " (" + planUnit.type + ")";
            setPlanUnit(null);
            openBookingModal(label);
          }}
        />
      )}

      {tourUnitLabel && (
        <PanoramaTour unitLabel={tourUnitLabel} onClose={() => setTourUnitLabel(null)} />
      )}

      {showAbout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-slate-900 p-7 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">About Raju's Towers</h2>
              <button
                onClick={() => setShowAbout(false)}
                className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Raju's Towers is a contemporary 12-story architectural landmark offering 48 panoramic skyline residences. Designed with floor-to-ceiling acoustic glazing, private sunset terraces, and concierge wellness amenities, every home balances quiet sanctuary with commanding city views.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xl font-bold text-amber-400">12</p>
                <p className="text-xs text-slate-400">Sky Levels</p>
              </div>
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xl font-bold text-amber-400">48</p>
                <p className="text-xs text-slate-400">Residences</p>
              </div>
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xl font-bold text-amber-400">24/7</p>
                <p className="text-xs text-slate-400">Concierge</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-slate-900 p-7 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs tracking-wider text-amber-400 uppercase">
                  Private Sales Gallery
                </p>
                <h2 className="text-2xl font-bold">Book a Private Viewing</h2>
              </div>
              <button
                onClick={() => setShowContact(false)}
                className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitStatus === "success" ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h3 className="mt-3 text-xl font-semibold">Viewing Request Confirmed</h3>
                <p className="mt-2 text-sm text-slate-300">{submitMessage}</p>
                <button
                  onClick={() => setShowContact(false)}
                  className="mt-6 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950"
                >
                  Return to Residence Explorer
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-5 space-y-4">
                {bookingUnit && (
                  <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                    Selected Residence: <strong>{bookingUnit}</strong>
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 234-5678"
                      className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" /> Preferred Viewing Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Notes or Questions
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your preferred floor, timeline, or financing questions..."
                    className="w-full rounded-xl border border-white/15 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-400"
                  />
                </div>

                {submitStatus === "error" && (
                  <p className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">
                    {submitMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending Request..." : "Submit Viewing Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}