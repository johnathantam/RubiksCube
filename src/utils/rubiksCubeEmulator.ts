import type { CubieFaceColor } from "../types/cubie";
import type { RubiksCubeFace, RubiksCubeFaces, RubiksCubeRotation, RubiksCubeRotationDirection } from "../types/rubiksCube";

class RubiksCubeEmulator {
    private rubiksCubeSize: number;
    private rubiksCubeFaces: RubiksCubeFaces;

    constructor(size: number) {
        this.rubiksCubeSize = size;
        this.rubiksCubeFaces = {
            right: this.initializeRubiksCubeFace("red"),
            left: this.initializeRubiksCubeFace("orange"),
            top: this.initializeRubiksCubeFace("white"),
            bottom: this.initializeRubiksCubeFace("yellow"),
            front: this.initializeRubiksCubeFace("green"),
            back: this.initializeRubiksCubeFace("blue")
        };
    }

    private initializeRubiksCubeFace(color: CubieFaceColor): RubiksCubeFace {
        const face: RubiksCubeFace = [];

        for (let row = 0; row < this.rubiksCubeSize; row++) {
            const currentRow: CubieFaceColor[] = [];

            for (let col = 0; col < this.rubiksCubeSize; col++) {
                currentRow.push(color);
            }

            face.push(currentRow);
        }

        return face;
    }

    private getRubiksCubeRow(face: RubiksCubeFace, row: number): CubieFaceColor[] {
        return face[row];
    }

    private setRubiksCubeRow(face: RubiksCubeFace, row: number, newRow: CubieFaceColor[]): void {
        face[row] = newRow;
    }

    private getRubiksCubeColumn(face: RubiksCubeFace, column: number): CubieFaceColor[] {
        const rubiksCubeColumn: CubieFaceColor[] = [];

        for (let row = 0; row < face.length; row++) {
            rubiksCubeColumn.push(face[row][column]);
        }

        return rubiksCubeColumn;
    }

    private setRubiksCubeColumn(face: RubiksCubeFace, column: number, newColumn: CubieFaceColor[]): void {
        for (let row = 0; row < this.rubiksCubeSize; row++) {
            face[row][column] = newColumn[row];
        }
    }

    private rotateLayerOnXAxis(layer: number, direction: RubiksCubeRotationDirection): void {
        // Define the rotation order and column index for each face.
        const faceRotationOrder: { face: RubiksCubeFace; column: number; }[] = [
            { face: this.rubiksCubeFaces.top, column: layer },
            { face: this.rubiksCubeFaces.front, column: layer },
            { face: this.rubiksCubeFaces.bottom, column: layer },
            { face: this.rubiksCubeFaces.back, column: this.rubiksCubeSize - 1 - layer }
        ];

        // Save the original columns before modifying any faces.
        const originalFaceColumns: CubieFaceColor[][] = faceRotationOrder.map(({ face, column }) =>
            this.getRubiksCubeColumn(face, column)
        );

        // Transfer each column to its destination.
        for (let i = 0; i < faceRotationOrder.length; i++) {
            const nextFace: number = (i + direction + faceRotationOrder.length) % faceRotationOrder.length;

            const source: { face: RubiksCubeFace, column: number } = faceRotationOrder[i];
            const destination: { face: RubiksCubeFace, column: number } = faceRotationOrder[nextFace];
            const colors: CubieFaceColor[] = originalFaceColumns[i];

            // Reverse stickers entering or leaving the back face.
            if (source.face === this.rubiksCubeFaces.back || destination.face === this.rubiksCubeFaces.back) {
                colors.reverse();
            }

            // Transfer the stickers to the destination column.
            this.setRubiksCubeColumn(
                destination.face,
                destination.column,
                colors
            );
        }
    }

    private rotateLayerOnYAxis(layer: number, direction: RubiksCubeRotationDirection) {
        // Define the rotation order and column index for each face.
        const faceRotationOrder: { face: RubiksCubeFace; row: number; }[] = [
            { face: this.rubiksCubeFaces.top, row: layer },
            { face: this.rubiksCubeFaces.front, row: layer },
            { face: this.rubiksCubeFaces.bottom, row: layer },
            { face: this.rubiksCubeFaces.back, row: layer }
        ];

        // Save the original columns before modifying any faces.
        const originalFaceColumns: CubieFaceColor[][] = faceRotationOrder.map(({ face, column }) =>
            this.getRubiksCubeColumn(face, column)
        );
    }



    public rotate(rotation: RubiksCubeRotation) {

    }
}