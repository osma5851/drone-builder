"use client";

import { useState } from "react";
import { useDroneStore } from "@/stores/drone-store";

export default function BuildManager() {
  const { placedParts, buildName, validation, clearBuild } = useDroneStore();
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    const build = {
      name: buildName,
      parts: placedParts,
      total_weight_g: validation?.totalWeight || 0,
      max_thrust_g: validation?.maxThrust || 0,
      thrust_ratio: validation?.thrustRatio || 0,
      is_valid: validation?.isValid || false,
    };
    await fetch("/api/builds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(build),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-gray-900 text-white p-3 space-y-2">
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Build Actions</h3>
      <button
        onClick={handleSave}
        className="w-full bg-blue-600 hover:bg-blue-700 rounded px-3 py-2 text-sm font-medium transition-colors"
      >
        {saved ? "Saved!" : "Save Build"}
      </button>
      <button
        onClick={clearBuild}
        className="w-full bg-gray-700 hover:bg-gray-600 rounded px-3 py-2 text-sm font-medium transition-colors"
      >
        Clear Build
      </button>
    </div>
  );
}
