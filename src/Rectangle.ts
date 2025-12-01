// Rectangle.ts
import { Shape2 } from "./Shape2";

export class Rectangle extends Shape2 {

    constructor(x: number, y: number, private _width: number, private _height: number) {
        super(x, y);
    }

    getInfo(): string {
        return `Rectangle at x=${this._x}, y=${this._y}, width=${this._width}, height=${this._height}`;
    }
}
