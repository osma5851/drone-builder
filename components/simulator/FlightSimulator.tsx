"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Grid } from "@react-three/drei";
import * as THREE from "three";
import { useSimulatorStore } from "@/stores/simulator-store";
import FlightHud from "./FlightHud";

function DroneBody() {
  const droneRef = useRef<THREE.Group>(null!);
  const { keysPressed, setAltitude, setSpeed, setIsFlying } = useSimulatorStore();
  const velRef = useRef({ x: 0, y: 0, z: 0 });
  const posRef = useRef({ x: 0, y: 0.1, z: 0 });

  useEffect(() => {
    const down = (e: KeyboardEvent) => useSimulatorStore.getState().pressKey(e.key);
    const up = (e: KeyboardEvent) => useSimulatorStore.getState().releaseKey(e.key);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame((_, delta) => {
    const k = keysPressed;
    const store = useSimulatorStore.getState();
    const dt = Math.min(delta, 0.05);

    if (k.has(" ")) store.setThrottle(Math.min(1, store.throttle + 0.5 * dt));
    if (k.has("Shift")) store.setThrottle(Math.max(0, store.throttle - 0.5 * dt));

    const t = store.throttle;
    const gravity = -9.81;
    const lift = t * 20;
    const net = gravity + lift;

    velRef.current.y += net * dt;
    velRef.current.y *= (1 - 3 * dt);

    if (k.has("w") || k.has("W")) velRef.current.z -= 2 * t * dt;
    if (k.has("s") || k.has("S")) velRef.current.z += 2 * t * dt;
    if (k.has("a") || k.has("A")) velRef.current.x -= 2 * t * dt;
    if (k.has("d") || k.has("D")) velRef.current.x += 2 * t * dt;

    velRef.current.x *= (1 - 2 * dt);
    velRef.current.z *= (1 - 2 * dt);

    posRef.current.x += velRef.current.x * dt;
    posRef.current.y += velRef.current.y * dt;
    posRef.current.z += velRef.current.z * dt;

    if (posRef.current.y < 0.1) {
      posRef.current.y = 0.1;
      velRef.current.y = 0;
    }

    if (droneRef.current) {
      droneRef.current.position.set(posRef.current.x, posRef.current.y, posRef.current.z);
      droneRef.current.rotation.x = velRef.current.z * 0.3;
      droneRef.current.rotation.z = -velRef.current.x * 0.3;
      if (k.has("q") || k.has("Q")) droneRef.current.rotation.y += 1.5 * dt;
      if (k.has("e") || k.has("E")) droneRef.current.rotation.y -= 1.5 * dt;
    }

    setAltitude(parseFloat(posRef.current.y.toFixed(2)));
    const spd = Math.sqrt(velRef.current.x ** 2 + velRef.current.z ** 2);
    setSpeed(parseFloat(spd.toFixed(2)));
    setIsFlying(posRef.current.y > 0.15);
  });

  return (
    <group ref={droneRef}>
      {/* Body */}
      <mesh castShadow>
        <boxGeometry args={[0.08, 0.025, 0.08]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Arms + motors + props */}
      {([[1, 1], [1, -1], [-1, 1], [-1, -1]] as [number, number][]).map(([x, z], i) => (
        <group key={i} position={[x * 0.1, 0, z * 0.1]} rotation={[0, Math.PI / 4 + i * Math.PI / 2, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.008, 0.012]} />
            <meshStandardMaterial color="#e74c3c" metalness={0.6} />
          </mesh>
          <mesh position={[0.07, 0.015, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.02, 16]} />
            <meshStandardMaterial color="#3498db" metalness={0.9} />
          </mesh>
          <mesh position={[0.07, 0.025, 0]}>
            <boxGeometry args={[0.12, 0.003, 0.012]} />
            <meshStandardMaterial color="#ecf0f1" transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
      <pointLight color="#00ff88" intensity={0.5} distance={0.5} />
    </group>
  );
}

export default function FlightSimulator() {
  return (
    <div className="relative w-full h-full bg-gray-950">
      <Canvas camera={{ position: [1, 1.5, 2], fov: 60 }} shadows>
        <Suspense fallback={null}>
          <fog attach="fog" args={["#0a0a0f", 20, 60]} />
          <ambientLight intensity={0.3} />
          <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
          <Environment preset="night" />
          <Grid
            args={[50, 50]}
            cellColor="#1f2937"
            sectionColor="#374151"
            infiniteGrid
            fadeDistance={30}
          />
          <DroneBody />
          <OrbitControls target={[0, 0.5, 0]} maxPolarAngle={Math.PI / 2} />
        </Suspense>
      </Canvas>
      <FlightHud />
    </div>
  );
}
