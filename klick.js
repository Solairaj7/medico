document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const city = document.getElementById("city").value;
  const neet = document.getElementById("neet").value;
  const preference = document.getElementById("preference").value;
  const loan = document.getElementById("loan").value;
  const message = document.getElementById("message");

  if (!name || !mobile || !city || !neet || !preference || !loan) {
    message.style.color = "red";
    message.textContent = "Please fill all fields";
    return;
  }

  if (!/^\d{10}$/.test(mobile)) {
    message.style.color = "red";
    message.textContent = "Enter a valid 10-digit mobile number";
    return;
  }

  message.style.color = "green";
  message.textContent = "Registration successful! Our team will contact you.";
  document.getElementById("registrationForm").reset();
});