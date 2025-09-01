function initForm() {

  // ========== Populate Days, Months, Years ==========
  function populateSelects() {
    const daySelect = document.getElementById("day");
    const monthSelect = document.getElementById("month");
    const yearSelect = document.getElementById("year");

    // Days
    for (let d = 1; d <= 31; d++) {
      let opt = document.createElement("option");
      opt.value = d;
      opt.text = d;
      daySelect.appendChild(opt);
    }

    // Months
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    months.forEach((m, i) => {
      let opt = document.createElement("option");
      opt.value = i+1;
      opt.text = m;
      monthSelect.appendChild(opt);
    });

    // Years
    const currentYear = new Date().getFullYear();
    for (let y = currentYear; y >= 1900; y--) {
      let opt = document.createElement("option");
      opt.value = y;
      opt.text = y;
      yearSelect.appendChild(opt);
    }
  }
  populateSelects();

  // ========== Password Rules ==========
  const password = document.getElementById("password");
  const ruleLength = document.getElementById("rule-length");
  const ruleNumber = document.getElementById("rule-number");

  password.addEventListener("input", () => {
    const val = password.value;
    checkRule(ruleLength, val.length >= 8);
    checkRule(ruleNumber, /\d/.test(val));
  });

  function checkRule(element, condition) {
    if (condition) {
      element.textContent = "✔ " + element.textContent.slice(2);
      element.classList.add("valid");
    } else {
      element.textContent = "✖ " + element.textContent.slice(2);
      element.classList.remove("valid");
    }
  }

  // ========== Form Validation ==========
  const form = document.getElementById("signupForm");
  const nameInput = document.getElementById("fullname");
  const phoneInput = document.getElementById("phone");
  const confirmInput = document.getElementById("confirmPassword");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    let valid = true;

    // Name check
    if (nameInput.value.trim().length < 3) {
      document.getElementById("nameError").textContent = "Name must be at least 3 characters";
      valid = false;
    }

    // Phone check
    if (phoneInput.value.trim().length !== 11 || !/^\d+$/.test(phoneInput.value)) {
      document.getElementById("phoneError").textContent = "Phone must be 11 digits";
      valid = false;
    }

    // Confirm password check
    if (password.value !== confirmInput.value.trim()) {
      document.getElementById("confirmError").textContent = "Passwords do not match";
      valid = false;
    }

    if (valid) {
      alert("✅ Account Created Successfully!");
      form.reset();
    }
  });

  // ========== Remove Errors on Input ==========
  nameInput.addEventListener("input", () => {
    if (nameInput.value.trim().length >= 3) {
      document.getElementById("nameError").textContent = "";
    }
  });

  phoneInput.addEventListener("input", () => {
    if (phoneInput.value.trim().length === 11 && /^\d+$/.test(phoneInput.value)) {
      document.getElementById("phoneError").textContent = "";
    }
  });

  confirmInput.addEventListener("input", () => {
    if (password.value === confirmInput.value.trim()) {
      document.getElementById("confirmError").textContent = "";
    }
  });
}

// ✅ تشغيل الفانكشن أول ما الصفحة تفتح
window.onload = initForm;
