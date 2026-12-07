import type { CubiePosition, CubieColors } from "../../types/cubie";

interface CubieProps {
    position: CubiePosition;
    colors: CubieColors;
    size: number;
}

function Cubie({ position, colors, size, }: CubieProps) {
    return (
        <mesh position={[position.x, position.y, position.z]}>
            // create a box of equal dimensions of size
            <boxGeometry args={[size, size, size]} />

            // loop through the colors for each face of the cubie and create a material for each face
            {colors.map((color, index) => (
                <meshStandardMaterial
                    key={index}
                    attach={`material-${index}`}
                    color={color}
                />
            ))}
        </mesh>
    );
}

export { Cubie };