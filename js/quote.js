
/* =========================================
   SENTRYWATCH 24
   QUOTE SUBMISSION JAVASCRIPT
========================================= */

// SUPABASE CONFIGURATION

const SUPABASE_URL =
  "https://jcncpuybdytqxvsxscvf.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_TYd9dZxUzWWdYXZwUTZ1tA_OU0B4EEJ";

// INITIALIZE SUPABASE

const quoteForm = document.getElementById("quote-form");
const submitButton = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");

const yearElement = document.getElementById("yr");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

let supabaseClient = null;

if (window.supabase?.createClient) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );
}

// FORM SUBMISSION

if (quoteForm && submitButton && formStatus) {

  quoteForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (submitButton.disabled) return;

    if (!supabaseClient) {
      formStatus.textContent =
        "The submission service is currently unavailable. Please contact us directly.";

      formStatus.className = "error";
      return;
    }

    submitButton.disabled = true;
    submitButton.innerHTML = "<span>Sending your request...</span>";

    formStatus.textContent = "";
    formStatus.className = "";

    // KEEP EXISTING DATABASE FIELD NAMES

    const quote = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      facility_type: document.getElementById("facility").value,
      requirements: document.getElementById("message").value.trim()
    };

    try {

      // EXISTING SUPABASE INSERT OPERATION

      const { error } = await supabaseClient
        .from("quotes")
        .insert([quote]);

      if (error) {
        throw error;
      }

      // SUCCESS

      formStatus.textContent =
        "Thank you! Your inquiry has been submitted successfully. Our team will contact you soon.";

      formStatus.className = "success";

      quoteForm.reset();

      formStatus.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    } catch (error) {

      console.error("Quote submission error:", error);

      formStatus.textContent =
        "Sorry, we couldn't submit your inquiry. Please try again or contact us directly.";

      formStatus.className = "error";

    } finally {

      submitButton.disabled = false;

      submitButton.innerHTML =
        "<span>Submit Quote Request</span><span aria-hidden='true'>→</span>";

    }

  });

}

// QUOTE PAGE SCROLL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if (
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  !("IntersectionObserver" in window)
) {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
} else {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(element => observer.observe(element));
}