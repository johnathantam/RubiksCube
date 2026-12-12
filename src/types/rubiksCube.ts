import type { CubieFaceColor } from "./cubie";

/**
 * Represents a single face of the Rubik's Cube.
 *
 * Each face is a size × size matrix of sticker colors.
 * Individual stickers are accessed using [row][column].
 */
type RubiksCubeFace = CubieFaceColor[][];

/*
 * Represents a single row or column of a Rubik's Cube face.
 */
type RubiksCubeFaceStrip = {
    face: RubiksCubeFace;
    type: "row" | "column";
    index: number;
    reversed: boolean;
};

/**
 * Stores the six faces of the Rubik's Cube.
 *
 * Each face represents its current visible sticker colors.
 */
interface RubiksCubeFaces {
    right: RubiksCubeFace;
    left: RubiksCubeFace;
    top: RubiksCubeFace;
    bottom: RubiksCubeFace;
    front: RubiksCubeFace;
    back: RubiksCubeFace;
}

/**
 * The axis around which a layer of the cube rotates.
 *
 * X-axis: rotates horizontal slices along the left/right axis.
 * Y-axis: rotates layers such as the top and bottom.
 * Z-axis: rotates layers such as the front and back.
 *
 * The axis determines how a layer rotates,
 * but not which layer is selected.
 */
type RubiksCubeRotationAxis = "x" | "y" | "z";

/**
 * The direction of a 90-degree layer rotation.
 *
 *  1 = positive 90-degree rotation
 * -1 = negative 90-degree rotation
 *
 * Follows the Three.js right-hand rotation convention.
 * Whether the rotation appears clockwise or counterclockwise
 * depends on which side of the cube it is viewed from.
 */
type RubiksCubeRotationDirection = -1 | 1;

/*
 * Represents a single move of the cube, which consists of:
 * - the axis of rotation (x, y, or z)
 * - the layer index to rotate (0 to size - 1)
 * - the direction of rotation (-1 for counterclockwise, 1 for clockwise)
 *
 * This structure is used to define and execute moves on the cube.
 */
type RubiksCubeRotation = {
    axis: RubiksCubeRotationAxis;
    index: number;
    direction: RubiksCubeRotationDirection;
};

export type {
    RubiksCubeFace,
    RubiksCubeFaceStrip,
    RubiksCubeFaces,

    RubiksCubeRotationAxis,
    RubiksCubeRotationDirection,
    RubiksCubeRotation
}