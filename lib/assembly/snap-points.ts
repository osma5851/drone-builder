import { Part } from "@/stores/drone-store";

export interface SnapPoint {
  id: string;
  position: [number, number, number];
  type: "motor" | "fc" | "battery" | "camera" | "esc";
  occupied: boolean;
}

export function generateSnapPoints(frame: Part): SnapPoint[] {
  const wheelbase = (frame.specs.wheelbase_mm as number) / 1000;
  const motorCount = (frame.specs.motor_count as number) || 4;
  const radius = wheelbase / 2;
  const points: SnapPoint[] = [];

  for (let i = 0; i < motorCount; i++) {
    const angle = (i / motorCount) * Math.PI * 2 + Math.PI / 4;
    points.push({
      id: `motor-${i}`,
      position: [
        Math.cos(angle) * radius,
        0.02,
        Math.sin(angle) * radius,
      ],
      type: "motor",
      occupied: false,
    });
  }

  points.push({ id: "fc-0", position: [0, 0.02, 0], type: "fc", occupied: false });
  points.push({ id: "battery-0", position: [0, -0.015, 0], type: "battery", occupied: false });
  points.push({ id: "camera-0", position: [0, 0.01, -radius * 0.7], type: "camera", occupied: false });
  points.push({ id: "esc-0", position: [radius * 0.3, 0.01, 0], type: "esc", occupied: false });

  return points;
}

export function getSnapTypeForPart(partType: string): string {
  const map: Record<string, string> = {
    motor: "motor",
    flight_controller: "fc",
    battery: "battery",
    camera: "camera",
    esc: "esc",
    propeller: "motor",
  };
  return map[partType] || "fc";
}

export function findNearestSnapPoint(
  position: [number, number, number],
  snapPoints: SnapPoint[],
  partType: string,
  threshold = 0.04
): SnapPoint | null {
  const targetType = getSnapTypeForPart(partType);
  let nearest: SnapPoint | null = null;
  let minDist = threshold;

  for (const sp of snapPoints) {
    if (sp.occupied) continue;
    if (sp.type !== targetType) continue;
    const dx = position[0] - sp.position[0];
    const dy = position[1] - sp.position[1];
    const dz = position[2] - sp.position[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist < minDist) {
      minDist = dist;
      nearest = sp;
    }
  }

  return nearest;
}
