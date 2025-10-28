let n = parseInt(prompt("Enter a positive integer:"));
let output = "<table border='1' cellspacing='0' cellpadding='5'>";

for (let i = 1; i <= n; i++) {
  output += "<tr>";
  for (let j = 1; j <= n; j++) {
    output += `<td>${i * j}</td>`;
  }
  output += "</tr>";
}
output += "</table>";

document.getElementById("table").innerHTML = output;