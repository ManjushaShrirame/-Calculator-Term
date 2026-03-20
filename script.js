const premium = 10000;

function showFinalResult(){
  let homeLoan = Number(document.getElementById("homeLoan").value || 0);
  let otherLoan = Number(document.getElementById("otherLoan").value || 0);
  let savings = Number(document.getElementById("savings").value || 0);
  let retirementAge = Number(document.getElementById("retirementAge").value || 0);

  let netLiability = (homeLoan + otherLoan) - savings;

  let ageRetirementSum = age + retirementAge;

  document.getElementById("summary").innerHTML = `
    <div class="summary-box"><b>Current Age:</b> ${age}</div>
    <div class="summary-box"><b>Retirement Age:</b> ${retirementAge}</div>
    <div class="summary-box"><b>Age + Retirement Age:</b> ${ageRetirementSum}</div>

    <div class="summary-box"><b>My Annual Income:</b> ₹${income.toLocaleString("en-IN")}</div>

    <div class="summary-box"><b>Outstanding Home Loan:</b> ₹${homeLoan.toLocaleString("en-IN")}</div>
    <div class="summary-box"><b>Other Loans:</b> ₹${otherLoan.toLocaleString("en-IN")}</div>
    <div class="summary-box"><b>Existing Savings:</b> ₹${savings.toLocaleString("en-IN")}</div>

    <div class="summary-box"><b>Net Liability:</b> ₹${netLiability.toLocaleString("en-IN")}</div>
    <div class="summary-box"><b>Recommended Life Cover:</b> ₹${cover.toLocaleString("en-IN")}</div>


  `;
}
