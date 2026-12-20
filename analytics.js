(function () {
  if (window.__ergAnalyticsInitialized) return;
  window.__ergAnalyticsInitialized = true;

  var GA_ID = "G-6208D8WN0H";

  // 1. Load Google Analytics 4 (gtag.js)
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  gtag("js", new Date());
  gtag("config", GA_ID, {
    page_path: window.location.pathname,
    page_title: document.title
  });

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(script);

  // 2. Deduplicated Conversion Tracking (~800ms window)
  var lastEventTimes = {};
  function trackEvent(eventName, params) {
    var now = Date.now();
    var key = eventName + "|" + (params.link_url || params.source || "");
    if (lastEventTimes[key] && now - lastEventTimes[key] < 800) {
      return;
    }
    lastEventTimes[key] = now;

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
  }

  function getLabel(el) {
    if (!el) return "unknown";
    var text = (el.textContent || el.getAttribute("aria-label") || el.getAttribute("title") || "").trim();
    return text.slice(0, 80) || "whatsapp_button";
  }

  // 3. Track clicks on WhatsApp links, buttons, modals, and phone links
  document.addEventListener("click", function (e) {
    var link = e.target && e.target.closest ? e.target.closest("a, button") : null;
    if (!link) return;

    var href = link.getAttribute("href") || "";
    if (href.indexOf("wa.me") !== -1 || href.indexOf("whatsapp.com") !== -1) {
      trackEvent("whatsapp_click", {
        event_category: "lead",
        link_url: href,
        link_text: getLabel(link),
        page_path: window.location.pathname
      });
    } else if (href.indexOf("tel:") === 0) {
      trackEvent("phone_click", {
        event_category: "lead",
        link_url: href,
        link_text: getLabel(link),
        page_path: window.location.pathname
      });
    }
  }, true);

  // 4. Track booking form submissions that open WhatsApp
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (form && form.id === "desert-booking-form") {
      trackEvent("whatsapp_click", {
        event_category: "lead",
        source: "booking_form",
        link_url: "https://wa.me/212699374176",
        link_text: "Booking Form Submit",
        page_path: window.location.pathname
      });
    }
  }, true);

  // 5. Intercept window.open() calls targeting WhatsApp
  var originalOpen = window.open;
  if (typeof originalOpen === "function") {
    window.open = function (url) {
      if (typeof url === "string" && (url.indexOf("wa.me") !== -1 || url.indexOf("whatsapp.com") !== -1)) {
        trackEvent("whatsapp_click", {
          event_category: "lead",
          source: "window_open",
          link_url: url,
          link_text: "JS WhatsApp Redirect",
          page_path: window.location.pathname
        });
      }
      return originalOpen.apply(window, arguments);
    };
  }
})();
