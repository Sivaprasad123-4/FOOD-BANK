let requestCount = 0;

document.getElementById("requestForm").addEventListener("submit", function(event) {
  event.preventDefault();

  // Get form values
  const food = document.getElementById("rFoodType").value;
  const qty = document.getElementById("rQuantity").value;
  const needed = document.getElementById("neededDate").value;
  const delivery = document.getElementById("delivery").value;

  // Increase request count
  requestCount++;
  document.getElementById("requestCount").textContent = requestCount;

  // Add to request list
  const li = document.createElement("li");
  li.textContent = ${food} - ${qty}, Needed by: ${needed}, Location: ${delivery};
  document.getElementById("requestList").appendChild(li);

  // Clear form
  document.getElementById("requestForm").reset();
});
