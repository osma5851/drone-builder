import { create } from "zustand";

interface SimulatorStore {
  throttle: number;
  pitch: number;
  roll: number;
  yaw: number;
  isFlying: boolean;
  altitude: number;
  speed: number;
  keysPressed: Set<string>;
  setThrottle: (v: number) => void;
  setPitch: (v: number) => void;
  setRoll: (v: number) => void;
  setYaw: (v: number) => void;
  setIsFlying: (v: boolean) => void;
  setAltitude: (v: number) => void;
  setSpeed: (v: number) => void;
  pressKey: (key: string) => void;
  releaseKey: (key: string) => void;
  reset: () => void;
}

export const useSimulatorStore = create<SimulatorStore>((set) => ({
  throttle: 0,
  pitch: 0,
  roll: 0,
  yaw: 0,
  isFlying: false,
  altitude: 0,
  speed: 0,
  keysPressed: new Set(),
  setThrottle: (v) => set({ throttle: Math.max(0, Math.min(1, v)) }),
  setPitch: (v) => set({ pitch: v }),
  setRoll: (v) => set({ roll: v }),
  setYaw: (v) => set({ yaw: v }),
  setIsFlying: (v) => set({ isFlying: v }),
  setAltitude: (v) => set({ altitude: v }),
  setSpeed: (v) => set({ speed: v }),
  pressKey: (key) =>
    set((s) => {
      const k = new Set(s.keysPressed);
      k.add(key);
      return { keysPressed: k };
    }),
  releaseKey: (key) =>
    set((s) => {
      const k = new Set(s.keysPressed);
      k.delete(key);
      return { keysPressed: k };
    }),
  reset: () =>
    set({
      throttle: 0,
      pitch: 0,
      roll: 0,
      yaw: 0,
      isFlying: false,
      altitude: 0,
      speed: 0,
    }),
}));
