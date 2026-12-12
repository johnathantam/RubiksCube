import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { RubiksCubeRender } from "../RubiksCubeRender/RubiksCubeRender";
import type { RubiksCubeRenderConfig } from "../../types/rubiksCubeRender";

function RubiksCubeScene() {
    const config: RubiksCubeRenderConfig = {
        size: 3,
        cubieSize: 0.95,
        gap: 0.05,
    };

    return (
        <Canvas camera={{ position: [6, 5, 6], fov: 45 }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 10, 5]} intensity={2} />
            <RubiksCubeRender config={config} />
            <OrbitControls enablePan={false} />
        </Canvas>
    );
}

export { RubiksCubeScene };