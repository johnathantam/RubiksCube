import { useState, useRef, useImperativeHandle } from "react";
import { generateCubieData } from "../../utils/rubiksCubeGenerator";
import { cubiePositionToWorldPosition } from "../../utils/rubiksCubeRenderer";
import { CubieRender } from "../CubieRender/CubieRender";

import type { RefObject, Ref } from "react";
import type { Group, Object3DEventMap } from "three";
import type { RubiksCubeRenderConfig } from "../../types/rubiksCubeRender";
import type { CubieData } from "../../types/cubie";
import type { RubiksCubeRotation } from "../../types/rubiksCube";

interface RubiksCubeRenderHandle {
    renderRotate: (rotation: RubiksCubeRotation) => void;
}

interface RubiksCubeRenderProps {
    config: RubiksCubeRenderConfig;
    ref?: Ref<RubiksCubeRenderHandle>;
}

function RubiksCubeRender({ config, ref }: RubiksCubeRenderProps) {
    const [cubies, setCubies] = useState<CubieData[]>(
        () => generateCubieData(config.size)
    ); 

    const stationaryGroupRef: RefObject<Group<Object3DEventMap> | null> = useRef<Group>(null);
    const rotatingGroupRef: RefObject<Group<Object3DEventMap> | null> = useRef<Group>(null);

    function renderRotate(): void {

    }

    useImperativeHandle(ref, () => ({
        renderRotate
    }));

    return (
        <group>
            <group ref={stationaryGroupRef}>
                {/* Render stationary cubies */}
                {cubies.map((cubie) => (
                    <CubieRender
                        key={cubie.id}
                        position={cubiePositionToWorldPosition(cubie.position, config)}
                        colors={cubie.colors}
                        size={config.cubieSize}
                    />
                ))}
            </group>

            <group ref={rotatingGroupRef}>
                {/* Render rotating cubies */}

            </group>
        </group>
    );
}

export { RubiksCubeRender };