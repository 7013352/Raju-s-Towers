"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Html } from "@react-three/drei";
import * as THREE from "three";
import { FLOORS, FloorData, ApartmentUnit } from "@/data/residences";

interface TowerSceneProps {
  mode: "hero" | "floor";
  selectedFloor: FloorData | null;
  hoveredFloor: number | null;
  onSelectFloor: (floor: FloorData) => void;
  onHoverFloor: (level: number | null) => void;
  selectedUnit: ApartmentUnit | null;
  onSelectUnit: (unit: ApartmentUnit) => void;
}

function BuildingModel({
  selectedFloor,
  hoveredFloor,
  onSelectFloor,
  onHoverFloor,
}: {
  selectedFloor: FloorData | null;
  hoveredFloor: number | null;
  onSelectFloor: (floor: FloorData) => void;
  onHoverFloor: (level: number | null) => void;
}) {
  return (
    <group position={[0, -2.5, 0]}>
      {/* Landscaped Base Podium */}
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[8.5, 0.5, 6.5]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.52, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.06, 7.4]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </mesh>

      {/* Main Interactive Residential Tower (12 Floors) */}
      {FLOORS.map((floor) => {
        const isSelected = selectedFloor?.level === floor.level;
        const isHovered = hoveredFloor === floor.level;
        const active = isSelected || isHovered;

        return (
          <group key={floor.level} position={[-1.4, floor.elevationY, 0]}>
            <mesh
              castShadow
              receiveShadow
              onClick={(e) => {
                e.stopPropagation();
                onSelectFloor(floor);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                onHoverFloor(floor.level);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                onHoverFloor(null);
                document.body.style.cursor = "auto";
              }}
            >
              <boxGeometry args={[3.4, 0.44, 2.8]} />
              <meshPhysicalMaterial
                color={active ? "#f59e0b" : "#94a3b8"}
                emissive={active ? "#d97706" : "#000000"}
                emissiveIntensity={active ? 0.55 : 0}
                metalness={0.65}
                roughness={0.18}
                transmission={0.25}
                transparent
                opacity={0.95}
              />
            </mesh>
            {/* Architectural Slab Divider */}
            <mesh position={[0, -0.25, 0]}>
              <boxGeometry args={[3.6, 0.07, 3.0]} />
              <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.4} />
            </mesh>
          </group>
        );
      })}

      {/* Crown / Rooftop Spire on Main Tower */}
      <mesh position={[-1.4, 7.35, 0]} castShadow>
        <boxGeometry args={[2.8, 0.35, 2.2]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Companion East Boutique Tower */}
      <group position={[2.2, 2.6, -0.4]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.2, 4.4, 2.2]} />
          <meshPhysicalMaterial
            color="#64748b"
            metalness={0.7}
            roughness={0.2}
            transparent
            opacity={0.9}
          />
        </mesh>
        <mesh position={[0, 2.35, 0]}>
          <boxGeometry args={[1.8, 0.3, 1.8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function FloorPlateView({
  floor,
  selectedUnit,
  onSelectUnit,
}: {
  floor: FloorData;
  selectedUnit: ApartmentUnit | null;
  onSelectUnit: (unit: ApartmentUnit) => void;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <group position={[0, 0, 0]}>
      {/* Floor Base Slab */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[5.2, 0.12, 4.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Central Elevator & Lobby Core */}
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[0.7, 0.42, 0.7]} />
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* 4 Interactive Apartment Units */}
      {floor.apartments.map((apt) => {
        const isHovered = hoveredId === apt.id;
        const isSelected = selectedUnit?.id === apt.id;
        const baseColor = !apt.available
          ? "#475569"
          : isSelected || isHovered
          ? "#f59e0b"
          : "#10b981";

        return (
          <group key={apt.id} position={apt.position}>
            <mesh
              castShadow
              receiveShadow
              onClick={(e) => {
                e.stopPropagation();
                onSelectUnit(apt);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(apt.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = "auto";
              }}
            >
              <boxGeometry args={apt.size} />
              <meshStandardMaterial
                color={baseColor}
                emissive={isHovered || isSelected ? baseColor : "#000000"}
                emissiveIntensity={0.35}
                roughness={0.25}
                metalness={0.2}
              />
            </mesh>
            <Html position={[0, 0.35, 0]} center distanceFactor={8}>
              <div className="pointer-events-none whitespace-nowrap rounded-full bg-slate-950/90 px-2.5 py-0.5 text-xs font-medium text-white border border-white/15 shadow">
                Unit {apt.unitNumber} · {apt.available ? "Available" : "Reserved"}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function TowerScene({
  mode,
  selectedFloor,
  hoveredFloor,
  onSelectFloor,
  onHoverFloor,
  selectedUnit,
  onSelectUnit,
}: TowerSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: mode === "hero" ? [9, 5, 11] : [0, 5.5, 4.8], fov: 42 }}
      className="h-full w-full"
    >
      <color attach="background" args={["#090d16"]} />
      <fog attach="fog" args={["#090d16", 16, 38]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[10, 16, 8]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-8, 6, -6]} intensity={0.6} color="#fbbf24" />
      <Environment preset="city" />

      {mode === "hero" ? (
        <BuildingModel
          selectedFloor={selectedFloor}
          hoveredFloor={hoveredFloor}
          onSelectFloor={onSelectFloor}
          onHoverFloor={onHoverFloor}
        />
      ) : (
        selectedFloor && (
          <FloorPlateView
            floor={selectedFloor}
            selectedUnit={selectedUnit}
            onSelectUnit={onSelectUnit}
          />
        )
      )}

      <ContactShadows position={[0, -2.55, 0]} opacity={0.45} scale={20} blur={2} />
      <OrbitControls
        enablePan={false}
        minDistance={mode === "hero" ? 6 : 3.5}
        maxDistance={mode === "hero" ? 18 : 10}
        maxPolarAngle={Math.PI / 2 - 0.08}
      />
    </Canvas>
  );
}