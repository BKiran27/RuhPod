/* ==========================================================================
   RUH POD — Luxury Corporate Experience Interactions
   ========================================================================== */

(function () {
  "use strict";

  const RUH_POD_CONFIG = {
    businessEmail: "Ruhpodgifts@gmail.com",
    lushEmail: "lushatjennybulk@gmail.com",
    phoneDisplay: "+91 94812 41290",
    whatsappNumber: "919481241290",
    cataloguePath: "assets/ruh-pod-corporate-catalogue.pdf"
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header, Mobile Drawer & Active Navigation Highlight
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");

    const updateHeaderScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 14);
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
     2. Subtle Scroll-Triggered Content Reveals
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealElementAndChildren = (el) => {
      el.classList.add("is-visible");
    };

    const revealVisibleAndAbove = () => {
      const triggerY = window.innerHeight * 1.05;
      elements.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= triggerY) {
          revealElementAndChildren(el);
        }
      });

      if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
          if (target.hasAttribute("data-reveal")) revealElementAndChildren(target);
          target.querySelectorAll("[data-reveal]").forEach(revealElementAndChildren);
          const parentReveal = target.closest("[data-reveal]");
          if (parentReveal) revealElementAndChildren(parentReveal);
        }
      }
    };

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElementAndChildren(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -10px 0px" }
    );

    elements.forEach((el) => revealObserver.observe(el));
    window.addEventListener("scroll", revealVisibleAndAbove, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisibleAndAbove, 60));
    window.addEventListener("load", () => setTimeout(revealVisibleAndAbove, 80));
    revealVisibleAndAbove();
  }

  /* ------------------------------------------------------------------------
     3. Interactive 7-Day Journey Timeline
     ------------------------------------------------------------------------ */
  function initJourneyTimeline() {
    const nodes = document.querySelectorAll(".timeline-node[data-day]");
    const dayEl = document.getElementById("stage-day");
    const ritualEl = document.getElementById("stage-ritual");
    const bodyEl = document.getElementById("stage-body");

    if (!nodes.length || !dayEl || !ritualEl || !bodyEl) return;

    const timelineContent = {
      "1": {
        title: "Day 01 — Unbox & Pause",
        ritual: "Envelope 01 · QR Audio Message by Jenifer",
        body: "Open the welcome card and unseal the first gold-stamped envelope. Scan the QR code to listen to Jenifer’s opening audio reflection, take a mindful pause away from your desk, and set a calm tone for the week ahead."
      },
      "2": {
        title: "Day 02 — Sight",
        ritual: "Envelope 02 · QR Audio Message by Jenifer",
        body: "Discover thoughtful presentation. Unseal Day Two’s envelope, notice the deliberate restraint and textures inside your box, and listen to Jenifer’s guided reflection on noticing beauty in the ordinary."
      },
      "3": {
        title: "Day 03 — Smell",
        ritual: "Envelope 03 · QR Audio Message by Jenifer",
        body: "Experience carefully selected aromas. Open the wellness tea tin, breathe in the natural fragrance of rolled tea leaves before steeping, and scan the QR code for Day Three’s guided audio pause."
      },
      "4": {
        title: "Day 04 — Touch",
        ritual: "Envelope 04 · QR Audio Message by Jenifer",
        body: "Reconnect with physical textures. Hold the smooth natural grounding stone, linen card stock, and engraved brass pendant while listening to Jenifer guide you back to tactile presence."
      },
      "5": {
        title: "Day 05 — Taste",
        ritual: "Envelope 05 · QR Audio Message by Jenifer",
        body: "Enjoy tea and handcrafted treats. Steep a fresh infusion using the gold tea strainer, savour an artisan truffle unhurriedly, and follow Day Five’s reflection."
      },
      "6": {
        title: "Day 06 — Hearing",
        ritual: "Envelope 06 · QR Audio Message by Jenifer",
        body: "Listen within and around you. With Day Six’s envelope and audio recording, step back from constant digital notifications and create quiet space for clearer perspective."
      },
      "7": {
        title: "Day 07 — Integration",
        ritual: "Envelope 07 · QR Audio Message by Jenifer",
        body: "Carry one meaningful thought into action. Close the seven-day ritual with the final sealed card and guided recording — leaving behind a grounding stone, medallion keepsake, and lasting habit of calm."
      }
    };

    nodes.forEach((node) => {
      node.addEventListener("click", () => {
        const day = node.getAttribute("data-day") || "1";
        const entry = timelineContent[day];
        if (!entry) return;

        nodes.forEach((n) => {
          const active = n === node;
          n.classList.toggle("is-active", active);
          n.setAttribute("aria-selected", String(active));
        });

        dayEl.textContent = entry.title;
        ritualEl.textContent = entry.ritual;
        bodyEl.textContent = entry.body;
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Collection & Lush at Jenny's Enquiry Pre-Fill
     ------------------------------------------------------------------------ */
  function scrollToEnquiry(brandValue, messagePrefix) {
    const brandSelect = document.getElementById("field-brand");
    const messageInput = document.getElementById("field-message");
    const nameInput = document.getElementById("field-name");
    const contactSection = document.getElementById("contact");

    if (brandSelect && brandValue) {
      brandSelect.value = brandValue;
    }

    if (messageInput && messagePrefix && !messageInput.value.includes(messagePrefix)) {
      messageInput.value = messageInput.value
        ? `${messagePrefix}\n${messageInput.value}`
        : `${messagePrefix}\n`;
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 500);
    }
  }

  function initEnquiryTriggers() {
    document.querySelectorAll(".pod-enquiry-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const podName = btn.getAttribute("data-pod-name") || "RUH POD";
        scrollToEnquiry("RUH POD", `Edition of interest: ${podName}`);
      });
    });

    document.querySelectorAll(".lush-enquiry-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        scrollToEnquiry(
          "Lush at Jenny's",
          "Enquiry for Lush at Jenny's (Artisan Brownies / Truffles / Celebration Cakes / Corporate Desserts)"
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Toast Helper & Brochure PDF Download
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
     6. Corporate Enquiry Form Validation & Dispatch
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = document.getElementById("corporate-enquiry-form");
    const statusEl = document.getElementById("form-status");
    const confirmationPanel = document.getElementById("enquiry-confirmation");
    const summaryEl = document.getElementById("confirmation-summary");
    const previewEl = document.getElementById("confirmation-preview");
    const confirmEmailBtn = document.getElementById("confirm-email-btn");
    const confirmWhatsappBtn = document.getElementById("confirm-whatsapp-btn");
    const copyBriefBtn = document.getElementById("copy-brief-btn");
    const resetBtn = document.getElementById("reset-form-btn");

    if (!form) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let latestFormattedBody = "";

    form.addEventListener("submit", (event) => {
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
          statusEl.textContent = "Please complete all required fields with a valid business email.";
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

      latestFormattedBody = [
        `${data.brand} — Corporate Enquiry`,
        `Enquiry For: ${data.brand}`,
        `Full Name: ${data.name}`,
        `Company Name: ${data.company}`,
        `Designation: ${data.designation}`,
        `Business Email: ${data.email}`,
        `Phone Number: ${data.phone}`,
        `Quantity Required: ${data.quantity}`,
        `Budget: ${data.budget}`,
        `Expected Delivery Date: ${data.deliveryDate}`,
        `Customisation Requirements: ${data.customisation}`,
        `Additional Message: ${data.message}`
      ].join("\n");

      if (summaryEl) {
        summaryEl.textContent = `Prepared corporate brief for ${data.company} (${data.quantity}). Send directly via Email (${targetEmail}) or WhatsApp (${RUH_POD_CONFIG.phoneDisplay}) below:`;
      }

      if (previewEl) {
        previewEl.textContent = latestFormattedBody;
      }

      if (confirmEmailBtn) {
        const subject = encodeURIComponent(`${data.brand} Enquiry — ${data.company} (${data.quantity})`);
        const body = encodeURIComponent(latestFormattedBody);
        confirmEmailBtn.textContent =
          data.brand === "Combined" ? "Email Both Desks" : `Email ${targetEmail}`;
        confirmEmailBtn.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      }

      if (confirmWhatsappBtn) {
        const waText = encodeURIComponent(latestFormattedBody);
        confirmWhatsappBtn.href = `https://api.whatsapp.com/send?phone=${RUH_POD_CONFIG.whatsappNumber}&text=${waText}`;
      }

      form.hidden = true;
      if (confirmationPanel) confirmationPanel.hidden = false;
    });

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener("click", async () => {
        if (!latestFormattedBody) return;
        try {
          await navigator.clipboard.writeText(latestFormattedBody);
          showToast("Corporate enquiry brief copied to clipboard.");
        } catch {
          showToast("Unable to copy automatically — please select and copy the brief above.");
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirmationPanel) confirmationPanel.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Footer Year & Init
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollReveal();
    initJourneyTimeline();
    initEnquiryTriggers();
    initCatalogueLinks();
    initEnquiryForm();
    initFooterYear();
  });
})();
