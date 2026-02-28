// Greeting Name
const userName = prompt("Enter your name:");
if (userName) {
  document.getElementById("username").innerText = userName;
}

// Regex validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^[0-9]{10,13}$/;

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone || !message) {
    alert("All fields must be filled!");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Invalid email format!");
    return;
  }

  if (!phoneRegex.test(phone)) {
    alert("Phone number must be 10–13 digits!");
    return;
  }

  document.getElementById("result").innerHTML = `
    <h3>Message Sent</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
  `;

  this.reset();
});