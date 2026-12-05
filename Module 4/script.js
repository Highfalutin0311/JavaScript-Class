// Check the service quality
function checkQuality(quality) {
    return quality === "great" ||
           quality === "ok" ||
           quality === "poor";
}
// Check the service amount
function checkAmount(amount) {
    return amount !== null &&
           amount.trim() !== "" &&
           !isNaN(Number(amount)) &&
           Number(amount) >= 5 &&
           Number(amount) <= 500;
}
// Calculate and return the tip
function calculateTip(amount, quality) {
    let tip = 0;
    if (quality === "great") {
        tip = amount * 0.20;
    } else if (quality === "ok") {
        tip = amount * 0.15;
    } else {
        tip = amount * 0.10;
    }
    return tip;
}
// Ask for the service amount
let serviceAmount = prompt("Enter the service amount:");
// Ask for the service quality
let serviceQuality = prompt("Was the service great, ok, or poor?");
// Convert the quality to lowercase
if (serviceQuality !== null) {
    serviceQuality = serviceQuality.trim().toLowerCase();
}
// Check the answers
if (!checkQuality(serviceQuality)) {
    document.getElementById("results").innerHTML =
        "Invalid service quality entered.";
} else if (!checkAmount(serviceAmount)) {
    document.getElementById("results").innerHTML =
        "Invalid service amount. Enter $5 to $500.";
} else {
    // Calculate the tip
    let amount = Number(serviceAmount);
    let tipAmount = calculateTip(amount, serviceQuality);
    // Display the results
    document.getElementById("results").innerHTML =
        "Service Amount: $" + amount.toFixed(2) + "<br>" +
        "Service Quality: " + serviceQuality + "<br>" +
        "Recommended Tip: $" + tipAmount.toFixed(2);
}
