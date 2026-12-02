/* ==========================================================================
   RUH POD — Minimal Corporate Website Interactions
   ========================================================================== */

(function () {
  "use strict";

  const RUH_POD_CONFIG = {
    businessEmail: "Ruhpodgifts@gmail.com",
    lushEmail: "lushatjennybulk@gmail.com",
    phoneDisplay: "+91 94812 41290",
    whatsappNumber: "919481241290",
    cataloguePath: "assets/ruh-pod-corporate-catalogue.pdf",
    formEndpoint: ""
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header State, Mobile Drawer & Active Navigation
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    const updateHeaderScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    const setDrawerOpen = (isOpen) => {
      if (!navToggle || !mobileDrawer) return;
      navToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.hidden = !isOpen;
    };

    if (navToggle && mobileDrawer) {
      navToggle.addEventListener("click", () => {
        const expanded = navToggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!expanded);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setDrawerOpen(false);
      });
    }

    const navLinks = document.querySelectorAll(".primary-nav .nav-link");
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && navLinks.length && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              link.classList.toggle("is-active", href === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     2. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     3. Toast Helper & Corporate Brochure Download
     ------------------------------------------------------------------------ */
  let toastTimeout = null;
  function showToast(message) {
    const toast = document.getElementById("toast-notice");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.hidden = true;
    }, 5000);
  }

  function initCatalogueLinks() {
    const triggers = document.querySelectorAll(".catalogue-trigger");
    triggers.forEach((link) => {
      link.addEventListener("click", async (event) => {
        if (window.location.protocol.startsWith("http")) {
          event.preventDefault();
          const targetHref = link.getAttribute("href") || RUH_POD_CONFIG.cataloguePath;
          const fileName = link.getAttribute("data-download-name") || "RUH-POD-Corporate-Brochure.pdf";
          try {
            const res = await fetch(targetHref, { method: "HEAD" });
            if (res.ok) {
              const tempLink = document.createElement("a");
              tempLink.href = targetHref;
              tempLink.download = fileName;
              document.body.appendChild(tempLink);
              tempLink.click();
              tempLink.remove();
            } else {
              showToast("Unable to download brochure right now. Please email Ruhpodgifts@gmail.com.");
            }
          } catch {
            showToast("Unable to download brochure right now. Please email Ruhpodgifts@gmail.com.");
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Corporate Enquiry Form Validation & Dispatch
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = document.getElementById("corporate-enquiry-form");
    const statusEl = document.getElementById("form-status");
    const confirmationPanel = document.getElementById("enquiry-confirmation");
    const summaryEl = document.getElementById("confirmation-summary");
    const previewEl = document.getElementById("confirmation-preview");
    const confirmEmailBtn = document.getElementById("confirm-email-btn");
    const confirmWhatsappBtn = document.getElementById("confirm-whatsapp-btn");
    const resetBtn = document.getElementById("reset-form-btn");

    if (!form) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (statusEl) statusEl.textContent = "";

      const requiredFields = form.querySelectorAll("[required]");
      let firstInvalid = null;

      requiredFields.forEach((field) => {
        const val = field.value.trim();
        const isEmailField = field.type === "email";
        const valid = val.length > 0 && (!isEmailField || emailRegex.test(val));
        field.classList.toggle("is-invalid", !valid);
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        if (statusEl) {
          statusEl.textContent = "Please complete all required corporate enquiry fields with valid details.";
        }
        firstInvalid.focus();
        return;
      }

      const data = {
        brand: form.brand ? form.brand.value : "RUH POD",
        name: form.name.value.trim(),
        company: form.company.value.trim(),
        designation: form.designation.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        quantity: form.quantity.value.trim(),
        budget: form.budget.value.trim() || "Not specified",
        deliveryDate: form.deliveryDate.value || "Flexible / Not specified",
        customisation: form.customisation.value.trim() || "Standard / To be discussed",
        message: form.message.value.trim() || "None"
      };

      const targetEmail =
        data.brand === "Lush at Jenny's"
          ? RUH_POD_CONFIG.lushEmail
          : data.brand === "Combined"
          ? `${RUH_POD_CONFIG.businessEmail},${RUH_POD_CONFIG.lushEmail}`
          : RUH_POD_CONFIG.businessEmail;

      const formattedBody = [
        `${data.brand} — Corporate Enquiry`,
        `Enquiry For: ${data.brand}`,
        `Name: ${data.name}`,
        `Company: ${data.company}`,
        `Designation: ${data.designation}`,
        `Business Email: ${data.email}`,
        `Phone Number: ${data.phone}`,
        `Quantity Required: ${data.quantity}`,
        `Budget: ${data.budget}`,
        `Expected Delivery Date: ${data.deliveryDate}`,
        `Customisation Requirements: ${data.customisation}`,
        `Additional Message: ${data.message}`
      ].join("\n");

      if (RUH_POD_CONFIG.formEndpoint) {
        try {
          const response = await fetch(RUH_POD_CONFIG.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
          if (!response.ok) throw new Error("Submission failed");
        } catch {
          if (statusEl) {
            statusEl.textContent = "Direct submission encountered an issue. Please send via Email or WhatsApp below.";
          }
        }
      }

      if (summaryEl) {
        summaryEl.textContent = `Prepared corporate brief for ${data.company} (${data.quantity}). Send directly to ${targetEmail} or WhatsApp (${RUH_POD_CONFIG.phoneDisplay}) below:`;
      }

      if (previewEl) {
        previewEl.textContent = formattedBody;
      }

      if (confirmEmailBtn) {
        const subject = encodeURIComponent(`${data.brand} Enquiry — ${data.company} (${data.quantity})`);
        const body = encodeURIComponent(formattedBody);
        confirmEmailBtn.textContent = `Email ${targetEmail}`;
        confirmEmailBtn.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      }

      if (confirmWhatsappBtn) {
        const waText = encodeURIComponent(formattedBody);
        confirmWhatsappBtn.href = `https://api.whatsapp.com/send?phone=${RUH_POD_CONFIG.whatsappNumber}&text=${waText}`;
      }

      form.hidden = true;
      if (confirmationPanel) confirmationPanel.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirmationPanel) confirmationPanel.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Footer Year & Init
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollReveal();
    initCatalogueLinks();
    initEnquiryForm();
    initFooterYear();
  });
})();
