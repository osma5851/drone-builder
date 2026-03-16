import { create } from "zustand";
import { persist } from "zustand/middleware";

export type PartType =
  | "frame"
  | "motor"
  | "propeller"
  | "esc"
  | "flight_controller"
  | "battery"
  | "camera";

export interface Part {
  id: string;
  name: string;
  brand: string;
  type: PartType;
  specs: Record<string, number | string>;
  weight_g: number;
  price_usd: number;
  model_color: string;
  image_url: string;
}

export interface PlacedPart {
  instanceId: string;
  part: Part;
  position: [number, number, number];
  rotation: [number, number, number];
  snapPointId?: string;
}

export interface BuildValidation {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  thrustRatio: number;
  totalWeight: number;
  maxThrust: number;
}

interface DroneStore {
  parts: Part[];
  placedParts: PlacedPart[];
  selectedPartId: string | null;
  buildName: string;
  validation: BuildValidation | null;
  setParts: (parts: Part[]) => void;
  addPlacedPart: (placed: PlacedPart) => void;
  removePlacedPart: (instanceId: string) => void;
  setSelectedPart: (id: string | null) => void;
  setBuildName: (name: string) => void;
  setValidation: (v: BuildValidation) => void;
  clearBuild: () => void;
}

export const useDroneStore = create<DroneStore>()(
  persist(
    (set) => ({
      parts: [],
      placedParts: [],
      selectedPartId: null,
      buildName: "My Drone",
      validation: null,
      setParts: (parts) => set({ parts }),
      addPlacedPart: (placed) =>
        set((s) => ({ placedParts: [...s.placedParts, placed] })),
      removePlacedPart: (instanceId) =>
        set((s) => ({
          placedParts: s.placedParts.filter((p) => p.instanceId !== instanceId),
        })),
      setSelectedPart: (id) => set({ selectedPartId: id }),
      setBuildName: (name) => set({ buildName: name }),
      setValidation: (validation) => set({ validation }),
      clearBuild: () =>
        set({ placedParts: [], validation: null, buildName: "My Drone" }),
    }),
    { name: "drone-build-storage" }
  )
);
