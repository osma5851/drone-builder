"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";
import { SnapPoint } from "@/lib/assembly/snap-points";

export default function SnapIndicator({
  snapPoint,
  isHovered,
  onHover,
}: {
  snapPoint: SnapPoint;
  isHovered: boolean;
  onHover: (sp: SnapPoint | null) => void;
}) {
  const ringRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 2;
    }
  });

  return (
    <mesh
      ref={ringRef}
      position={snapPoint.position}
      onPointerOver={() => onHover(snapPoint)}
      onPointerOut={() => onHover(null)}
    >
      <torusGeometry args={[0.02, 0.003, 8, 32]} />
      <meshStandardMaterial
        color={isHovered ? "#00ff88" : "#4488ff"}
        emissive={isHovered ? "#00ff88" : "#2244ff"}
        emissiveIntensity={0.5}
      />
    </mesh>
  );
}
