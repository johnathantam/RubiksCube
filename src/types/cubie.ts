/**
 * The possible colors of a cubie's face.
 *
 * "#151515" represents a black, stickerless face,
 * typically hidden inside the Rubik's Cube.
 */
type CubieFaceColor =
    | "red"
    | "orange"
    | "white"
    | "yellow"
    | "green"
    | "blue"
    | "#151515";

/**
 * The six face colors of an individual cubie.
 *
 * The order matches the Three.js BoxGeometry material indices.
 *
 * These colors are relative to the cubie's original orientation
 * and remain unchanged when the cubie moves or rotates.
 */
type CubieColors = [
    right: CubieFaceColor,  // +X
    left: CubieFaceColor,   // -X
    top: CubieFaceColor,    // +Y
    bottom: CubieFaceColor, // -Y
    front: CubieFaceColor,  // +Z
    back: CubieFaceColor    // -Z
];

/**
 * Represents a cubie's current logical position in the cube grid.
 *
 * Each coordinate ranges from 0 to size - 1.
 *
 * X-axis: left to right
 * Y-axis: bottom to top
 * Z-axis: back to front
 *
 * For example, in a 3x3x3 cube:
 * [0, 0, 0] = bottom-left-back corner
 * [1, 1, 1] = center of the cube
 * [2, 2, 2] = top-right-front corner
 *
 * This position changes when a layer is rotated.
 * It is not the cubie's actual Three.js world position.
 */
interface CubiePosition {
  x: number;
  y: number;
  z: number;
}

/**
 * Represents an individual physical piece of the Rubik's Cube.
 */
interface CubieData {
    // Permanent unique identifier that stays the same during rotations.
    id: string;

    // Current logical position of the cubie within the cube grid.
    position: CubiePosition;

    // Permanent face colors attached to the cubie.
    colors: CubieColors;
}


export type {
    CubiePosition,
    CubieFaceColor,
    CubieColors,
    CubieData,
};