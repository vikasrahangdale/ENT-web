import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

/** Convert latitude/longitude to 3D position on sphere */
function latLonToVec3(lat, lon, radius = 2) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/** 🌍 Earth */
function Earth() {
  const earthRef = useRef();
  const texture = useMemo(
    () => new THREE.TextureLoader().load("/public/model/textures/earth.jpeg"),
    []
  );

  useFrame(() => {
    earthRef.current.rotation.y += 0.0008; // slow spin
  });

  return (
  <mesh ref={earthRef} scale={[1.5, 1.5, 1.5]}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
}

/** 📍 Countries (20+) */
const countries = [
  { name: "India", lat: 20.5937, lon: 78.9629 },
  { name: "USA", lat: 37.0902, lon: -95.7129 },
  { name: "China", lat: 35.8617, lon: 104.1954 },
  { name: "Brazil", lat: -14.235, lon: -51.9253 },
  { name: "Germany", lat: 51.1657, lon: 10.4515 },
  { name: "Australia", lat: -25.2744, lon: 133.7751 },
  { name: "Russia", lat: 61.524, lon: 105.3188 },
  { name: "South Africa", lat: -30.5595, lon: 22.9375 },
  { name: "Canada", lat: 56.1304, lon: -106.3468 },
  { name: "France", lat: 46.6034, lon: 1.8883 },
  { name: "Japan", lat: 36.2048, lon: 138.2529 },
  { name: "Saudi Arabia", lat: 23.8859, lon: 45.0792 },
  { name: "UK", lat: 55.3781, lon: -3.436 },
  { name: "Italy", lat: 41.8719, lon: 12.5674 },
  { name: "Mexico", lat: 23.6345, lon: -102.5528 },
  { name: "Indonesia", lat: -0.7893, lon: 113.9213 },
  { name: "Argentina", lat: -38.4161, lon: -63.6167 },
  { name: "Egypt", lat: 26.8206, lon: 30.8025 },
  { name: "South Korea", lat: 35.9078, lon: 127.7669 },
  { name: "Turkey", lat: 38.9637, lon: 35.2433 }
];

function CountryMarkers() {
  return countries.map((c, i) => {
    const pos = latLonToVec3(c.lat, c.lon, 2.02);
    return (
      <mesh key={i} position={pos}>
        
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color={"orange"}
          emissive={"yellow"}
          emissiveIntensity={1.5}
        />
        <Html position={[0, 0.07, 0]}>
          <div
            style={{
              color: "white",
              fontSize: "9px",
              fontFamily: "sans-serif",
              background: "rgba(0,0,0,0.4)",
              padding: "2px 4px",
              borderRadius: "3px",
              whiteSpace: "nowrap"
            }}
          >
            {c.name}
          </div>
        </Html>
      </mesh>
    );
  });
}

/** ✈️ Simple low-poly airplane model
    - body: long box
    - wings: flat boxes
    - tail: vertical + horizontal stabilizer
*/
function AirplaneModel({ color = "white" }) {
  const group = useRef();

  return (
    <group ref={group} scale={0.12}>
      {/* body */}
      <mesh>
        <boxGeometry args={[4, 0.6, 0.6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>

      {/* wings */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 0.1, 4]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>

      {/* tail wing */}
      <mesh position={[-1.6, 0.2, 0]}>
        <boxGeometry args={[0.8, 0.1, 1.5]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>

      {/* tail vertical fin */}
      <mesh position={[-1.7, 0.6, 0]}>
        <boxGeometry args={[0.3, 1, 0.2]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>

      {/* cockpit tip */}
      <mesh position={[2.2, 0, 0]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={"skyblue"} emissive={"skyblue"} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

/** 🚛 TradeRoute with plane animation
    - plane moves along curve
    - plane faces forward direction
    - plane banks/tilts to give "ulta / turning" feel
*/
function TradeRoute({ from, to, color = "aqua", speed = 0.12 }) {
  const planeRef = useRef();

  // compute start/end on surface
  const start = useMemo(() => latLonToVec3(from.lat, from.lon, 2.05), [from]);
  const end = useMemo(() => latLonToVec3(to.lat, to.lon, 2.05), [to]);

  // midpoint lifted for arc
  const curve = useMemo(() => {
    const mid = start
      .clone()
      .add(end)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(2.35); // raise arc above Earth
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [start, end]);

  // tube geometry for visible path
  const tubeGeom = useMemo(
    () => new THREE.TubeGeometry(curve, 64, 0.008, 8, false),
    [curve]
  );

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * speed) % 1; // plane progress [0..1)
    const pos = curve.getPointAt(t);
    const nextT = (t + 0.01) % 1;
    const nextPos = curve.getPointAt(nextT);

    // position
    planeRef.current.position.copy(pos);

    // direction of travel
    const dir = nextPos.clone().sub(pos).normalize();

    // look rotation
    const targetQuat = new THREE.Quaternion();
    targetQuat.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir); // default plane faces +X
    planeRef.current.quaternion.copy(targetQuat);

    // banking/tilt for style
    // we tilt plane around its forward axis (dir)
    // make it oscillate so it looks dynamic
    const bankAmount = Math.sin(clock.elapsedTime * 2) * 0.6; // radians
    const bankQuat = new THREE.Quaternion();
    bankQuat.setFromAxisAngle(dir, bankAmount);
    planeRef.current.quaternion.multiply(bankQuat);

    // slight nose-up so it feels like it's arcing over globe
    const noseUpQuat = new THREE.Quaternion();
    noseUpQuat.setFromAxisAngle(
      new THREE.Vector3(0, 0, 1),
      THREE.MathUtils.degToRad(5)
    );
    planeRef.current.quaternion.multiply(noseUpQuat);
  });

  return (
    <>
      {/* glowing route line */}
      <mesh geometry={tubeGeom}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* airplane */}
      <group ref={planeRef}>
        <AirplaneModel color={"white"} />
      </group>
    </>
  );
}

/** 🌐 Main Scene */
export default function EarthTradeScene() {
  return (
    <Canvas
      camera={{ position: [0, 3, 6], fov: 60 }}
      style={{
        width: "100vw",
        height: "100vh",
        background: "radial-gradient(circle at 20% 20%, #1a1a2e 0%, #000 80%)"
      }}
    >
      {/* Lighting for sexy glossy look */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} />
      <directionalLight position={[-5, -2, -3]} intensity={0.4} color={"blue"} />

      {/* Camera control */}
      <OrbitControls
      enableZoom={false}
        enablePan={false}
        minDistance={3}
        maxDistance={10}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.4}
      />

      {/* Earth + pins */}
      <Earth />
      <CountryMarkers />

      {/* Trade routes with planes */}
      <TradeRoute from={countries[0]} to={countries[1]} color="deepskyblue" speed={0.12} />
      <TradeRoute from={countries[2]} to={countries[4]} color="hotpink" speed={0.1} />
      <TradeRoute from={countries[8]} to={countries[9]} color="gold" speed={0.15} />
      <TradeRoute from={countries[10]} to={countries[0]} color="lime" speed={0.18} />
      <TradeRoute from={countries[5]} to={countries[6]} color="violet" speed={0.14} />
    </Canvas>
  );
}
