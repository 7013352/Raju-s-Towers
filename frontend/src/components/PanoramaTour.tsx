"use client";

import React, { useState, Suspense } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";
import { X, Compass } from "lucide-react";

const ROOMS = [
  {
    id: "living",
    name: "Grand Living & Kitchen",
    url: "/living.jpg",
  },
  {
    id: "bedroom",
    name: "Master Suite & Lounge",
    url: "/bedroom.jpg",
  },
];

function SphereRoom({ imageUrl }: { imageUrl: string }) {
  const texture = useLoader(THREE.TextureLoader, imageUrl);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[50, 64, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}

export default function PanoramaTour({
  unitLabel,
  onClose,
}: {
  unitLabel: string;
  onClose: () => void;
}) {
  const [activeRoom, setActiveRoom] = useState(ROOMS[0]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-950/90 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <Compass className="h-5 w-5 text-amber-400" />
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-400">
              360° Virtual Interior Tour
            </p>
            <h3 className="text-base font-semibold text-white">
              {unitLabel} — {activeRoom.name}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {ROOMS.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                activeRoom.id === room.id
                  ? "bg-amber-500 text-slate-950"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {room.name}
            </button>
          ))}
          <button
            onClick={onClose}
            className="ml-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close 360 tour"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex-1">
        <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }}>
          <Suspense
            fallback={
              <Html center>
                <div className="rounded-xl border border-white/10 bg-slate-900/90 px-5 py-3 text-sm text-white">
                  Loading 360° panorama...
                </div>
              </Html>
            }
          >
            <SphereRoom imageUrl={activeRoom.url} />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={-0.5} />
        </Canvas>
        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-1.5 text-xs text-slate-300">
          Drag anywhere to look around 360°
        </div>
      </div>
    </div>
  );
}