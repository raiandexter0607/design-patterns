/*
🧩 Exercise 1: Shape Factory (OOP)

🎯 Goal:
Create a factory function `shapeFactory(type, size)` that returns
an instance of a shape class (`Circle`, `Square`, `Triangle`).

Each shape should implement a method `.area()` that calculates its area.

📋 Requirements:
- `Circle`: area = π * r^2
- `Square`: area = size^2
- `Triangle`: area = (√3 / 4) * size^2
- Use the factory to decide which class to instantiate.

💡 Hints:
- Avoid using multiple `if`/`else` — you can use an object map instead.
- Example:
  const shape = shapeFactory('circle', 5);
  console.log(shape.area());
*/

class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  area() {
    return Math.PI * Math.pow(this.radius, 2);
  }
}

class Square {
  constructor(size) {
    this.size = size;
  }
  area() {
    return Math.pow(this.size, 2);
  }
}

class Triangle {
  constructor(size) {
    this.size = size;
  }
  area() {
    return (Math.sqrt(3) / 4) * Math.pow(this.size, 2);
  }
}

const shapeFactory = (type, size) => {
  if (!type || !size) {
    throw new Error('type and size are required')
  }

  const shapeMap = {
    circle: Circle,
    square: Square,
    triangle: Triangle,
  };

  const ShapeClass = shapeMap[type.toLowerCase()];
  return ShapeClass ? new ShapeClass(size) : null;
};

const circle = shapeFactory("circle", 5);
const square = shapeFactory("square", 5);
const triangle = shapeFactory("triangle", 5);
console.log(circle.area());
console.log(square.area());
console.log(triangle.area());


//Functional Programming
const shapeFactory2 = (type, size) => {
    const shape = {
        circle: () => ({
            area: () => Math.PI * Math.pow(size, 2)
        }),
        square: () => ({
            area: () => Math.pow(size, 2)
        }),
        triangle: () => ({
            area: () =>(Math.sqrt(3) / 4) * Math.pow(size, 2)
        })
    }

    const shapeMap = shape[type.toLowerCase()]
    return shapeMap ? shapeMap() : null
}

const circle2 = shapeFactory2("circle", 5);
const square2 = shapeFactory2("square", 5);
const triangle2 = shapeFactory2("triangle", 5);
console.log(circle2.area());
console.log(square2.area());
console.log(triangle2.area());
