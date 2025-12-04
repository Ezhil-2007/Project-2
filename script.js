// Offline fixed exchange rates (example values)
const rates = {
    "INR": 1,
    "USD": 0.012,
    "EUR": 0.011,
    "GBP": 0.0096
};

function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;

    if (amount === "" || amount <= 0) {
        document.getElementById("result").innerText = "Please enter a valid amount!";
        return;
    }

    // Convert input amount to INR first
    let amountInINR = amount / rates[from];

    // Convert INR to target currency
    let convertedAmount = amountInINR * rates[to];

    document.getElementById("result").innerText =
        `Converted Amount: ${convertedAmount.toFixed(2)} ${to}`;
}
