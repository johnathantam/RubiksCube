import type { CubieData, CubieFaceColor } from "../types/cubie";

function generateCube(size: number): CubieData[] {
    const cubies: CubieData[] = [];
    const defaultCubieColor: CubieFaceColor = "#151515";
    const sizeLimit: number = size - 1;

    for (let x = 0; x < size; x++) {
        for (let y = 0; y < size; y++) {
            for (let z = 0; z < size; z++) {
                cubies.push({
                    id: `${x}-${y}-${z}`,
                    position: { x: x, y: y, z: z},
                    colors: [
                        // right color
                        x === sizeLimit ? "red" : defaultCubieColor,
                        // left color
                        x === 0 ? "orange" : defaultCubieColor,
                        // top color
                        y === sizeLimit ? "white" : defaultCubieColor,
                        // bottom color
                        y === 0 ? "yellow" : defaultCubieColor,
                        // front color
                        z === sizeLimit ? "green" : defaultCubieColor,
                        // back color
                        z === 0 ? "blue" : defaultCubieColor,
                    ],
                });
            }
        }
    }

    return cubies;
}

export { generateCube };