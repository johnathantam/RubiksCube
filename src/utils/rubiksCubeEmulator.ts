import type { CubieFaceColor } from "../types/cubie";
import type { RubiksCubeFace, RubiksCubeFaceStrip, RubiksCubeFaces, RubiksCubeRotation, RubiksCubeRotationDirection } from "../types/rubiksCube";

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

    private getRubiksCubeFaceStrip(strip: RubiksCubeFaceStrip): CubieFaceColor[] {
        const { face, type, index } = strip;

        return type === "row"
            ? [...this.getRubiksCubeRow(face, index)]
            : this.getRubiksCubeColumn(face, index);
    }

    private setRubiksCubeFaceStrip(strip: RubiksCubeFaceStrip, colors: CubieFaceColor[]): void {
        const { face, type, index } = strip;

        if (type === "row") {
            this.setRubiksCubeRow(face, index, colors);
        } else {
            this.setRubiksCubeColumn(face, index, colors);
        }
    }

    private rotateFaceStrips(faceRotationOrder: RubiksCubeFaceStrip[], direction: RubiksCubeRotationDirection): void {
        const originalFaceStripColors: CubieFaceColor[][] = faceRotationOrder.map(strip => this.getRubiksCubeFaceStrip(strip));

        for (let i = 0; i < faceRotationOrder.length; i++) {
            const nextFaceStripIndex: number = (i + direction + faceRotationOrder.length) % faceRotationOrder.length;
            const sourceFaceStrip: RubiksCubeFaceStrip = faceRotationOrder[i];
            const destinationFaceStrip: RubiksCubeFaceStrip = faceRotationOrder[nextFaceStripIndex];

            // if switching strips with another face that has a reversed orientation
            // then we must reverse our current strip to match the new orientation
            // e.g. back face (reversed = true) to top face (reversed = false)
            const shouldReverse: boolean = 
                sourceFaceStrip.reversed !== destinationFaceStrip.reversed;

            const colors = shouldReverse
                ? [...originalFaceStripColors[i]].reverse()
                : originalFaceStripColors[i];

            this.setRubiksCubeFaceStrip(destinationFaceStrip, colors);
        }
    }

    private rotateFaceStripsOnXAxis(index: number, direction: RubiksCubeRotationDirection): void {
        const rubiksCubeFaces: RubiksCubeFaces = this.rubiksCubeFaces;
        const faceRotationOrder: RubiksCubeFaceStrip[] = [
            { face: rubiksCubeFaces.top, type: "column", index: index, reversed: false },
            { face: rubiksCubeFaces.back, type: "column", index: this.rubiksCubeSize - 1 - index, reversed: true },
            { face: rubiksCubeFaces.bottom, type: "column", index: index, reversed: false },
            { face: rubiksCubeFaces.front, type: "column", index: index, reversed: false }
        ]

        this.rotateFaceStrips(faceRotationOrder, direction);
    }

    private rotateFaceStripsOnYAxis(index: number, direction: RubiksCubeRotationDirection): void {
        const rubiksCubeFaces: RubiksCubeFaces = this.rubiksCubeFaces;
        const faceRotationOrder: RubiksCubeFaceStrip[] = [
            { face: rubiksCubeFaces.back, type: "row", index: this.rubiksCubeSize - 1 - index, reversed: false },
            { face: rubiksCubeFaces.right, type: "row", index: this.rubiksCubeSize - 1 - index, reversed: false },
            { face: rubiksCubeFaces.front, type: "row", index: this.rubiksCubeSize - 1 - index, reversed: false },
            { face: rubiksCubeFaces.left, type: "row", index: this.rubiksCubeSize - 1 - index, reversed: false },
        ]

        this.rotateFaceStrips(faceRotationOrder, direction);
    }

    private rotateFaceStripsOnZAxis(index: number, direction: RubiksCubeRotationDirection): void {
        const rubiksCubeFaces: RubiksCubeFaces = this.rubiksCubeFaces;
        const faceRotationOrder: RubiksCubeFaceStrip[] = [
            { face: rubiksCubeFaces.top, type: "row", index: index, reversed: false },
            { face: rubiksCubeFaces.right, type: "column", index: this.rubiksCubeSize - 1 - index, reversed: false },
            { face: rubiksCubeFaces.bottom, type: "row", index: this.rubiksCubeSize - 1 - index, reversed: true },
            { face: rubiksCubeFaces.left, type: "column", index: index, reversed: true },
        ]

        this.rotateFaceStrips(faceRotationOrder, direction);
    }

    private rotateFace(face: RubiksCubeFace, direction: RubiksCubeRotationDirection): void {
        // take the transpose of the face in place (turn all rows into columns)
        for (let row = 0; row < face.length; row++) {
            for (let col = row + 1; col < face.length; col++) {
                [face[row][col], face[col][row]] = [face[col][row], face[row][col]];
            }
        }

        // rotate the face 90 degrees clockwise
        // reverse each row's content
        if (direction == 1) {
            for (let row = 0; row < face.length; row++) {
                face[row].reverse();
            }
        }

        // rotate the face 90 degrees counter clockwise
        // reverse the row order
        if (direction == -1) {
            face.reverse();
        }
    }

    public rotate(rotation: RubiksCubeRotation) {
        if (rotation.axis == "x") {
            if (rotation.index == 0) {
                this.rotateFace(this.rubiksCubeFaces.left, -1 * rotation.direction as RubiksCubeRotationDirection);
            }

            if (rotation.index == (this.rubiksCubeSize - 1)) {
                this.rotateFace(this.rubiksCubeFaces.right, rotation.direction);
            }

            this.rotateFaceStripsOnXAxis(rotation.index, rotation.direction);
        }

        if (rotation.axis == "y") {
            if (rotation.index == 0) {
                this.rotateFace(this.rubiksCubeFaces.bottom, rotation.direction);
            }

            if (rotation.index == (this.rubiksCubeSize - 1)) {
                this.rotateFace(this.rubiksCubeFaces.top, -1 * rotation.direction as RubiksCubeRotationDirection);
            }

            this.rotateFaceStripsOnYAxis(rotation.index, rotation.direction);
        }

        if (rotation.axis == "z") {
            if (rotation.index == 0) {
                this.rotateFace(this.rubiksCubeFaces.back, -1 * rotation.direction as RubiksCubeRotationDirection);
            }

            if (rotation.index == (this.rubiksCubeSize - 1)) {
                this.rotateFace(this.rubiksCubeFaces.front, rotation.direction);
            }

            this.rotateFaceStripsOnZAxis(rotation.index, rotation.direction);
        }
    }
}

export { RubiksCubeEmulator };