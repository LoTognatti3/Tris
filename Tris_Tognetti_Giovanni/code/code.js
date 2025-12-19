let turno = "X";
let celle = document.querySelectorAll(".cell");
let status = document.getElementById("stato");

celle.forEach(cella => {
  cella.addEventListener("click", () => {
    if (cella.textContent == "") {
      cella.textContent = turno;
      turno = turno == "X" ? "O" : "X";
      stato.textContent = "Turno: " + turno;
    }
  });
});
