"use client";

import { useSimulatorStore } from "@/stores/simulator-store";

export default function FlightHud() {
  const { throttle, altitude, speed, isFlying } = useSimulatorStore();

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between">
        <div className="bg-black/60 backdrop-blur rounded-lg px-3 py-2 text-white text-xs font-mono">
          <div className="text-green-400">{isFlying ? "FLYING" : "GROUNDED"}</div>
        </div>
        <div className="bg-black/60 backdrop-blur rounded-lg px-3 py-2 text-white text-xs font-mono space-y-1">
          <div>ALT: <span className="text-blue-400">{altitude.toFixed(1)}m</span></div>
          <div>SPD: <span className="text-yellow-400">{speed.toFixed(1)}m/s</span></div>
        </div>
      </div>

      {/* Throttle bar */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 h-40 w-6 bg-black/60 backdrop-blur rounded-full flex flex-col-reverse overflow-hidden">
        <div
          className="bg-green-500 rounded-full transition-all duration-100"
          style={{ height: `${throttle * 100}%` }}
        />
      </div>

      {/* Controls legend */}
      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur rounded-lg p-3 text-xs text-gray-400 font-mono space-y-1">
        <div className="text-white font-bold mb-1">Controls</div>
        <div><span className="text-white">Space/Shift</span> Throttle up/down</div>
        <div><span className="text-white">W/S</span> Pitch</div>
        <div><span className="text-white">A/D</span> Roll</div>
        <div><span className="text-white">Q/E</span> Yaw</div>
      </div>

      {/* Crosshair */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-4 h-px bg-green-500/50" />
        <div className="h-4 w-px bg-green-500/50 absolute" />
      </div>
    </div>
  );
}
