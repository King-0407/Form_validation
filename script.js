document.getElementById("panForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  // Full Name validation
  let name = document.getElementById("fullname").value.trim();
  let nameRegex = /^[A-Za-z ]{4,}$/;
  if (!nameRegex.test(name)) {
    document.getElementById("nameError").innerText = "Name must have at least 4 letters (only alphabets & spaces).";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email validation (must be KPRIET domain)
  let email = document.getElementById("email").value.trim();
  let emailRegex = /^[a-zA-Z0-9._%+-]+@kpriet\.ac\.in$/;
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").innerText = "Only KPRIET email ID allowed (e.g., abc@kpriet.ac.in).";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Phone validation
  let phone = document.getElementById("phone").value.trim();
  let phoneRegex = /^(\+91-)?[6-9]\d{9}$/;
  if (!phoneRegex.test(phone)) {
    document.getElementById("phoneError").innerText = "Enter valid phone number (9876543210 or +91-9876543210).";
    valid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  // Zip Code validation
  let zip = document.getElementById("zipcode").value.trim();
  let zipRegex = /^\d{6}$/;
  if (!zipRegex.test(zip)) {
    document.getElementById("zipError").innerText = "PIN code must be exactly 6 digits.";
    valid = false;
  } else {
    document.getElementById("zipError").innerText = "";
  }

  // DOB validation
  let dob = document.getElementById("dob").value;
  if (dob) {
    let birthDate = new Date(dob);
    let today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    if (age < 18) {
      document.getElementById("dobError").innerText = "Age must be at least 18 years.";
      valid = false;
    } else {
      document.getElementById("dobError").innerText = "";
    }
  } else {
    document.getElementById("dobError").innerText = "Please select your date of birth.";
    valid = false;
  }

  // Password validation
  let password = document.getElementById("password").value;
  let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!passRegex.test(password)) {
    document.getElementById("passError").innerText = "Password must have 8+ chars, include upper, lower, digit & special character.";
    valid = false;
  } else {
    document.getElementById("passError").innerText = "";
  }

  // Confirm Password
  let confirmPassword = document.getElementById("confirmPassword").value;
  if (password !== confirmPassword || confirmPassword === "") {
    document.getElementById("confirmError").innerText = "Passwords do not match.";
    valid = false;
  } else {
    document.getElementById("confirmError").innerText = "";
  }

  // Final submit
  if (valid) {
    alert("✅ PAN Card Application submitted successfully!");
    document.getElementById("panForm").reset();
  }
});
