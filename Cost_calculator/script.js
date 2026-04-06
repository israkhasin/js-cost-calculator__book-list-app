const amountInput = document.getElementById("amountInput");
const addAmountButton = document.getElementById("addAmountButton");
const costList = document.getElementById("costList");

let costArry = [];

addAmountButton.addEventListener("click", function () {
  const amount = Number(amountInput.value.trim());

  if (amount == "") {
    alert("Please Enter Cost Amount.");
    return;
  }

  costArry.push({ amount });

  amountInput.value = "";

  const totalCost = costArry.reduce(function (total, currentNumber) {
    return total + currentNumber.amount;
  }, 0);

  costList.innerHTML = `<p style="text-align:center; font-size:25px"><b>${totalCost}</b></p>`;
});
