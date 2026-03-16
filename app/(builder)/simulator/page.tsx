"use client";

import dynamic from "next/dynamic";

const FlightSimulator = dynamic(() => import("@/components/simulator/FlightSimulator"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen bg-gray-950 flex items-center justify-center text-gray-500 text-lg">
      Loading Flight Simulator...
    </div>
  ),
});

export default function SimulatorPage() {
  return (
    <div className="w-full h-screen">
      <FlightSimulator />
    </div>
  );
}
