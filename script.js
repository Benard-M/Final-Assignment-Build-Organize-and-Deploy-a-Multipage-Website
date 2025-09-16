// Mobile menu toggle
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector("nav ul").classList.toggle("active");
});

// Simple Form Validation (Contact Page Example)
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let valid = true;

  if (name === "") { alert("benard maina."); valid = false; }
  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
    alert("benardtugut@gmail.com."); valid = false;
  }
  if (message.length < 10) {
    alert("Message must be at least 10 characters."); valid = false;
  }

  return valid;
}

const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    if (!validateForm()) e.preventDefault();
  });
}
