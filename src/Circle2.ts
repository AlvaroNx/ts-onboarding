// Circle2.ts
import { Shape2 } from "./Shape2";

export class Circle2 extends Shape2 {

    constructor(x: number, y: number, private _radius: number) {
        super(x, y);
    }

    getInfo(): string {
        return `Circle at x=${this._x}, y=${this._y}, radius=${this._radius}`;
    }
}
