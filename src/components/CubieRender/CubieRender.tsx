import type { CubiePosition, CubieColors } from "../../types/cubie";

interface CubieRenderProps {
    position: CubiePosition;
    colors: CubieColors;
    size: number;
}

function CubieRender({ position, colors, size, }: CubieRenderProps) {
    return (
        <mesh position={[position.x, position.y, position.z]}>
            // create a box of equal dimensions of size
            <boxGeometry args={[size, size, size]} />

            // loop through the colors for each face of the cubie and create a material for each face
            {Object.values(colors).map((color, index) => (
                <meshStandardMaterial
                    key={index}
                    attach={`material-${index}`}
                    color={color}
                />
            ))}
        </mesh>
    );
}

export { CubieRender };