// Portfolio-3: Array2 Sum to 25
// Author: Joshua Adeyemi
// Date: 2025-12-23

const array1 = [13, -22, 82, 17, 96, 45, 23, 87, -12, -71];
const array2 = new Array(10);
let i: number;

// Processing
for (i = 0; i < 10; i++) {
  array2[i] = 25 - array1[i];
}

// Output
console.log("Array1:", array1.join(", "));
console.log("Array2:", array2.join(", "));

