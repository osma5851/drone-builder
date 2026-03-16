"use client";

import { useDroneStore } from "@/stores/drone-store";

export default function BuildValidator() {
  const { validation, placedParts, buildName, setBuildName } = useDroneStore();

  const totalCost = placedParts.reduce((sum, p) => sum + p.part.price_usd, 0);

  return (
    <div className="bg-gray-900 text-white p-3 space-y-2 text-xs">
      <input
        value={buildName}
        onChange={(e) => setBuildName(e.target.value)}
        className="w-full bg-gray-800 rounded px-2 py-1 text-sm font-bold border border-gray-700 focus:border-blue-500 outline-none"
        placeholder="Build name"
      />

      <div className="grid grid-cols-2 gap-1">
        <MetricRow label="Parts" value={`${placedParts.length}`} />
        <MetricRow label="Cost" value={`$${totalCost.toFixed(0)}`} />
        {validation && (
          <>
            <MetricRow
              label="Weight"
              value={`${validation.totalWeight.toFixed(0)}g`}
            />
            <MetricRow
              label="Thrust"
              value={`${validation.maxThrust.toFixed(0)}g`}
            />
            <MetricRow
              label="T/W Ratio"
              value={validation.thrustRatio.toFixed(2)}
              color={
                validation.thrustRatio >= 2.5
                  ? "text-green-400"
                  : validation.thrustRatio >= 2
                  ? "text-yellow-400"
                  : "text-red-400"
              }
            />
            <MetricRow
              label="Status"
              value={validation.isValid ? "Valid" : "Invalid"}
              color={validation.isValid ? "text-green-400" : "text-red-400"}
            />
          </>
        )}
      </div>

      {validation && (
        <>
          {validation.errors.length > 0 && (
            <div className="space-y-1">
              {validation.errors.map((e, i) => (
                <div key={i} className="text-red-400 bg-red-900/20 rounded px-2 py-1">
                  {e}
                </div>
              ))}
            </div>
          )}
          {validation.warnings.length > 0 && (
            <div className="space-y-1">
              {validation.warnings.map((w, i) => (
                <div key={i} className="text-yellow-400 bg-yellow-900/20 rounded px-2 py-1">
                  {w}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function MetricRow({
  label,
  value,
  color = "text-white",
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="bg-gray-800 rounded p-1 flex justify-between">
      <span className="text-gray-400">{label}</span>
      <span className={`font-mono ${color}`}>{value}</span>
    </div>
  );
}
