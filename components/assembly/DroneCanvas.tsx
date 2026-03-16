"use client";

import { Suspense, useRef, useState, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid, Environment } from "@react-three/drei";
import { Part, PlacedPart, useDroneStore } from "@/stores/drone-store";
import { generateSnapPoints, SnapPoint } from "@/lib/assembly/snap-points";
import { validateBuild } from "@/lib/assembly/validator";
import PartMesh from "./PartMesh";
import SnapIndicator from "./SnapIndicator";

let idCounter = 0;

export default function DroneCanvas() {
  const { placedParts, addPlacedPart, removePlacedPart, setValidation } = useDroneStore();
  const [snapPoints, setSnapPoints] = useState<SnapPoint[]>([]);
  const [hoveredSnap, setHoveredSnap] = useState<SnapPoint | null>(null);

  const frame = placedParts.find((p) => p.part.type === "frame");

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      try {
        const partData = e.dataTransfer.getData("application/json");
        if (!partData) return;
        const part: Part = JSON.parse(partData);

        if (part.type === "frame") {
          const placed: PlacedPart = {
            instanceId: `part-${idCounter++}`,
            part,
            position: [0, 0, 0],
            rotation: [0, 0, 0],
          };
          addPlacedPart(placed);
          const snaps = generateSnapPoints(part);
          setSnapPoints(snaps);
          const newParts = [...placedParts.filter((p) => p.part.type !== "frame"), placed];
          setValidation(validateBuild(newParts));
        } else if (hoveredSnap) {
          const placed: PlacedPart = {
            instanceId: `part-${idCounter++}`,
            part,
            position: hoveredSnap.position,
            rotation: [0, 0, 0],
            snapPointId: hoveredSnap.id,
          };
          addPlacedPart(placed);
          setSnapPoints((sps) =>
            sps.map((sp) => (sp.id === hoveredSnap.id ? { ...sp, occupied: true } : sp))
          );
          const newParts = [...placedParts, placed];
          setValidation(validateBuild(newParts));
          setHoveredSnap(null);
        }
      } catch {
        // ignore parse errors
      }
    },
    [placedParts, hoveredSnap, addPlacedPart, setValidation]
  );

  return (
    <div
      className="w-full h-full bg-gray-950 relative"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <Canvas camera={{ position: [0.5, 0.5, 0.5], fov: 60 }} shadows>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
          <Environment preset="city" />
          <Grid args={[10, 10]} cellColor="#374151" sectionColor="#4b5563" />
          <OrbitControls makeDefault />

          {placedParts.map((pp) => (
            <PartMesh
              key={pp.instanceId}
              placedPart={pp}
              onRemove={() => {
                removePlacedPart(pp.instanceId);
                if (pp.snapPointId) {
                  setSnapPoints((sps) =>
                    sps.map((sp) => (sp.id === pp.snapPointId ? { ...sp, occupied: false } : sp))
                  );
                }
                const remaining = placedParts.filter((p) => p.instanceId !== pp.instanceId);
                setValidation(validateBuild(remaining));
              }}
            />
          ))}

          {snapPoints
            .filter((sp) => !sp.occupied)
            .map((sp) => (
              <SnapIndicator
                key={sp.id}
                snapPoint={sp}
                isHovered={hoveredSnap?.id === sp.id}
                onHover={setHoveredSnap}
              />
            ))}
        </Suspense>
      </Canvas>

      {placedParts.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-gray-500">
            <div className="text-5xl mb-3">🚁</div>
            <div className="text-sm">Drag a frame to start building</div>
          </div>
        </div>
      )}
    </div>
  );
}
