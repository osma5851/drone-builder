"use client";

import dynamic from "next/dynamic";
import PartsCatalog from "@/components/catalog/PartsCatalog";
import BuildValidator from "@/components/validator/BuildValidator";
import BuildManager from "@/components/builds/BuildManager";

const DroneCanvas = dynamic(() => import("@/components/assembly/DroneCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-950 flex items-center justify-center text-gray-500">
      Loading 3D Canvas...
    </div>
  ),
});

export default function BuilderPage() {
  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      {/* Left: Parts Catalog */}
      <div className="w-64 flex-shrink-0 border-r border-gray-700 overflow-hidden flex flex-col">
        <PartsCatalog />
      </div>

      {/* Center: 3D Canvas */}
      <div className="flex-1 relative">
        <DroneCanvas />
      </div>

      {/* Right: Validator + Actions */}
      <div className="w-56 flex-shrink-0 border-l border-gray-700 flex flex-col overflow-y-auto">
        <BuildValidator />
        <BuildManager />
      </div>
    </div>
  );
}
