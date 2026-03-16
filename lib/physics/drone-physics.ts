export interface DronePhysicsConfig {
  mass: number;
  maxThrustPerMotor: number;
  motorCount: number;
  armLength: number;
}

export function computeMotorForces(
  throttle: number,
  pitch: number,
  roll: number,
  yaw: number,
  config: DronePhysicsConfig
): number[] {
  const baseForce = config.maxThrustPerMotor * throttle * throttle;
  const forces = [
    baseForce + pitch * 0.5 - roll * 0.5 - yaw * 0.5,
    baseForce + pitch * 0.5 + roll * 0.5 + yaw * 0.5,
    baseForce - pitch * 0.5 + roll * 0.5 - yaw * 0.5,
    baseForce - pitch * 0.5 - roll * 0.5 + yaw * 0.5,
  ];
  return forces.map((f) => Math.max(0, f));
}

export const DRONE_PHYSICS_DEFAULTS = {
  linearDamping: 0.5,
  angularDamping: 0.8,
  gravityScale: 1,
  restitution: 0.3,
};
