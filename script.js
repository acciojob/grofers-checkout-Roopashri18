const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Get all price cells and add them up
  const prices = document.querySelectorAll(".price, .prices");
  let total = 0;
  prices.forEach((cell) => {
    total += Number(cell.textContent);
  });

  // Remove the old total row so repeated clicks don't add duplicates
  const oldRow = document.getElementById("totalRow");
  if (oldRow) {
    oldRow.remove();
  }

  // Create a new row with a single cell
  const row = document.createElement("tr");
  row.id = "totalRow";

  const cell = document.createElement("td");
  cell.colSpan = 2;
  cell.textContent = total;

  row.appendChild(cell);

  const table = document.querySelector("table");
  const tableBody = table.querySelector("tbody") || table;
  tableBody.appendChild(row);
};

getSumBtn.addEventListener("click", getSum);