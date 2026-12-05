
/* =========================================
   SENTRYWATCH 24
   WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navCTA = document.querySelector(".nav-cta");

function closeMenu() {
  if (!menuToggle || !navLinks || !navCTA) return;

  menuToggle.classList.remove("active");
  navLinks.classList.remove("active");
  navCTA.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navLinks && navCTA) {

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("active");

    navLinks.classList.toggle("active", isOpen);
    navCTA.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}


/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = document.getElementById("yr");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   SUPABASE CONFIGURATION
========================================= */

// IMPORTANT:
// Use your project URL only.
// Do NOT add /rest/v1 or /quotes here.

const SUPABASE_URL =
  "https://jcncpuybdytqxvsxscvf.supabase.co";

// Your Supabase publishable key
const SUPABASE_KEY =
  "sb_publishable_TYd9dZxUzWWdYXZwUTZ1tA_OU0B4EEJ";


/* =========================================
   INITIALIZE SUPABASE
========================================= */

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);


/* =========================================
   QUOTE FORM SUBMISSION
========================================= */

const quoteForm = document.getElementById("quote-form");
const submitButton = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");


if (quoteForm && submitButton && formStatus) {

  quoteForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Prevent duplicate submissions
    if (submitButton.disabled) return;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";
    formStatus.className = "";

    // Collect form information
    const quote = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      facility_type: document.getElementById("facility").value,
      requirements: document.getElementById("message").value.trim()
    };

    try {

      // Save quote in Supabase
      const { error } = await supabaseClient
        .from("quotes")
        .insert([quote]);

      if (error) {
        throw error;
      }

      // Successful submission
      formStatus.textContent =
        "Thank you! Your inquiry has been submitted successfully. Our team will contact you soon.";

      formStatus.classList.add("success");

      quoteForm.reset();

    } catch (error) {

      console.error("Quote submission error:", error);

      formStatus.textContent =
        "Sorry, we couldn't submit your inquiry. Please try again or contact us directly.";

      formStatus.classList.add("error");

    } finally {

      // Restore submit button
      submitButton.disabled = false;
      submitButton.textContent = "Send Inquiry";

    }

  });

}

