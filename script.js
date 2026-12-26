document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevents the page from refreshing

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  // Demo credentials (Change these to test)
  if (username === "admin" && password === "1234") {
    message.style.color = "green";
    message.textContent = "Login successful!";
    // Optional: Redirect to another page after login
    // window.location.href = "dashboard.html";
  } else {
    message.style.color = "red";
    message.textContent = "Invalid username or password.";
  }
});
