import { cubeMapNode } from "three/src/nodes/utils/CubeMapNode.js";
import type { CubiePosition } from "../types/cubie";
import type { RubiksCubeRotationAxis, RubiksCubeRotationDirection, RubiksCubeRotation } from "../types/rubiksCube";

function rotateCubiePosition(cubiePosition: CubiePosition, rubiksCubeRotation: RubiksCubeRotation): CubiePosition {
    let rotatedXPosition = cubiePosition.x;
    let rotatedYPosition = cubiePosition.y;
    let rotatedZPosition = cubiePosition.z;

    // rotate on the x-axis
    if (rubiksCubeRotation.axis === "x") {
        // keep x the same and rotate based on the y and z coordinates
        rotatedYPosition = rubiksCubeRotation.direction * (cubiePosition.z - 1) + 1;
        rotatedZPosition = rubiksCubeRotation.direction * (cubiePosition.y - 1) + 1;
    }

    if (rubiksCubeRotation.axis === "y") {
        // keep y the same and rotate based on the x and z coordinates
        rotatedXPosition = rubiksCubeRotation.direction * (cubiePosition.z - 1) + 1;
        rotatedZPosition = rubiksCubeRotation.direction * (cubiePosition.x - 1) + 1;
    }

    if (rubiksCubeRotation.axis === "z") {
        // keep z the same and rotate based on the x and y coordinates
        rotatedXPosition = rubiksCubeRotation.direction * (cubiePosition.y - 1) + 1;
        rotatedYPosition = rubiksCubeRotation.direction * (cubiePosition.x - 1) + 1;
    }

    return {
        x: rotatedXPosition,
        y: rotatedYPosition,
        z: rotatedZPosition
    }
}

