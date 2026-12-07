interface RubiksCubeRenderConfig {
    /** Number of cubies along each axis (e.g. 3 for a 3x3x3 cube). */
    size: number;

    /** Width, height, and depth of each individual cubie. */
    cubieSize: number;

    /** Distance between adjacent cubies. */
    gap: number;
}

export type {
    RubiksCubeRenderConfig,
}