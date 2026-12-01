/* ==========================================================================
   RUH POD — Corporate Website Interactions
   ========================================================================== */

(function () {
  "use strict";

  // Official RUH POD Corporate Contact Configuration
  const RUH_POD_CONFIG = {
    businessEmail: "Ruhpodgifts@gmail.com",
    phoneDisplay: "+91 94812 41290",
    whatsappNumber: "919481241290", // Country code + 10-digit number
    cataloguePath: "assets/ruh-pod-corporate-catalogue.pdf",
    formEndpoint: "" // Optional: add Formspree / backend POST URL here
  };

  /* ------------------------------------------------------------------------
     1. Asset Image Graceful Fallback (Logo & Supplied Product Photography)
     ------------------------------------------------------------------------ */
  function initAssetImages() {
    const assetImages = document.querySelectorAll("[data-asset-img]");

    assetImages.forEach((img) => {
      const container = img.parentElement;
      const fallback = container ? container.querySelector("[data-asset-fallback]") : null;

      const showImage = () => {
        img.classList.remove("is-hidden");
        if (fallback) fallback.classList.add("is-hidden");
      };

      const showFallback = () => {
        img.classList.add("is-hidden");
        if (fallback) fallback.classList.remove("is-hidden");
      };

      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) {
          showImage();
        } else {
          showFallback();
        }
      });

      img.addEventListener("error", showFallback);

      if (img.complete) {
        if (img.naturalWidth > 0) {
          showImage();
        } else {
          showFallback();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header State & Mobile Drawer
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

    // Active section indicator in desktop nav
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
     3. Subtle Scroll Reveal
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Pod & Corporate Solution Pre-fill Deep Links
     ------------------------------------------------------------------------ */
  function scrollToEnquiryWithPrefix(prefixText, customPlaceholder) {
    const customInput = document.getElementById("field-customisation");
    const messageInput = document.getElementById("field-message");
    const nameInput = document.getElementById("field-name");
    const contactSection = document.getElementById("contact");

    if (messageInput && prefixText) {
      if (!messageInput.value.includes(prefixText)) {
        messageInput.value = messageInput.value
          ? `${prefixText}\n${messageInput.value}`
          : `${prefixText}\n`;
      }
    }

    if (customInput && customPlaceholder && !customInput.value) {
      customInput.placeholder = customPlaceholder;
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 500);
    }
  }

  function initPodAndSolutionButtons() {
    document.querySelectorAll(".pod-enquiry-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const podName = btn.getAttribute("data-pod-name") || "RUH POD";
        scrollToEnquiryWithPrefix(
          `Pod of interest: ${podName}`,
          `Branding or customisation notes for ${podName}`
        );
      });
    });

    document.querySelectorAll("[data-solution-name]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const solutionName = btn.getAttribute("data-solution-name") || "Corporate Gifting";
        scrollToEnquiryWithPrefix(
          `Corporate solution: ${solutionName}`,
          `Customisation notes for ${solutionName}`
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Seven-Day Guided Audio Interactive Preview
     ------------------------------------------------------------------------ */
  function initExperienceDays() {
    const dayButtons = document.querySelectorAll(".day-chip[data-day]");
    const kickerEl = document.getElementById("day-detail-kicker");
    const textEl = document.getElementById("day-detail-text");

    if (!dayButtons.length || !kickerEl || !textEl) return;

    const dayDetails = {
      "1": "Open the first envelope and scan the guided audio card to take a calm two-minute reset away from daily noise.",
      "2": "Sight — Notice beauty in the ordinary through a mindful visual pause.",
      "3": "Touch — Feel grounded and present using the tactile stone or brass pause anchor.",
      "4": "Taste — Savour slowly and mindfully with curated tea or artisan treats.",
      "5": "Smell — Breathe deeper and be here with calm intentional breathing.",
      "6": "Hear — Listen within and around you accompanied by the guided audio session.",
      "7": "Seven days. Five senses. A more intentional you — closing the ritual as a lasting conversation with yourself."
    };

    dayButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const day = btn.getAttribute("data-day") || "1";
        dayButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-selected", active);
          b.setAttribute("aria-selected", String(active));
        });
        kickerEl.textContent = `Day 0${day} Focus`;
        textEl.textContent = dayDetails[day] || "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Toast Helper & Corporate Catalogue Download Check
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
          try {
            const res = await fetch(RUH_POD_CONFIG.cataloguePath, { method: "HEAD" });
            if (res.ok) {
              const tempLink = document.createElement("a");
              tempLink.href = RUH_POD_CONFIG.cataloguePath;
              tempLink.download = "RUH-POD-Corporate-Catalogue.pdf";
              document.body.appendChild(tempLink);
              tempLink.click();
              tempLink.remove();
            } else {
              showToast(
                "Corporate catalogue PDF not yet uploaded. Add your file to assets/ruh-pod-corporate-catalogue.pdf, or request it via WhatsApp (+91 94812 41290)."
              );
            }
          } catch {
            showToast(
              "Unable to fetch catalogue PDF. Ensure assets/ruh-pod-corporate-catalogue.pdf is present."
            );
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Corporate Enquiry Form Handling
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = document.getElementById("corporate-enquiry-form");
    const statusEl = document.getElementById("form-status");
    const confirmationPanel = document.getElementById("enquiry-confirmation");
    const summaryEl = document.getElementById("confirmation-summary");
    const previewEl = document.getElementById("confirmation-preview");
    const confirmEmailBtn = document.getElementById("confirm-email-btn");
    const confirmWhatsappBtn = document.getElementById("confirm-whatsapp-btn");
    const confirmWhatsappWebBtn = document.getElementById("confirm-whatsapp-web-btn");
    const copyBriefBtn = document.getElementById("copy-brief-btn");
    const resetBtn = document.getElementById("reset-form-btn");

    if (!form) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let latestFormattedBody = "";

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

      latestFormattedBody = [
        `RUH POD — Corporate Enquiry`,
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
        summaryEl.textContent = `Prepared corporate brief for ${data.company} (${data.quantity}). Send directly to ${RUH_POD_CONFIG.businessEmail} or WhatsApp (${RUH_POD_CONFIG.phoneDisplay}) below:`;
      }

      if (previewEl) {
        previewEl.textContent = latestFormattedBody;
      }

      if (confirmEmailBtn) {
        const subject = encodeURIComponent(`Corporate Enquiry — ${data.company} (${data.quantity})`);
        const body = encodeURIComponent(latestFormattedBody);
        confirmEmailBtn.href = `mailto:${RUH_POD_CONFIG.businessEmail}?subject=${subject}&body=${body}`;
      }

      if (confirmWhatsappBtn) {
        const waText = encodeURIComponent(latestFormattedBody);
        confirmWhatsappBtn.href = `https://api.whatsapp.com/send?phone=${RUH_POD_CONFIG.whatsappNumber}&text=${waText}`;
      }

      if (confirmWhatsappWebBtn) {
        const waText = encodeURIComponent(latestFormattedBody);
        confirmWhatsappWebBtn.href = `https://web.whatsapp.com/send?phone=${RUH_POD_CONFIG.whatsappNumber}&text=${waText}`;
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
          showToast("Unable to copy automatically — please select and copy from the preview box.");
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
     8. WhatsApp Desk Widget & Copy Number Fallback
     ------------------------------------------------------------------------ */
  function initWhatsAppWidget() {
    const toggleBtn = document.getElementById("wa-toggle-btn");
    const closeBtn = document.getElementById("wa-close-btn");
    const popover = document.getElementById("wa-popover");
    const messageBox = document.getElementById("wa-quick-message");
    const sendAppLink = document.getElementById("wa-send-app");
    const sendWebLink = document.getElementById("wa-send-web");
    const topicPills = document.querySelectorAll(".wa-topic-pill");
    const copyPhoneButtons = document.querySelectorAll(".copy-phone-btn");

    const syncWhatsAppLinks = () => {
      const msg = (messageBox ? messageBox.value.trim() : "") ||
        "Hello RUH POD Team, I would like to enquire about corporate gifting.";
      const encoded = encodeURIComponent(msg);
      if (sendAppLink) {
        sendAppLink.href = `https://api.whatsapp.com/send?phone=${RUH_POD_CONFIG.whatsappNumber}&text=${encoded}`;
      }
      if (sendWebLink) {
        sendWebLink.href = `https://web.whatsapp.com/send?phone=${RUH_POD_CONFIG.whatsappNumber}&text=${encoded}`;
      }
    };

    const setOpen = (isOpen) => {
      if (!popover || !toggleBtn) return;
      popover.hidden = !isOpen;
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        syncWhatsAppLinks();
        if (messageBox) messageBox.focus();
      }
    };

    if (toggleBtn && popover) {
      toggleBtn.addEventListener("click", () => {
        setOpen(popover.hidden);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOpen(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && popover && !popover.hidden) {
        setOpen(false);
      }
    });

    if (messageBox) {
      messageBox.addEventListener("input", syncWhatsAppLinks);
    }

    topicPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const msg = pill.getAttribute("data-wa-msg");
        if (messageBox && msg) {
          messageBox.value = msg;
          syncWhatsAppLinks();
        }
      });
    });

    copyPhoneButtons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const number = btn.getAttribute("data-copy-phone") || RUH_POD_CONFIG.phoneDisplay;
        try {
          await navigator.clipboard.writeText(number);
          showToast(`Copied WhatsApp number (${RUH_POD_CONFIG.phoneDisplay}) to clipboard.`);
        } catch {
          showToast(`WhatsApp Number: ${RUH_POD_CONFIG.phoneDisplay}`);
        }
      });
    });

    syncWhatsAppLinks();
  }

  /* ------------------------------------------------------------------------
     9. Footer Year & Init
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAssetImages();
    initNavigation();
    initScrollReveal();
    initPodAndSolutionButtons();
    initExperienceDays();
    initCatalogueLinks();
    initEnquiryForm();
    initWhatsAppWidget();
    initFooterYear();
  });
})();
