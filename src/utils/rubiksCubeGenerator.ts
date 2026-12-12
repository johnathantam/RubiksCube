import type { CubieData, CubieFaceColor } from "../types/cubie";

/*
    Generates the cubie data for a Rubik's Cube of a given size.
    - Outputs an array of CubieData objects, each representing a cubie in the cube.
 */
function generateCubieData(size: number): CubieData[] {
    const cubies: CubieData[] = [];
    const defaultCubieColor: CubieFaceColor = "#151515";
    const sizeLimit: number = size - 1;

    for (let x = 0; x < size; x++) {
        for (let y = 0; y < size; y++) {
            for (let z = 0; z < size; z++) {
                cubies.push({
                    id: `${x}-${y}-${z}`,
                    position: { x: x, y: y, z: z},
                    colors: {
                        right: x === sizeLimit ? "red" : defaultCubieColor,
                        left: x === 0 ? "orange" : defaultCubieColor,
                        top: y === sizeLimit ? "white" : defaultCubieColor,
                        bottom: y === 0 ? "yellow" : defaultCubieColor,
                        front: z === sizeLimit ? "green" : defaultCubieColor,
                        back: z === 0 ? "blue" : defaultCubieColor
                    }
                });
            }
        }
    }

    return cubies;
}

export { generateCubieData };