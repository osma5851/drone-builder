"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Build {
  id: string;
  name: string;
  total_weight_g: number;
  thrust_ratio: number;
  is_valid: boolean;
  created_at: string;
}

export default function BuildsPage() {
  const [builds, setBuilds] = useState<Build[]>([]);

  useEffect(() => {
    fetch("/api/builds")
      .then((r) => r.json())
      .then((d) => setBuilds(d.builds || []));
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Builds</h1>
          <Link
            href="/builder"
            className="bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-2 font-medium transition-colors"
          >
            + New Build
          </Link>
        </div>

        {builds.length === 0 ? (
          <div className="text-center text-gray-500 py-20">
            <div className="text-6xl mb-4">🚁</div>
            <div className="text-xl mb-2">No builds yet</div>
            <Link href="/builder" className="text-blue-400 hover:text-blue-300">
              Start building
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {builds.map((build) => (
              <div key={build.id} className="bg-gray-900 rounded-xl p-4 border border-gray-800 hover:border-gray-600 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold">{build.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${build.is_valid ? "bg-green-900 text-green-400" : "bg-red-900 text-red-400"}`}>
                    {build.is_valid ? "Valid" : "Invalid"}
                  </span>
                </div>
                <div className="text-sm text-gray-400 space-y-1">
                  <div>Weight: {build.total_weight_g.toFixed(0)}g</div>
                  <div>T/W: {build.thrust_ratio.toFixed(2)}</div>
                  <div className="text-xs text-gray-600">{new Date(build.created_at).toLocaleDateString()}</div>
                </div>
                <Link href="/simulator" className="mt-3 block text-center bg-gray-800 hover:bg-gray-700 rounded px-3 py-1.5 text-sm transition-colors">
                  Simulate
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
