const form = document.getElementById("applicationForm");

const steps = document.querySelectorAll(".form-step");
const stepLabels = document.querySelectorAll(".step-label");

const progressFill = document.getElementById("progressFill");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const successScreen = document.getElementById("successScreen");
const reviewContent = document.getElementById("reviewContent");

const resumeInput = document.getElementById("resume");

let currentStep = 0;
const totalSteps = steps.length;

// Show the correct step
function showStep(step) {

    steps.forEach((section, index) => {
        section.classList.toggle("active", index === step);
    });

    stepLabels.forEach((label, index) => {
        label.classList.toggle("active", index <= step);
    });

    progressFill.style.width = `${((step + 1) / totalSteps) * 100}%`;

    prevBtn.hidden = step === 0;
    nextBtn.hidden = step === totalSteps - 1;
    submitBtn.hidden = step !== totalSteps - 1;

    currentStep = step;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Display an error
function showError(input, message) {

    input.classList.add("invalid");

    const field = input.closest(".field");

    if (field) {
        field.querySelector(".error").textContent = message;
    }
}

// Clear an error
function clearError(input) {

    input.classList.remove("invalid");

    const field = input.closest(".field");

    if (field) {
        field.querySelector(".error").textContent = "";
    }
}

// Validate a URL
function validProfileURL(value, domain) {

    try {
        const url = new URL(value);

        return (
            url.protocol === "https:" &&
            (url.hostname === domain || url.hostname.endsWith("." + domain)) &&
            url.pathname.split("/").filter(Boolean).length >= 1
        );

    } catch {
        return false;
    }
}

// Validate a single field
function validateField(input) {

    const value = input.value.trim();

    clearError(input);

    if (!value) {
        showError(input, "This field is required.");
        return false;
    }

    if (input.id === "fullName") {

        if (!/^[\p{L}][\p{L}\s.'-]{1,59}$/u.test(value)) {
            showError(input, "Enter a valid full name.");
            return false;
        }
    }

    if (input.id === "email") {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!emailPattern.test(value)) {
            showError(input, "Enter a valid email address.");
            return false;
        }
    }

    if (input.id === "phone") {

        if (!/^[6-9]\d{9}$/.test(value)) {
            showError(input, "Enter a valid 10-digit Indian mobile number.");
            return false;
        }
    }

    if (input.id === "city" || input.id === "branch" || input.id === "college") {

        if (value.length < 2) {
            showError(input, "Please enter at least 2 characters.");
            return false;
        }
    }

    if (input.id === "github") {

        if (!validProfileURL(value, "github.com")) {
            showError(input, "Enter a valid GitHub profile URL.");
            return false;
        }
    }

    if (input.id === "linkedin") {

        if (!validProfileURL(value, "linkedin.com")) {
            showError(input, "Enter a valid LinkedIn profile URL.");
            return false;
        }
    }

    return true;
}

// Validate current step
function validateStep(step) {

    const currentSection = steps[step];

    let isValid = true;

    const fields = currentSection.querySelectorAll(
        "input[required]:not([type='checkbox']), select[required], textarea[required]"
    );

    fields.forEach(input => {

        if (!validateField(input)) {
            isValid = false;
        }

    });

    // Skill validation
    if (step === 2) {

        const selectedSkills = document.querySelectorAll(
            'input[name="skills"]:checked'
        );

        const skillsError = document.getElementById("skillsError");

        if (selectedSkills.length === 0) {
            skillsError.textContent = "Select at least one technical skill.";
            isValid = false;
        } else {
            skillsError.textContent = "";
        }
    }

    // Resume validation
    if (step === 2) {

        const file = resumeInput.files[0];

        if (file) {

            const isPDF =
                file.type === "application/pdf" &&
                file.name.toLowerCase().endsWith(".pdf");

            const isWithinSize = file.size <= 2 * 1024 * 1024;

            if (!isPDF) {
                showError(resumeInput, "Only PDF files are accepted.");
                isValid = false;
            } else if (!isWithinSize) {
                showError(resumeInput, "File size must be 2 MB or less.");
                isValid = false;
            }

        }
    }

    if (!isValid) {

        const firstInvalid = currentSection.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }
    }

    return isValid;
}

// Next step
nextBtn.addEventListener("click", () => {

    if (validateStep(currentStep)) {

        if (currentStep === 2) {
            generateReview();
        }

        showStep(currentStep + 1);
    }

});

// Previous step
prevBtn.addEventListener("click", () => {

    showStep(currentStep - 1);

});

// Generate review information
function generateReview() {

    const selectedSkills = [...document.querySelectorAll(
        'input[name="skills"]:checked'
    )].map(skill => skill.value).join(", ");

    const data = [

        ["Full Name", document.getElementById("fullName").value],
        ["Email", document.getElementById("email").value],
        ["Phone", document.getElementById("phone").value],
        ["City", document.getElementById("city").value],

        ["Degree", document.getElementById("degree").value],
        ["Branch", document.getElementById("branch").value],
        ["College", document.getElementById("college").value],
        ["Graduation", document.getElementById("graduation").value],
        ["Work Mode", document.getElementById("workMode").value],

        ["Internship Domain", document.getElementById("domain").value],
        ["Technical Skills", selectedSkills],
        ["GitHub", document.getElementById("github").value],
        ["LinkedIn", document.getElementById("linkedin").value],
        ["Resume", resumeInput.files[0].name]

    ];

    reviewContent.replaceChildren();

    data.forEach(([label, value]) => {

        const item = document.createElement("div");
        item.className = "review-item";

        const title = document.createElement("span");
        title.textContent = label;

        const content = document.createElement("strong");
        content.textContent = value;

        item.append(title, content);

        reviewContent.appendChild(item);

    });

}

// Character counter
const about = document.getElementById("about");
const charCount = document.getElementById("charCount");

about.addEventListener("input", () => {
    charCount.textContent = about.value.length;
});

// Remove validation error while typing
form.addEventListener("input", event => {

    if (event.target.matches("input, select, textarea")) {
        clearError(event.target);
    }

});

form.addEventListener("change", event => {

    if (event.target.name === "skills") {
        document.getElementById("skillsError").textContent = "";
    }

});

// Final submission
form.addEventListener("submit", event => {

    event.preventDefault();

    const consent = document.getElementById("consent");
    const consentError = document.getElementById("consentError");

    if (!consent.checked) {
        consentError.textContent = "Please confirm your information before continuing.";
        consent.focus();
        return;
    }

    consentError.textContent = "";

    // Generate a demo application reference
    const reference = "LP-" + Date.now().toString().slice(-8);

    document.getElementById("referenceId").textContent = reference;

    form.hidden = true;
    document.querySelector(".progress-area").hidden = true;
    document.querySelector(".card-heading").hidden = true;

    successScreen.hidden = false;

});

// Restart application
document.getElementById("restartBtn").addEventListener("click", () => {

    form.reset();

    form.hidden = false;

    document.querySelector(".progress-area").hidden = false;
    document.querySelector(".card-heading").hidden = false;

    successScreen.hidden = true;

    document.getElementById("skillsError").textContent = "";
    document.getElementById("consentError").textContent = "";

    charCount.textContent = "0";

    document.querySelectorAll(".invalid").forEach(input => {
        input.classList.remove("invalid");
    });

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    showStep(0);

});

// Initial state
showStep(0);