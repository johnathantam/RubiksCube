import type { CubieColors, CubiePosition } from "../types/cubie";
import type { RubiksCubeRotationAxis, RubiksCubeRotationDirection } from "../types/rubiksCube";

function rotateCubiePosition(cubiePosition: CubiePosition, rubiksCubeRotationAxis: RubiksCubeRotationAxis, rubiksCubeRotationDirection: RubiksCubeRotationDirection, rubiksCubeSize: number): CubiePosition {
    const { x, y, z } = cubiePosition;

    if (rubiksCubeRotationAxis == "x") {
        return {
            x: x,
            y: (rubiksCubeRotationDirection == 1) ? z : rubiksCubeSize - 1 - z,
            z: (rubiksCubeRotationDirection == 1) ? rubiksCubeSize - 1 - y : y
        }
    } else if (rubiksCubeRotationAxis == "y") {
        return {
            x: (rubiksCubeRotationDirection == 1) ? rubiksCubeSize - 1 - z : z,
            y: y,
            z: (rubiksCubeRotationDirection == 1) ? x : rubiksCubeSize - 1 - x
        }
    } else {
        return {
            x: (rubiksCubeRotationDirection == 1) ? y : rubiksCubeSize - 1 - y,
            y: (rubiksCubeRotationDirection == 1) ? rubiksCubeSize - 1 - x : x,
            z: z
        }
    }
}

function rotateCubieColors(cubieColors: CubieColors, rubiksCubeRotationAxis: RubiksCubeRotationAxis, rubiksCubeRotationDirection: RubiksCubeRotationDirection): CubieColors {
    const { top, front, bottom, back, left, right } = cubieColors;

    if (rubiksCubeRotationAxis == "x") {
        return {
            left: left,
            right: right,
            top: (rubiksCubeRotationDirection == 1) ? front : back,
            back: (rubiksCubeRotationDirection == 1) ? top : bottom,
            bottom: (rubiksCubeRotationDirection == 1) ? back : front,
            front: (rubiksCubeRotationDirection == 1) ? bottom : top,
        }
    } else if (rubiksCubeRotationAxis == "y") {
        return {
            top: top,
            bottom: bottom,
            back: (rubiksCubeRotationDirection == 1) ? left : right,
            front: (rubiksCubeRotationDirection == 1) ? right : left,
            left: (rubiksCubeRotationDirection == 1) ? front : back,
            right: (rubiksCubeRotationDirection == 1) ? back : front,
        }
    } else {
        return {
            back: back,
            front: front,
            top: (rubiksCubeRotationDirection == 1) ? left : right,
            bottom: (rubiksCubeRotationDirection == 1) ? right : left,
            left: (rubiksCubeRotationDirection == 1) ? bottom : top,
            right: (rubiksCubeRotationDirection == 1) ? top : bottom,
        }
    }
}

export { 
    rotateCubiePosition,
    rotateCubieColors
};