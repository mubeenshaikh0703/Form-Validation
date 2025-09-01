// ===== REGISTER FORM =====
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    let isValid = true;

    // Name validation
    if (fullName.value.trim().length < 5) {
      setError(fullName, "Name must be at least 5 characters long");
      isValid = false;
    } else {
      clearError(fullName);
    }

    // Email validation
    if (!email.value.includes("@")) {
      setError(email, "Enter a valid email");
      isValid = false;
    } else {
      clearError(email);
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone.value) || phone.value === "1234567890") {
      setError(phone, "Enter a valid 10-digit phone number");
      isValid = false;
    } else {
      clearError(phone);
    }

    // Password validation
    if (
      password.value.length < 8 ||
      password.value.toLowerCase() === "password" ||
      password.value === fullName.value
    ) {
      setError(password, "Password must be 8+ chars and not common/your name");
      isValid = false;
    } else {
      clearError(password);
    }

    // Confirm password
    if (password.value !== confirmPassword.value) {
      setError(confirmPassword, "Passwords do not match");
      isValid = false;
    } else {
      clearError(confirmPassword);
    }

    // If valid, save user
    if (isValid) {
      const user = {
        fullName: fullName.value,
        email: email.value,
        phone: phone.value,
        password: password.value,
      };
      localStorage.setItem("user", JSON.stringify(user));
      alert("Account created successfully!");
      window.location.href = "login.html";
    }
  });
}

// ===== LOGIN FORM =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && email.value === storedUser.email && password.value === storedUser.password) {
      localStorage.setItem("loggedIn", "true");
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } else {
      setError(email, "Invalid email or password");
      setError(password, "");
    }
  });
}

// ===== DASHBOARD =====
if (window.location.pathname.includes("dashboard.html")) {
  const loggedIn = localStorage.getItem("loggedIn");
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!loggedIn || !storedUser) {
    window.location.href = "login.html";
  } else {
    document.getElementById("welcomeMsg").textContent = `Welcome, ${storedUser.fullName}!`;
    document.getElementById("userInfo").textContent =
      `Email: ${storedUser.email} | Phone: ${storedUser.phone}`;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("loggedIn");
      window.location.href = "login.html";
    });
  }
}

// ===== Helper Functions =====
function setError(input, message) {
  input.classList.add("is-invalid");
  input.nextElementSibling.textContent = message;
}

function clearError(input) {
  input.classList.remove("is-invalid");
  input.nextElementSibling.textContent = "";
}
