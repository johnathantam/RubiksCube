import type { CubiePosition } from "../types/cubie";
import type { RubiksCubeRenderConfig } from "../types/rubiksCubeRender";

function cubiePositionToWorldPosition(cubiePosition: CubiePosition, rubiksCubeRenderConfig: RubiksCubeRenderConfig): CubiePosition {
    const spacing: number = rubiksCubeRenderConfig.cubieSize + rubiksCubeRenderConfig.gap;
    const offset: number = (rubiksCubeRenderConfig.size - 1) / 2;

    return {
        x: (cubiePosition.x - offset) * spacing,
        y: (cubiePosition.y - offset) * spacing,
        z: (cubiePosition.z - offset) * spacing
    };
}

export { cubiePositionToWorldPosition };