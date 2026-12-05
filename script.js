const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  const prices = document.querySelectorAll(".price");
  let total = 0;
  prices.forEach((cell) => {
    total += Number(cell.textContent);
  });

  // Avoid duplicate total rows on repeated clicks
  const oldRow = document.getElementById("totalRow");
  if (oldRow) {
    oldRow.remove();
  }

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