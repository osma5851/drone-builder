import { PlacedPart, BuildValidation } from "@/stores/drone-store";

export function validateBuild(placedParts: PlacedPart[]): BuildValidation {
  const errors: string[] = [];
  const warnings: string[] = [];

  const frame = placedParts.find((p) => p.part.type === "frame");
  const motors = placedParts.filter((p) => p.part.type === "motor");
  const battery = placedParts.find((p) => p.part.type === "battery");
  const fc = placedParts.find((p) => p.part.type === "flight_controller");
  const props = placedParts.filter((p) => p.part.type === "propeller");

  if (!frame) errors.push("NO_FRAME: A frame is required");
  if (!battery) errors.push("NO_BATTERY: A battery is required");
  if (!fc) warnings.push("MISSING_FC: No flight controller added");

  const requiredMotors = frame
    ? (frame.part.specs.motor_count as number) || 4
    : 4;

  if (motors.length < requiredMotors)
    errors.push(
      `INSUFFICIENT_MOTORS: Need ${requiredMotors} motors, have ${motors.length}`
    );

  if (props.length < motors.length)
    warnings.push(
      `MISSING_PROPS: ${motors.length - props.length} motor(s) missing propellers`
    );

  const totalWeight = placedParts.reduce((sum, p) => sum + p.part.weight_g, 0);

  const totalThrust = motors.reduce((sum, m) => {
    return sum + ((m.part.specs.max_thrust_g as number) || 500);
  }, 0);

  const thrustRatio = totalWeight > 0 ? totalThrust / totalWeight : 0;

  if (thrustRatio < 2 && motors.length >= requiredMotors && frame && battery)
    errors.push(
      `INSUFFICIENT_THRUST: Thrust ratio ${thrustRatio.toFixed(2)} < 2.0 (need more powerful motors or lighter parts)`
    );
  else if (thrustRatio < 2.5 && thrustRatio >= 2)
    warnings.push(`LOW_THRUST_RATIO: ${thrustRatio.toFixed(2)} — aim for 2.5+`);

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    thrustRatio,
    totalWeight,
    maxThrust: totalThrust,
  };
}
