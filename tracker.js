// i need a simlpe budget tracker that takes in what the user plans to spend for the month and the amount they have spent so far and tells them how much they have left to spend for the month and helps them distibute their remaining budget according to how many days are left in the month and gives a warning to the user if they have gone over their budget
document.getElementById("budgetForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const planned = parseFloat(document.getElementById("plannedBudget").value);
    const spent = parseFloat(document.getElementById("spentSoFar").value);

    const today = new Date();
    const totalDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const remainingDays = totalDays - today.getDate();

    const remainingBudget = planned - spent;
    const dailyAllowance = remainingBudget / remainingDays;

    let output = "";

    if (remainingBudget < 0) {
        output += `<p class="warning">⚠️ You have exceeded your budget by $${Math.abs(remainingBudget).toFixed(2)}!</p>`;
    } else {
        output += `<p><strong>Remaining Budget:</strong> $${remainingBudget.toFixed(2)}</p>`;
        output += `<p><strong>Days Left This Month:</strong> ${remainingDays}</p>`;
        output += `<p><strong>You can spend:</strong> $${dailyAllowance.toFixed(2)} per day</p>`;
    }

    document.getElementById("result").innerHTML = output;
});

