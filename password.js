let attempts = 0;
let otpCode = "123456"; // Demo OTP

document.addEventListener("DOMContentLoaded", () => {
  let account = localStorage.getItem("selectedAccount");
  if (account) {
    document.getElementById("accountName").innerText = "Enter Password for " + account;
  }
});

function checkPassword() {
  let pass = document.getElementById("passwordInput").value;
  let error = document.getElementById("errorMsg");

  if (pass === "password123") { // demo password
    alert("Login Successful!");
    window.location.href = "log.html";
  } else {
    attempts++;
    error.innerText = "Incorrect Password!";
    if (attempts >= 3) {
      document.getElementById("passwordBox").style.display = "none";
      document.getElementById("otpBox").style.display = "block";
    }
  }
}

function verifyOtp() {
  let enteredOtp = document.getElementById("otpInput").value;
  let msg = document.getElementById("otpMsg");

  if (enteredOtp === otpCode) {
    document.getElementById("otpBox").style.display = "none";
    document.getElementById("resetBox").style.display = "block";
  } else {
    msg.innerText = "Invalid OTP!";
  }
}

function changePassword() {
  let newPass = document.getElementById("newPass").value;
  let rePass = document.getElementById("rePass").value;
  let msg = document.getElementById("resetMsg");

  if (!newPass || !rePass) {
    msg.innerText = "Please fill all fields!";
    return;
  }
  if (newPass !== rePass) {
    msg.innerText = "Passwords do not match!";
    return;
  }

  alert("Password changed successfully!");
  window.location.href = "log.html";
}

function skipChange() {
  alert("Password reset skipped. Logged in successfully.");
  window.location.href = "log.html";
}
