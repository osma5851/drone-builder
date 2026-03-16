"use client";

import { useRef, useState } from "react";
import { PlacedPart } from "@/stores/drone-store";
import { Mesh } from "three";

const SHAPES: Record<string, [number, number, number]> = {
  frame: [0.215, 0.01, 0.215],
  motor: [0.015, 0.025, 0.015],
  propeller: [0.1, 0.003, 0.01],
  esc: [0.03, 0.006, 0.02],
  flight_controller: [0.03, 0.005, 0.03],
  battery: [0.08, 0.025, 0.035],
  camera: [0.025, 0.025, 0.03],
};

export default function PartMesh({
  placedPart,
  onRemove,
}: {
  placedPart: PlacedPart;
  onRemove: () => void;
}) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const dims = SHAPES[placedPart.part.type] || [0.05, 0.05, 0.05];
  const color = hovered ? "#ffffff" : placedPart.part.model_color;

  return (
    <mesh
      ref={meshRef}
      position={placedPart.position}
      rotation={placedPart.rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onDoubleClick={onRemove}
      castShadow
    >
      <boxGeometry args={dims} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} />
    </mesh>
  );
}
