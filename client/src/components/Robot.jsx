/* eslint-disable react/no-unknown-property */
import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const FACING = 1.2; // model rotation that looks at the camera

const Model = () => {
  const { scene } = useLoader(GLTFLoader, "/late/scene.glb", (loader) =>
    loader.setMeshoptDecoder(MeshoptDecoder)
  );
  const group = useRef();
  const target = useRef({ turn: 0, tilt: 0 });
  const invalidate = useThree((state) => state.invalidate);

  // Turn towards the pointer; frames are drawn only while it is moving
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const look = (e) => {
      target.current = {
        turn: (e.clientX / innerWidth - 0.75) * 0.9,
        tilt: (e.clientY / innerHeight - 0.5) * 0.2,
      };
      invalidate();
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, [invalidate]);

  useFrame((_, delta) => {
    const { rotation } = group.current;
    const ease = 1 - Math.exp(-6 * Math.min(delta, 0.05));
    const turn = FACING + target.current.turn - rotation.y;
    const tilt = 0.05 - target.current.tilt - rotation.z;
    rotation.y += turn * ease;
    rotation.z += tilt * ease;
    if (Math.abs(turn) + Math.abs(tilt) > 0.002) invalidate();
  });

  return (
    <group ref={group} rotation={[0, FACING, 0.05]} position={[0, -2.9, 0]}>
      <primitive object={scene} scale={1.75} />
    </group>
  );
};

const Robot = () => (
  <Canvas
    frameloop="demand"
    dpr={[1, 2]}
    camera={{ position: [20, 3, 5], fov: 22 }}
  >
    <hemisphereLight intensity={1.5} groundColor="black" />
    <pointLight intensity={1} />
    <directionalLight position={[10, 10, 5]} intensity={1.2} />
    <Suspense fallback={null}>
      <Model />
    </Suspense>
  </Canvas>
);

export default Robot;
