import { useMemo } from "react";
import type { RubiksCubeConfig } from "../../types/rubiksCube";
import { generateCube } from "../../utils/rubiksCubeGenerator";
import { toWorldPosition } from "../../utils/rubiksCubeCoordinates";
import { Cubie } from "../Cubie/Cubie";

interface RubiksCubeProps {
  config: RubiksCubeConfig;
}

function RubiksCube({ config }: RubiksCubeProps) {
  const cubies = useMemo(
    () => generateCube(config.size),
    [config.size]
  );

  return (
    <group>
      {cubies.map((cubie) => (
        <Cubie
          key={cubie.id}
          position={toWorldPosition(cubie.position, config)}
          colors={cubie.colors}
          size={config.cubieSize}
        />
      ))}
    </group>
  );
}

export { RubiksCube };