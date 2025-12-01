// Driver5.ts
import { Shape2 } from "./Shape2";
import { Circle2 } from "./Circle2";
import { Rectangle } from "./Rectangle";

let shapes: Shape2[] = [];

shapes.push(new Circle2(5, 10, 15));
shapes.push(new Rectangle(20, 30, 40, 50));

for (let shape of shapes) {
    console.log(shape.getInfo());
}
