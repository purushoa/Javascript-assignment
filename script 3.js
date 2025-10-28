let a = parseFloat(prompt("Enter side a:"));
let b = parseFloat(prompt("Enter side b:"));
let c = parseFloat(prompt("Enter side c:"));

let result = "";

if (a === b && b === c) {
  result = "Equilateral triangle";
} else if (a === b || b === c || a === c) {
  result = "Isosceles triangle";
} else if (a !== b && b !== c && a !== c) {
  result = "Scalene triangle";
} else {
  result = "Invalid input";
}

document.getElementById("result").innerHTML = result;