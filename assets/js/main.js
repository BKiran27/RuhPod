/* ==========================================================================
   RUH POD — Interactive Experience & Corporate Proposal Builder
   Maintainer Notes:
   - Set `window.RUH_POD_PROPOSAL_ENDPOINT` to a Formspree / backend webhook URL
     if you want direct POST submission before WhatsApp / Email fallback.
   - Add real recorded 7-day audio track URLs inside `DAYS_DATA[i].audioUrl`.
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const WHATSAPP_NUMBER = "919481241290";
  const RUH_EMAIL = "Ruhpodgifts@gmail.com";
  const LUSH_EMAIL = "lushatjennybulk@gmail.com";

  // Genuine Editions Catalogue (no fabricated pricing or metrics)
  const EDITIONS_DATA = {
    pause: {
      badge: "Edition 01",
      name: "Pause Pod",
      ideal: "Ideal for: High-performing & busy teams",
      summary:
        "Pause Pod offers an intentional slowdown across seven structured evenings or midday intervals, helping recipients decompress without screens.",
      highlights: [
        "Houses all seven core box objects including tea tin, strainer, stone, lotus charm, truffles, and sealed audio envelopes",
        "Designed around gentle breath cues and calming sensory pacing",
        "Custom sleeve and leadership card specs shared on request"
      ],
      imgJpg: "assets/images/pod-2-1600w.jpg",
      alt: "Pause Pod keepsake box with brass charm and guided reset audio card"
    },
    clarity: {
      badge: "Edition 02",
      name: "Clarity Pod",
      ideal: "Ideal for: Leadership transitions & executive retreats",
      summary:
        "Created for senior leaders, strategy offsites, and milestone transitions where perspective and quiet focus carry lasting value.",
      highlights: [
        "Anchors executive retreats with a week-long tactile continuation at home or desk",
        "Pairs seamlessly with personalised welcome stationery from leadership",
        "Includes the complete seven-element five-sensory core box"
      ],
      imgJpg: "assets/images/pod-3-1600w.jpg",
      alt: "Clarity Pod keepsake box with natural grounding stone and envelopes"
    },
    gratitude: {
      badge: "Edition 03",
      name: "Gratitude Pod",
      ideal: "Ideal for: Dedicated teams, loyal clients & milestones",
      summary:
        "Turns employee tenure anniversaries, quarterly awards, and client appreciation into an unforgettable seven-day ritual of sincere thanks.",
      highlights: [
        "Elevated presentation suited for key accounts and dedicated employees",
        "Features four handcrafted truffles crafted alongside Lush at Jenny's",
        "Available with custom-branded gold foil crest and multi-address dispatch"
      ],
      imgJpg: "assets/images/pod-1-1600w.jpg",
      alt: "Gratitude Pod open box showing compartments with tea, strainer, truffles, and envelopes"
    },
    aidetox: {
      badge: "Edition 04",
      name: "AI Detox Box",
      ideal: "Ideal for: Technology, AI & digital-first teams",
      summary:
        "A deliberately analog, screen-free sanctuary crafted for builders, engineers, and digital professionals navigating nonstop dashboards.",
      highlights: [
        "Encourages offline tactile presence through tea steeping, stone grounding, and paper seals",
        "Designed for tech teams, hackathon speakers, and knowledge workers",
        "Unifies all seven core box signatures inside one calm keepsake vessel"
      ],
      imgJpg: "assets/images/pod-4-ai-detox-1600w.jpg",
      alt: "AI Detox Box staged on travertine stone beside tea cup and natural stone"
    }
  };

  // Seven Core Box Elements
  const CORE_ITEMS = [
    {
      name: "Rolled Wellness Tea Tin (7 Servings)",
      sense: "Smell & Taste \u2022 Element 01 of 07",
      desc: "A dedicated botanical loose-leaf blend portioned for one mindful cup across each day of the seven-day journey.",
      prefix: "assets/images/pod-1",
      alt: "Overhead view inside the RUH POD core box showing all seven curated objects"
    },
    {
      name: "Gold Tea Strainer",
      sense: "Touch & Ritual \u2022 Element 02 of 07",
      desc: "Weighted champagne-gold infuser crafted to turn daily tea preparation into a tactile, unhurried pause.",
      prefix: "assets/images/pod-1",
      alt: "Gold tea strainer arranged inside the RUH POD keepsake box"
    },
    {
      name: "Natural Grounding Stone",
      sense: "Touch & Presence \u2022 Element 03 of 07",
      desc: "A smooth physical talisman to hold during breathwork or keep at the desk as a screen-free anchor.",
      prefix: "assets/images/pod-3",
      alt: "Smooth natural grounding stone styled beside the RUH POD box and envelopes"
    },
    {
      name: "Seven Gold-Sealed Daily Envelopes with QR Audio",
      sense: "Sight & Hearing \u2022 Element 04 of 07",
      desc: "Numbered Day 01 through Day 07 envelopes containing reflective prompts and QR-linked guided audio.",
      prefix: "assets/images/core-box",
      alt: "Seven numbered daily envelopes sealed beside silk ribbon and lotus charm"
    },
    {
      name: "Editorial Welcome Card",
      sense: "Sight & Orientation \u2022 Element 05 of 07",
      desc: "Sets the rhythm of the week and introduces recipients to the five-sensory philosophy without digital noise.",
      prefix: "assets/images/sensory-journey-card",
      alt: "RUH POD five senses guide card showing Sight, Smell, Touch, Taste, and Hearing"
    },
    {
      name: "Gold Lotus Medallion Charm",
      sense: "Touch & Keepsake \u2022 Element 06 of 07",
      desc: "A lasting metallic emblem reminding the recipient to carry composure forward beyond the seventh day.",
      prefix: "assets/images/pod-2",
      alt: "Champagne gold medallion keepsake resting inside the open presentation box"
    },
    {
      name: "Four Handcrafted Truffles",
      sense: "Taste & Indulgence \u2022 Element 07 of 07",
      desc: "Small-batch artisan truffles created with sister culinary house Lush at Jenny's (FSSAI Lic. No. 21226187003910).",
      prefix: "assets/images/pod-1",
      alt: "Four handcrafted chocolate truffles nestled inside the RUH POD box"
    }
  ];

  // Seven-Day Interactive Experience Data
  // Note: Populate `audioUrl` with real hosted founder studio audio paths (e.g., "assets/audio/day-01.mp3")
  const DAYS_DATA = [
    {
      meta: "Day 01 \u2022 Unbox & Pause",
      sense: "Focus: Intention & Presence",
      title: "Unbox slowly. Leave Day 02 through 07 sealed.",
      desc: "On Day 01, the recipient opens the forest-green box, reads the editorial welcome card, and breaks only the first seal \u2014 setting a serene tone without hurry.",
      prompt: "Hold the lotus medallion for a brief breath and place the box at a desk or bedside as a quiet anchor for the week.",
      prefix: "assets/images/core-box",
      alt: "Day 01 unboxing ritual showing silk ribbon, lotus charm, and sealed envelopes",
      audioUrl: "" // Set real recorded Day 01 audio path here when ready
    },
    {
      meta: "Day 02 \u2022 Sight",
      sense: "Sense: Visual Stillness",
      title: "Notice craft, texture, and uncluttered composition.",
      desc: "Away from dense slides and notification badges, Day 02 invites gentle visual attention toward natural colour, warm ivory paper, and composed symmetry.",
      prompt: "Open Envelope 02 before looking at your first message queue of the morning.",
      prefix: "assets/images/sensory-journey-card",
      alt: "Day 02 five-senses editorial card highlighting Sight",
      audioUrl: "" // Set real recorded Day 02 audio path here when ready
    },
    {
      meta: "Day 03 \u2022 Smell",
      sense: "Sense: Botanical & Cocoa Aroma",
      title: "Breathe before you sip.",
      desc: "Steeping loose wellness tea releases warm aromatic notes that shift the nervous system out of hurried task-switching.",
      prompt: "Inhale the rising aroma of the steeped leaves for three unhurried breaths before taking your first sip.",
      prefix: "assets/images/pod-4-ai-detox",
      alt: "Day 03 tea cup and envelope staged beside the keepsake box",
      audioUrl: "" // Set real recorded Day 03 audio path here when ready
    },
    {
      meta: "Day 04 \u2022 Touch",
      sense: "Sense: Weight & Grounding Texture",
      title: "Reconnect with tangible weight.",
      desc: "In glass-and-screen workdays, holding a cool natural grounding stone and textured stationery restores somatic steadiness.",
      prompt: "Keep the stone in your palm during a quiet five-minute pause between afternoon calls.",
      prefix: "assets/images/pod-3",
      alt: "Day 04 natural grounding stone beside daily envelopes",
      audioUrl: "" // Set real recorded Day 04 audio path here when ready
    },
    {
      meta: "Day 05 \u2022 Taste",
      sense: "Sense: Mindful Indulgence",
      title: "Savour tea and handcrafted confections.",
      desc: "Pair a fresh afternoon infusion with a handcrafted truffle from Lush at Jenny's, tasting every note without multitasking.",
      prompt: "Step away from your keyboard for five uninterrupted minutes to finish your truffle and tea.",
      prefix: "assets/images/pod-1",
      alt: "Day 05 flat-lay highlighting handcrafted truffles, tea tin, and strainer",
      audioUrl: "" // Set real recorded Day 05 audio path here when ready
    },
    {
      meta: "Day 06 \u2022 Hearing",
      sense: "Sense: Guided Audio & Calm",
      title: "Listen deeply without replying.",
      desc: "Scan the Day 06 card or use the direct audio link for a reflective voice message recorded to bring perspective without demands.",
      prompt: "Put headphones on, close open tabs, and listen cleanly through to the final bell.",
      prefix: "assets/images/pod-2",
      alt: "Day 06 QR guided audio card inside the open presentation box",
      audioUrl: "" // Set real recorded Day 06 audio path here when ready
    },
    {
      meta: "Day 07 \u2022 Integration",
      sense: "Focus: Carrying Calm Forward",
      title: "Close the week. Keep the rhythm.",
      desc: "The final envelope brings together every object from the week, leaving the empty keepsake box and lotus charm as enduring desk companions.",
      prompt: "Write a short closing reflection inside Envelope 07 for the month ahead.",
      prefix: "assets/images/hero-pod",
      alt: "Day 07 composed RUH POD presentation box closed in deep forest green",
      audioUrl: "" // Set real recorded Day 07 audio path here when ready
    }
  ];

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  function qs(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function qsa(sel, ctx) {
    return Array.from((ctx || document).querySelectorAll(sel));
  }

  const IMAGE_DIMS = {
    "assets/images/hero-pod": [1600, 1921],
    "assets/images/pod-1": [1600, 1066],
    "assets/images/pod-2": [1600, 1066],
    "assets/images/pod-3": [1600, 2402],
    "assets/images/pod-4-ai-detox": [1600, 1073],
    "assets/images/core-box": [1600, 1382],
    "assets/images/sensory-journey-card": [1600, 1066],
    "assets/images/customisation-example": [1600, 1066],
    "assets/images/lush-at-jennys": [1600, 1073],
    "assets/images/corporate-gifting-story": [1600, 1600]
  };

  function setPictureSources(prefix, imgEl, webpSourceEl, altText) {
    if (webpSourceEl) {
      webpSourceEl.srcset = prefix + "-800w.webp 800w, " + prefix + "-1600w.webp 1600w";
    }
    if (imgEl) {
      const dims = IMAGE_DIMS[prefix];
      if (dims) {
        imgEl.width = dims[0];
        imgEl.height = dims[1];
      }
      imgEl.src = prefix + "-1600w.jpg";
      imgEl.srcset = prefix + "-800w.jpg 800w, " + prefix + "-1600w.jpg 1600w";
      imgEl.alt = altText;
      imgEl.classList.remove("stage-animating");
      void imgEl.offsetWidth;
      imgEl.classList.add("stage-animating");
    }
  }

  function scrollToElement(el) {
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  // --------------------------------------------------------------------------
  // 1. Scroll UI (Progress Bar, Sticky Header, Parallax, Active Link, Back to Top)
  // --------------------------------------------------------------------------
  const siteHeader = qs("#siteHeader");
  const backToTop = qs("#backToTop");
  const navLinks = qsa(".nav-desktop__link");
  const scrollProgressBar = qs("#scrollProgressBar");
  const parallaxEls = qsa("[data-parallax]");
  let scrollRafPending = false;

  function updateScrollEffects() {
    scrollRafPending = false;
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (siteHeader) siteHeader.classList.toggle("is-scrolled", y > 24);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 520);
    if (scrollProgressBar) {
      const pct = Math.min(1, Math.max(0, y / maxScroll));
      scrollProgressBar.style.transform = "scaleX(" + pct.toFixed(4) + ")";
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && window.innerWidth >= 900) {
      parallaxEls.forEach(function (el) {
        const speed = Number(el.getAttribute("data-parallax")) || 0.05;
        const offset = Math.min(28, Math.max(-28, y * speed));
        el.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      });
    } else {
      parallaxEls.forEach(function (el) {
        el.style.transform = "";
      });
    }
  }

  function onScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollEffects();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }

  const revealEls = qsa(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });

    const sections = qsa("main section[id], footer[id]");
    const navObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(function (sec) {
      navObs.observe(sec);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // --------------------------------------------------------------------------
  // 2. Accessible Mobile Drawer
  // --------------------------------------------------------------------------
  const menuToggle = qs("#menuToggle");
  const menuClose = qs("#menuClose");
  const mobileDrawer = qs("#mobileDrawer");

  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = false;
    requestAnimationFrame(function () {
      mobileDrawer.classList.add("is-open");
    });
    document.body.classList.add("drawer-open");
    menuToggle.setAttribute("aria-expanded", "true");
    if (menuClose) menuClose.focus();
  }

  function closeDrawer(restoreFocus) {
    if (!mobileDrawer || !menuToggle || mobileDrawer.hidden) return;
    mobileDrawer.classList.remove("is-open");
    document.body.classList.remove("drawer-open");
    menuToggle.setAttribute("aria-expanded", "false");
    setTimeout(function () {
      if (!mobileDrawer.classList.contains("is-open")) {
        mobileDrawer.hidden = true;
      }
    }, 260);
    if (restoreFocus) menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (menuClose) {
    menuClose.addEventListener("click", function () {
      closeDrawer(true);
    });
  }
  qsa(".mobile-drawer__link, [data-drawer-close]").forEach(function (link) {
    link.addEventListener("click", function () {
      closeDrawer(false);
    });
  });

  // --------------------------------------------------------------------------
  // 3. Edition Detail Dialog
  // --------------------------------------------------------------------------
  const editionModal = qs("#editionModal");
  const modalCloseBtn = qs("#modalCloseBtn");
  const modalEditionNum = qs("#modalEditionNum");
  const modalTitle = qs("#modalTitle");
  const modalImg = qs("#modalImg");
  const modalIdeal = qs("#modalIdeal");
  const modalSummary = qs("#modalSummary");
  const modalHighlights = qs("#modalHighlights");
  const modalProposalBtn = qs("#modalProposalBtn");
  let lastTriggerEl = null;
  let activeModalEditionName = "Pause Pod";

  function openEditionModal(key, trigger) {
    const item = EDITIONS_DATA[key];
    if (!item || !editionModal) return;
    lastTriggerEl = trigger || null;
    activeModalEditionName = item.name;
    modalEditionNum.textContent = item.badge;
    modalTitle.textContent = item.name;
    modalImg.src = item.imgJpg;
    modalImg.alt = item.alt;
    modalIdeal.textContent = item.ideal;
    modalSummary.textContent = item.summary;
    modalHighlights.innerHTML = item.highlights
      .map(function (h) {
        return "<li>" + h + "</li>";
      })
      .join("");

    editionModal.hidden = false;
    requestAnimationFrame(function () {
      editionModal.classList.add("is-open");
    });
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeEditionModal() {
    if (!editionModal || editionModal.hidden) return;
    editionModal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(function () {
      if (!editionModal.classList.contains("is-open")) {
        editionModal.hidden = true;
      }
    }, 240);
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  qsa("[data-explore-edition]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openEditionModal(btn.getAttribute("data-explore-edition"), btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeEditionModal);
  if (editionModal) {
    editionModal.addEventListener("click", function (e) {
      if (e.target === editionModal) closeEditionModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDrawer(true);
      closeEditionModal();
    }
  });

  // --------------------------------------------------------------------------
  // 4. Interactive 5-Sensory Core Box Explorer
  // --------------------------------------------------------------------------
  const coreBtns = qsa(".core-item-btn");
  const coreStageWebp = qs("#coreStageWebp");
  const coreStageImg = qs("#coreStageImg");
  const coreDetailSense = qs("#coreDetailSense");
  const coreDetailTitle = qs("#coreDetailTitle");
  const coreDetailDesc = qs("#coreDetailDesc");

  coreBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = Number(btn.getAttribute("data-core-index"));
      const item = CORE_ITEMS[idx];
      if (!item) return;

      coreBtns.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      coreDetailSense.textContent = item.sense;
      coreDetailTitle.textContent = item.name;
      coreDetailDesc.textContent = item.desc;
      setPictureSources(item.prefix, coreStageImg, coreStageWebp, item.alt);
    });
  });

  // --------------------------------------------------------------------------
  // 5. Interactive 7-Day Timeline & Real Audio Controller
  // --------------------------------------------------------------------------
  const dayTabs = qsa(".timeline-tab");
  const dayPanel = qs("#dayPanel");
  const dayImgWebp = qs("#dayImgWebp");
  const dayImg = qs("#dayImg");
  const dayMetaLabel = qs("#dayMetaLabel");
  const dayMetaSense = qs("#dayMetaSense");
  const dayTitle = qs("#dayTitle");
  const dayDescription = qs("#dayDescription");
  const dayPrompt = qs("#dayPrompt");
  const dayAudioBtn = qs("#dayAudioBtn");
  const dayAudioBtnLabel = qs("#dayAudioBtnLabel");
  const dayAudioStatus = qs("#dayAudioStatus");
  const dayAudioProgress = qs("#dayAudioProgress");
  const dayAudioElement = qs("#dayAudioElement");
  let activeDayIndex = 0;

  function resetAudioUI(dayObj) {
    if (dayAudioElement) {
      dayAudioElement.pause();
      dayAudioElement.removeAttribute("src");
    }
    if (dayAudioProgress) dayAudioProgress.style.width = "0%";
    if (dayAudioBtnLabel) dayAudioBtnLabel.textContent = "Play Guided Audio";
    if (dayAudioBtn) {
      dayAudioBtn.disabled = false;
      dayAudioBtn.removeAttribute("aria-pressed");
    }

    if (dayAudioStatus) {
      if (dayObj.audioUrl) {
        dayAudioStatus.textContent = "Studio preview ready for " + dayObj.meta + ". Press play to listen.";
      } else {
        dayAudioStatus.textContent =
          "Audio guidance for " +
          dayObj.meta.split(" \u2022 ")[0] +
          " is delivered via the printed QR card inside each sealed envelope. Recorded web audio files have not been uploaded yet; request a sample preview track via email.";
      }
    }
  }

  function selectDay(index, moveFocus) {
    const dayObj = DAYS_DATA[index];
    if (!dayObj) return;
    activeDayIndex = index;

    dayTabs.forEach(function (tab, i) {
      const selected = i === index;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });

    if (dayPanel && dayTabs[index]) {
      dayPanel.setAttribute("aria-labelledby", dayTabs[index].id);
    }

    dayMetaLabel.textContent = dayObj.meta;
    dayMetaSense.textContent = dayObj.sense;
    dayTitle.textContent = dayObj.title;
    dayDescription.textContent = dayObj.desc;
    dayPrompt.innerHTML = "<strong>Physical Ritual:</strong> " + dayObj.prompt;
    setPictureSources(dayObj.prefix, dayImg, dayImgWebp, dayObj.alt);
    resetAudioUI(dayObj);

    if (moveFocus && dayTabs[index]) dayTabs[index].focus();
  }

  dayTabs.forEach(function (tab, idx) {
    tab.addEventListener("click", function () {
      selectDay(idx, false);
    });
    tab.addEventListener("keydown", function (e) {
      let nextIdx = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIdx = (idx + 1) % dayTabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        nextIdx = (idx - 1 + dayTabs.length) % dayTabs.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = dayTabs.length - 1;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        selectDay(nextIdx, true);
      }
    });
  });

  if (dayAudioBtn && dayAudioElement) {
    dayAudioBtn.addEventListener("click", function () {
      const dayObj = DAYS_DATA[activeDayIndex];
      if (!dayObj || !dayObj.audioUrl) {
        dayAudioStatus.textContent =
          "Studio recording not yet uploaded for web streaming (" +
          dayObj.meta +
          "). Physical RUH POD boxes unlock each message through the envelope QR card \u2014 click 'Request Sample Track' for a private listening file.";
        return;
      }

      if (!dayAudioElement.src || dayAudioElement.src.indexOf(dayObj.audioUrl) === -1) {
        dayAudioElement.src = dayObj.audioUrl;
      }

      if (dayAudioElement.paused) {
        dayAudioElement.play().then(
          function () {
            dayAudioBtnLabel.textContent = "Pause Guided Audio";
            dayAudioBtn.setAttribute("aria-pressed", "true");
            dayAudioStatus.textContent = "Playing guided reflection for " + dayObj.meta + ".";
          },
          function () {
            dayAudioStatus.textContent = "Unable to play this audio file in your browser. Please use 'Request Sample Track'.";
          }
        );
      } else {
        dayAudioElement.pause();
        dayAudioBtnLabel.textContent = "Resume Guided Audio";
        dayAudioBtn.setAttribute("aria-pressed", "false");
        dayAudioStatus.textContent = "Paused.";
      }
    });

    dayAudioElement.addEventListener("timeupdate", function () {
      if (dayAudioElement.duration > 0 && dayAudioProgress) {
        const pct = Math.min(100, (dayAudioElement.currentTime / dayAudioElement.duration) * 100);
        dayAudioProgress.style.width = pct.toFixed(1) + "%";
      }
    });

    dayAudioElement.addEventListener("ended", function () {
      dayAudioBtnLabel.textContent = "Replay Guided Audio";
      dayAudioBtn.setAttribute("aria-pressed", "false");
      if (dayAudioProgress) dayAudioProgress.style.width = "100%";
      dayAudioStatus.textContent = "Reflection completed.";
    });
  }

  // --------------------------------------------------------------------------
  // 6. 7-Step Corporate Proposal Builder + Bidirectional Section Sync
  // --------------------------------------------------------------------------
  const proposalSection = qs("#proposal-builder");
  const proposalForm = qs("#proposalForm");
  const stepPanels = qsa(".step-panel", proposalForm);
  const stepPips = qsa(".stepper-pip");
  const stepJumpBtns = qsa(".step-jump-btn");
  const stepperCounter = qs("#stepperCounter");
  const stepErrorBanner = qs("#stepErrorBanner");
  const prevStepBtn = qs("#prevStepBtn");
  const nextStepBtn = qs("#nextStepBtn");
  const submitProposalBtn = qs("#submitProposalBtn");
  const reviewSummary = qs("#reviewSummary");
  const dispatchBox = qs("#dispatchBox");
  const dispatchNote = qs("#dispatchNote");
  const sendWhatsAppBtn = qs("#sendWhatsAppBtn");
  const sendEmailBtn = qs("#sendEmailBtn");
  const copyBriefBtn = qs("#copyBriefBtn");

  const STEP_TITLES = [
    "Gifting Requirement",
    "Preferred Edition",
    "Quantity & Budget",
    "Customisation",
    "Organisation Details",
    "Delivery Timeline",
    "Review & Send"
  ];

  let currentStep = 0;

  // Set sensible default minimum delivery date to today cleanly
  const deliveryDateInput = qs("#deliveryDate");
  if (deliveryDateInput) {
    deliveryDateInput.min = new Date().toISOString().split("T")[0];
  }

  function syncChoiceCards() {
    qsa(".choice-card input", proposalForm).forEach(function (input) {
      const card = input.closest(".choice-card");
      if (card) card.classList.toggle("is-selected", input.checked);
    });
  }

  function syncCustomisationChipsToForm() {
    const selectedValues = new Set(
      qsa('input[name="customisation"]:checked', proposalForm).map(function (cb) {
        return cb.value;
      })
    );
    qsa(".custom-chip").forEach(function (chip) {
      const val = chip.getAttribute("data-custom-option");
      const active = selectedValues.has(val);
      chip.classList.toggle("is-selected", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  if (proposalForm) {
    proposalForm.addEventListener("change", function (e) {
      syncChoiceCards();
      if (e.target && e.target.name === "customisation") {
        syncCustomisationChipsToForm();
      }
      clearFieldError(e.target);
    });
  }

  qsa(".custom-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      const val = chip.getAttribute("data-custom-option");
      const checkbox = qsa('input[name="customisation"]', proposalForm).find(function (cb) {
        return cb.value === val;
      });
      if (checkbox) {
        checkbox.checked = !checkbox.checked;
        syncChoiceCards();
        syncCustomisationChipsToForm();
      }
    });
  });

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    inputEl.setAttribute("aria-invalid", "true");
    const errEl = qs("#" + inputEl.getAttribute("aria-describedby"));
    if (errEl) errEl.textContent = message;
  }

  function clearFieldError(inputEl) {
    if (!inputEl) return;
    inputEl.removeAttribute("aria-invalid");
    const descId = inputEl.getAttribute("aria-describedby");
    if (descId) {
      const errEl = qs("#" + descId);
      if (errEl) errEl.textContent = "";
    }
    if (stepErrorBanner) {
      stepErrorBanner.classList.remove("is-visible");
      stepErrorBanner.textContent = "";
    }
  }

  function validateStep(stepIdx) {
    let valid = true;
    const errors = [];

    if (stepIdx === 2) {
      const qty = qs("#quantityInput");
      const budget = qs("#budgetSelect");
      if (!qty.value || Number(qty.value) < 1) {
        setFieldError(qty, "Enter an estimated quantity of 1 or more.");
        errors.push("Estimated quantity is required.");
        valid = false;
      } else {
        clearFieldError(qty);
      }
      if (!budget.value) {
        setFieldError(budget, "Select a budget range or 'Not sure yet'.");
        errors.push("Budget guidance selection is required.");
        valid = false;
      } else {
        clearFieldError(budget);
      }
    }

    if (stepIdx === 4) {
      const fullName = qs("#fullName");
      const company = qs("#companyName");
      const designation = qs("#designation");
      const email = qs("#businessEmail");
      const phone = qs("#phoneNumber");

      const checks = [
        [fullName, fullName.value.trim().length >= 2, "Enter your full name."],
        [company, company.value.trim().length >= 2, "Enter your company or organisation name."],
        [designation, designation.value.trim().length >= 2, "Enter your role or designation."],
        [email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()), "Enter a valid business email address."],
        [phone, phone.value.replace(/\D/g, "").length >= 7, "Enter a valid contact or WhatsApp number."]
      ];

      checks.forEach(function (pair) {
        if (!pair[1]) {
          setFieldError(pair[0], pair[2]);
          errors.push(pair[2]);
          valid = false;
        } else {
          clearFieldError(pair[0]);
        }
      });
    }

    if (stepIdx === 5) {
      const dateEl = qs("#deliveryDate");
      if (!dateEl.value) {
        setFieldError(dateEl, "Select an approximate expected delivery date.");
        errors.push("Expected delivery date is required.");
        valid = false;
      } else {
        clearFieldError(dateEl);
      }
    }

    if (!valid && stepErrorBanner) {
      stepErrorBanner.textContent = errors[0];
      stepErrorBanner.classList.add("is-visible");
    } else if (stepErrorBanner) {
      stepErrorBanner.classList.remove("is-visible");
      stepErrorBanner.textContent = "";
    }

    return valid;
  }

  function collectBriefData() {
    const enquiryType = (qs('input[name="enquiryType"]:checked', proposalForm) || {}).value || "RUH POD Corporate Boxes";
    const occasion = qs("#giftingOccasion").value;
    const edition = (qs('input[name="edition"]:checked', proposalForm) || {}).value || "Pause Pod";
    const quantity = qs("#quantityInput").value.trim() || "Not specified";
    const budget = qs("#budgetSelect").value || "Not sure yet";
    const customisations = qsa('input[name="customisation"]:checked', proposalForm).map(function (cb) {
      return cb.value;
    });
    const customNotes = qs("#customNotes").value.trim();
    const fullName = qs("#fullName").value.trim();
    const companyName = qs("#companyName").value.trim();
    const designation = qs("#designation").value.trim();
    const businessEmail = qs("#businessEmail").value.trim();
    const phoneNumber = qs("#phoneNumber").value.trim();
    const deliveryDate = qs("#deliveryDate").value;
    const deliveryLocation = qs("#deliveryLocation").value.trim() || "Not specified";
    const additionalMessage = qs("#additionalMessage").value.trim() || "None";

    return {
      enquiryType: enquiryType,
      occasion: occasion,
      edition: edition,
      quantity: quantity,
      budget: budget,
      customisations: customisations.length ? customisations.join(", ") : "Standard RUH POD presentation",
      customNotes: customNotes || "None",
      fullName: fullName,
      companyName: companyName,
      designation: designation,
      businessEmail: businessEmail,
      phoneNumber: phoneNumber,
      deliveryDate: deliveryDate,
      deliveryLocation: deliveryLocation,
      additionalMessage: additionalMessage
    };
  }

  function formatPlainTextBrief(d) {
    return [
      "RUH POD CORPORATE PROPOSAL ENQUIRY",
      "-----------------------------------",
      "Requirement: " + d.enquiryType,
      "Occasion: " + d.occasion,
      "Edition: " + d.edition,
      "Quantity: " + d.quantity,
      "Budget Range: " + d.budget,
      "Customisations: " + d.customisations,
      "Branding / Finish Notes: " + d.customNotes,
      "Name: " + d.fullName + " (" + d.designation + ")",
      "Company: " + d.companyName,
      "Email: " + d.businessEmail,
      "Phone / WhatsApp: " + d.phoneNumber,
      "Expected Delivery Date: " + d.deliveryDate,
      "Delivery Locations: " + d.deliveryLocation,
      "Message: " + d.additionalMessage
    ].join("\n");
  }

  function renderReviewSummary() {
    const d = collectBriefData();
    const rows = [
      ["Requirement", d.enquiryType + " (" + d.occasion + ")"],
      ["Edition", d.edition],
      ["Quantity", d.quantity + " units (approx.)"],
      ["Budget", d.budget],
      ["Customisations", d.customisations],
      ["Finish Notes", d.customNotes],
      ["Contact", d.fullName + " \u2014 " + d.designation + ", " + d.companyName],
      ["Email & Phone", d.businessEmail + " | " + d.phoneNumber],
      ["Target Delivery", d.deliveryDate + " (" + d.deliveryLocation + ")"]
    ];

    reviewSummary.innerHTML = rows
      .map(function (r) {
        return (
          '<div class="review-row"><span class="review-row__key">' +
          r[0] +
          '</span><span class="review-row__val">' +
          escapeHtml(r[1]) +
          "</span></div>"
        );
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function goToStep(stepIdx) {
    currentStep = Math.max(0, Math.min(stepPanels.length - 1, stepIdx));

    stepPanels.forEach(function (panel, i) {
      panel.classList.toggle("is-active", i === currentStep);
    });

    stepPips.forEach(function (pip, i) {
      pip.classList.toggle("is-done", i < currentStep);
      pip.classList.toggle("is-current", i === currentStep);
    });

    stepJumpBtns.forEach(function (btn, i) {
      btn.classList.toggle("is-current", i === currentStep);
    });

    if (stepperCounter) {
      stepperCounter.textContent = "Step " + (currentStep + 1) + " of 7 \u2014 " + STEP_TITLES[currentStep];
    }

    if (prevStepBtn) prevStepBtn.hidden = currentStep === 0;
    if (nextStepBtn) nextStepBtn.hidden = currentStep === stepPanels.length - 1;
    if (submitProposalBtn) submitProposalBtn.hidden = currentStep !== stepPanels.length - 1;

    if (currentStep === 6) {
      renderReviewSummary();
    }
  }

  if (nextStepBtn) {
    nextStepBtn.addEventListener("click", function () {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
      }
    });
  }

  if (prevStepBtn) {
    prevStepBtn.addEventListener("click", function () {
      if (stepErrorBanner) stepErrorBanner.classList.remove("is-visible");
      goToStep(currentStep - 1);
    });
  }

  stepJumpBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = Number(btn.getAttribute("data-jump-step"));
      if (target <= currentStep) {
        goToStep(target);
        return;
      }
      for (let s = currentStep; s < target; s++) {
        if (!validateStep(s)) {
          goToStep(s);
          return;
        }
      }
      goToStep(target);
    });
  });

  function showDispatchPanel(d, remoteStatus) {
    const plainBrief = formatPlainTextBrief(d);
    const targetEmail = d.enquiryType.indexOf("Lush at Jenny's Bulk") !== -1 ? LUSH_EMAIL : RUH_EMAIL;
    const subject = encodeURIComponent("Corporate Proposal Brief \u2014 " + d.companyName + " (" + d.edition + ")");
    const body = encodeURIComponent(plainBrief);
    const waText = encodeURIComponent(plainBrief);

    sendWhatsAppBtn.href = "https://api.whatsapp.com/send?phone=" + WHATSAPP_NUMBER + "&text=" + waText;
    sendEmailBtn.href = "mailto:" + targetEmail + "?subject=" + subject + "&body=" + body;

    if (remoteStatus === "submitted") {
      dispatchNote.textContent =
        "Your proposal request was submitted to the configured endpoint and is also ready below for instant WhatsApp or Email follow-up.";
    } else if (remoteStatus === "failed") {
      dispatchNote.textContent =
        "Direct webhook delivery could not be completed. Use WhatsApp or Email below so RUH POD receives your full brief immediately.";
    } else {
      dispatchNote.textContent =
        "Your structured proposal brief is ready below. Send it directly via WhatsApp (+91 94812 41290) or Email (" +
        targetEmail +
        ") so D. Jenifer Grace's team receives it immediately.";
    }

    dispatchBox.classList.add("is-visible");
  }

  if (proposalForm) {
    proposalForm.addEventListener("submit", function (e) {
      e.preventDefault();
      for (let s = 0; s < stepPanels.length - 1; s++) {
        if (!validateStep(s)) {
          goToStep(s);
          return;
        }
      }
      const data = collectBriefData();

      if (window.RUH_POD_PROPOSAL_ENDPOINT) {
        submitProposalBtn.disabled = true;
        fetch(window.RUH_POD_PROPOSAL_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        })
          .then(function (res) {
            showDispatchPanel(data, res.ok ? "submitted" : "failed");
          })
          .catch(function () {
            showDispatchPanel(data, "failed");
          })
          .finally(function () {
            submitProposalBtn.disabled = false;
          });
      } else {
        showDispatchPanel(data, "static");
      }
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", function () {
      const text = formatPlainTextBrief(collectBriefData());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBriefBtn.textContent = "Brief Copied";
          setTimeout(function () {
            copyBriefBtn.textContent = "Copy Brief Summary";
          }, 2200);
        });
      }
    });
  }

  // Pre-fill helpers from Collection cards, Solution cards, Lush section & Modal
  function preselectEditionAndScroll(editionName) {
    const radio = qsa('input[name="edition"]', proposalForm).find(function (r) {
      return r.value === editionName;
    });
    if (radio) {
      radio.checked = true;
      syncChoiceCards();
    }
    const qEd = qs("#qEdition");
    if (qEd) qEd.value = editionName;
    goToStep(2); // Jump cleanly to Step 3 (Quantity) after pre-filling Edition
    scrollToElement(proposalSection);
  }

  qsa("[data-request-edition]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      preselectEditionAndScroll(btn.getAttribute("data-request-edition"));
    });
  });

  if (modalProposalBtn) {
    modalProposalBtn.addEventListener("click", function () {
      closeEditionModal();
      preselectEditionAndScroll(activeModalEditionName);
    });
  }

  qsa("[data-select-purpose]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const purpose = btn.getAttribute("data-select-purpose");
      const occSelect = qs("#giftingOccasion");
      if (occSelect) occSelect.value = purpose;

      const qType = qs("#qEnquiryType");
      if (purpose.indexOf("Lush at Jenny's") !== -1) {
        const lushRadio = qsa('input[name="enquiryType"]', proposalForm).find(function (r) {
          return r.value.indexOf("Lush at Jenny's Bulk") !== -1;
        });
        const lushEdition = qsa('input[name="edition"]', proposalForm).find(function (r) {
          return r.value.indexOf("Lush") !== -1;
        });
        if (lushRadio) lushRadio.checked = true;
        if (lushEdition) lushEdition.checked = true;
        if (qType) qType.value = "Lush at Jenny's";
      } else {
        const ruhRadio = qsa('input[name="enquiryType"]', proposalForm).find(function (r) {
          return r.value === "RUH POD Corporate Boxes";
        });
        if (ruhRadio) ruhRadio.checked = true;
        if (qType) qType.value = "RUH POD";
      }
      syncChoiceCards();
      goToStep(0);
      scrollToElement(proposalSection);
    });
  });

  // --------------------------------------------------------------------------
  // 7. Enquiry Mode Switcher (Guided 7-Step vs Quick 1-Screen) & FAQ Accordion
  // --------------------------------------------------------------------------
  const modeTabs = qsa("[data-enquiry-mode]");
  const panelBuilder = qs("#panelBuilder");
  const panelQuick = qs("#panelQuick");
  const quickForm = qs("#quickEnquiryForm");
  const quickDispatchBox = qs("#quickDispatchBox");
  const qWhatsAppBtn = qs("#qWhatsAppBtn");
  const qEmailBtn = qs("#qEmailBtn");
  const qDateEl = qs("#qDate");

  if (qDateEl) {
    qDateEl.min = new Date().toISOString().split("T")[0];
  }

  modeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const mode = tab.getAttribute("data-enquiry-mode");
      modeTabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (panelBuilder && panelQuick) {
        const showBuilder = mode === "builder";
        panelBuilder.hidden = !showBuilder;
        panelBuilder.classList.toggle("is-active", showBuilder);
        panelQuick.hidden = showBuilder;
        panelQuick.classList.toggle("is-active", !showBuilder);
      }
    });
  });

  if (quickForm) {
    quickForm.addEventListener("input", function (e) {
      clearFieldError(e.target);
    });

    quickForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const qFullName = qs("#qFullName");
      const qCompany = qs("#qCompany");
      const qDesignation = qs("#qDesignation");
      const qEmail = qs("#qEmail");
      const qPhone = qs("#qPhone");
      const qQuantity = qs("#qQuantity");
      const qBudget = qs("#qBudget");
      const qDate = qs("#qDate");

      const checks = [
        [qFullName, qFullName.value.trim().length >= 2, "Enter your full name."],
        [qCompany, qCompany.value.trim().length >= 2, "Enter your company name."],
        [qDesignation, qDesignation.value.trim().length >= 2, "Enter your designation."],
        [qEmail, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(qEmail.value.trim()), "Enter a valid business email."],
        [qPhone, qPhone.value.replace(/\D/g, "").length >= 7, "Enter a valid contact or WhatsApp number."],
        [qQuantity, qQuantity.value && Number(qQuantity.value) >= 1, "Enter quantity of 1 or more."],
        [qBudget, Boolean(qBudget.value), "Select a budget range or 'Not sure yet'."],
        [qDate, Boolean(qDate.value), "Select an expected delivery date."]
      ];

      let valid = true;
      checks.forEach(function (pair) {
        if (!pair[1]) {
          setFieldError(pair[0], pair[2]);
          valid = false;
        } else {
          clearFieldError(pair[0]);
        }
      });
      if (!valid) return;

      const qTypeVal = qs("#qEnquiryType").value;
      const targetEmail = qTypeVal === "Lush at Jenny's" ? LUSH_EMAIL : RUH_EMAIL;
      const brief = [
        "RUH POD / LUSH CORPORATE ENQUIRY",
        "--------------------------------",
        "Enquiry Type: " + qTypeVal,
        "Edition: " + qs("#qEdition").value,
        "Quantity: " + qQuantity.value.trim(),
        "Budget Range: " + qBudget.value,
        "Expected Delivery Date: " + qDate.value,
        "Name: " + qFullName.value.trim() + " (" + qDesignation.value.trim() + ")",
        "Company: " + qCompany.value.trim(),
        "Email: " + qEmail.value.trim(),
        "Phone: " + qPhone.value.trim(),
        "Customisation: " + (qs("#qCustom").value.trim() || "Standard"),
        "Message: " + (qs("#qMsg").value.trim() || "None")
      ].join("\n");

      qWhatsAppBtn.href = "https://api.whatsapp.com/send?phone=" + WHATSAPP_NUMBER + "&text=" + encodeURIComponent(brief);
      qEmailBtn.href =
        "mailto:" +
        targetEmail +
        "?subject=" +
        encodeURIComponent("Corporate Enquiry \u2014 " + qCompany.value.trim()) +
        "&body=" +
        encodeURIComponent(brief);

      if (quickDispatchBox) quickDispatchBox.classList.add("is-visible");
    });
  }

  // Corporate FAQ Accordion
  qsa(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = qs("#" + panelId);
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) panel.classList.toggle("is-open", !expanded);
    });
  });
})();
