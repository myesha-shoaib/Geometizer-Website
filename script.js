function calculateCircle() {
  let radius = document.getElementById("radius").value;
  let pi = 3.142;

  if (radius === "" || radius <= 0) {
    document.getElementById("circumference").innerText = "Please enter a valid radius.";
    document.getElementById("area").innerText = "";
    return;
  }

  radius = Number(radius);

  let circumference = 2 * pi * radius;
  let area = pi * radius * radius;

  document.getElementById("circumference").innerText =
    "The circumference is: " + circumference.toFixed(2);

  document.getElementById("area").innerText =
    "The area is: " + area.toFixed(2);
}