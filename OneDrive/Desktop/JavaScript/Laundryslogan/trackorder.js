// Function to schedule a pickup
function schedulePickup() {
    alert("Your pickup request has been scheduled successfully!");
}

// Function to check the status of an order
function checkStatus() {
    let orderId = document.getElementById("orderId").value;
    
    if (orderId.trim() === "") {
        alert("Please enter a valid Order ID.");
        return;
    }

    // Simulated order status response
    let statuses = ["Processing", "In Transit", "Completed", "Delivered"];
    let randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    alert(`Order ID: ${orderId}\nStatus: ${randomStatus}`);
}
