"use client";

import { useEffect, useState } from "react";
import { Part, PartType, useDroneStore } from "@/stores/drone-store";

const TYPE_COLORS: Record<PartType, string> = {
  frame: "bg-red-500",
  motor: "bg-blue-500",
  propeller: "bg-green-500",
  esc: "bg-orange-500",
  flight_controller: "bg-purple-500",
  battery: "bg-yellow-500",
  camera: "bg-gray-500",
};

const TYPE_ICONS: Record<PartType, string> = {
  frame: "🔲",
  motor: "⚙️",
  propeller: "🌀",
  esc: "⚡",
  flight_controller: "🧠",
  battery: "🔋",
  camera: "📷",
};

export default function PartsCatalog({ onDragPart }: { onDragPart?: (part: Part) => void }) {
  const { parts, setParts } = useDroneStore();
  const [filter, setFilter] = useState<PartType | "all">("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (parts.length === 0) {
      setLoading(true);
      fetch("/api/parts")
        .then((r) => r.json())
        .then((d) => { setParts(d.parts); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [parts.length, setParts]);

  const types: (PartType | "all")[] = ["all", "frame", "motor", "propeller", "esc", "flight_controller", "battery", "camera"];
  const filtered = filter === "all" ? parts : parts.filter((p) => p.type === filter);

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white">
      <div className="p-3 border-b border-gray-700">
        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Parts Catalog</h2>
        <div className="flex flex-wrap gap-1">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-2 py-1 rounded text-xs capitalize transition-colors ${
                filter === t ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {t === "all" ? "All" : TYPE_ICONS[t as PartType]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {loading && <div className="text-gray-400 text-sm p-4 text-center">Loading parts...</div>}
        {filtered.map((part) => (
          <div
            key={part.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("application/json", JSON.stringify(part));
              onDragPart?.(part);
            }}
            className="flex items-center gap-2 p-2 bg-gray-800 rounded cursor-grab hover:bg-gray-700 active:cursor-grabbing transition-colors border border-transparent hover:border-gray-600"
          >
            <div className={`w-2 h-8 rounded-full ${TYPE_COLORS[part.type]}`} />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">{part.name}</div>
              <div className="text-xs text-gray-400">{part.brand} • {part.weight_g}g • ${part.price_usd}</div>
            </div>
            <div className="text-lg">{TYPE_ICONS[part.type]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
