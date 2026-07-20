// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.candysmithcounseling.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.candysmithcounseling.com/","title_tag":"Virtual Therapy Kansas City & Couples Counseling | Candy Smith Counseling","meta_description":"Virtual couples counseling and individual therapy in Kansas City using Relational Life Therapy and somatic experiencing to improve communication and emotional regulation."},{"page_url":"https://www.candysmithcounseling.com/book-online","title_tag":"Couples Counseling Kansas City & Individual Therapy | Candy Smith Counseling","meta_description":"Book virtual therapy in Kansas City: individual sessions, couples counseling, mini couples boot camp, intensives, and somatic experiencing coaching for emotional regulation."},{"page_url":"https://www.candysmithcounseling.com/virtual-couples-counseling-services","title_tag":"Couples Counseling Kansas City & Couples Intensive | Candy Smith Counseling","meta_description":"Virtual couples counseling, mini couples boot camp, and 2‑day couples intensive in Kansas City using Relational Life Therapy to transform conflict and build connection."},{"page_url":"https://www.candysmithcounseling.com/virtual-somatic-experiencing","title_tag":"Somatic Experiencing Kansas City & Individual Therapy | Candy Smith Counseling","meta_description":"Virtual somatic experiencing therapy and training in Kansas City to release trauma, regulate your nervous system, and build practical emotional regulation techniques."},{"page_url":"https://www.candysmithcounseling.com/rlt-workshop","title_tag":"Relationship Skills Workshop & Couples Boot Camp | Candy Smith Counseling","meta_description":"Self‑paced relationship skills workshop based on Relational Life Therapy. Learn communication strategies and emotional regulation techniques to fight less and connect more."},{"page_url":"https://www.candysmithcounseling.com/resources-1","title_tag":"Relationship Skills & Emotional Regulation Resources | Candy Smith Counseling","meta_description":"Curated relationship and emotional regulation resources to support couples counseling, communication strategies, and trauma‑informed relational growth."},{"page_url":"https://www.candysmithcounseling.com/resources","title_tag":"Communication Strategies Kansas City Relationship Resources | Candy Smith Counseling","meta_description":"Handpicked relationship resources on communication strategies, emotional regulation techniques, and Relational Life Therapy tools for couples and individuals."},{"page_url":"https://www.candysmithcounseling.com/relational-life-therapy-counseling","title_tag":"Relational Life Therapy & Couples Counseling Kansas City | Candy Smith Counseling","meta_description":"Learn how Relational Life Therapy transforms couples counseling in Kansas City with concrete communication strategies and emotional regulation techniques."},{"page_url":"https://www.candysmithcounseling.com/blog","title_tag":"Couples Counseling Kansas City Blog & RLT Insights | Candy Smith Counseling","meta_description":"Read the Candy Smith Counseling blog for Relational Life Therapy insights, communication strategies, and emotional regulation techniques for couples in Kansas City."}],"keywords":["couples counseling kansas city","virtual therapy kansas city","relational life therapy","somatic experiencing kansas city","couples intensive kansas city","relationship skills workshop","communication strategies kansas city","individual therapy kansas city","couples boot camp","emotional regulation techniques"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.candysmithcounseling.com/#professionalservice",
  "name": "Candy Smith Counseling",
  "url": "https://www.candysmithcounseling.com/",
  "description": "Candy Smith Counseling provides virtual individual psychotherapy, couples counseling, Relational Life Therapy bootcamps and intensives, and Somatic Experiencing sessions and consultations for students and providers. Services are offered remotely via phone and Zoom for clients in Kansas City, Kansas, USA and beyond.",
  "image": [
    "https://static.wixstatic.com/media/6515c6_8451c9b6c5604951b9287fa436461469~mv2.jpeg/v1/fill/w_77,h_70,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO-1.jpeg",
    "https://www.candysmithcounseling.com/quality_auto/LOGO-1.jpeg",
    "https://static.wixstatic.com/media/843cf4_85147ae9d63b430bba8dbd2b35124b36~mv2.jpg/v1/fill/w_70,h_86,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/843cf4_85147ae9d63b430bba8dbd2b35124b36~mv2.jpg"
  ],
  "telephone": "+1-913-232-1960",
  "email": "mailto:candysmithlcpc@gmail.com",
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Kansas City, Kansas, USA"
  },
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Candy Smith",
    "description": "Licensed Clinical Professional Counselor, Somatic Experiencing Practitioner, and Registered Play Therapist / Supervisor specializing in couples counseling through the Terry Real Relational Life Therapy model, somatic psychotherapy, and Somatic Experiencing consultation and training.",
    "jobTitle": "Licensed Clinical Professional Counselor",
    "image": "https://static.wixstatic.com/media/843cf4_85147ae9d63b430bba8dbd2b35124b36~mv2.jpg/v1/fill/w_70,h_86,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/843cf4_85147ae9d63b430bba8dbd2b35124b36~mv2.jpg",
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "California State University, Fullerton"
    }
  },
  "provider": {
    "@type": "Person",
    "name": "Candy Smith"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Counseling and Somatic Experiencing Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Virtual Couples Counseling",
        "description": "90-minute virtual couples counseling sessions using the Relational Life Therapy model to help partners build deeper connection, improve communication, and break recurring conflict patterns.",
        "price": "300",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "Service",
          "name": "Virtual Couples Counseling",
          "serviceType": "Couples counseling (virtual)",
          "areaServed": {
            "@type": "AdministrativeArea",
            "name": "Kansas City, Kansas, USA"
          },
          "provider": {
            "@type": "Person",
            "name": "Candy Smith"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Individual Psychotherapy",
        "description": "50-minute virtual individual somatic psychotherapy sessions to help clients manage anxiety, regulate their nervous system, and heal from trauma.",
        "price": "200",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "Service",
          "name": "Individual Psychotherapy",
          "serviceType": "Individual psychotherapy (virtual)",
          "provider": {
            "@type": "Person",
            "name": "Candy Smith"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Somatic Experiencing for Professionals",
        "description": "60-minute Somatic Experiencing consultations and training sessions for students and providers at any level, focused on deepening SE skills and integrating relational healing.",
        "price": "175",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "Service",
          "name": "Somatic Experiencing for Professionals",
          "serviceType": "Somatic Experiencing consultation and training",
          "provider": {
            "@type": "Person",
            "name": "Candy Smith"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Mini Bootcamp",
        "description": "Four 2-hour virtual relationship skills sessions (mini bootcamp) teaching Relational Life Therapy concepts and practical tools for building healthier relationships.",
        "price": "1350",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "Service",
          "name": "Virtual Couples Mini Bootcamp",
          "serviceType": "Relationship skills workshop (virtual)",
          "provider": {
            "@type": "Person",
            "name": "Candy Smith"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Couples Intensive",
        "description": "Two-day back-to-back Relational Life Therapy intensive for couples, designed as a deep dive to unpack major challenges and decide whether to repair or end the relationship.",
        "price": "3000",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "Service",
          "name": "Couples Intensive",
          "serviceType": "Couples therapy intensive (virtual)",
          "provider": {
            "@type": "Person",
            "name": "Candy Smith"
          }
        }
      },
      {
        "@type": "Offer",
        "name": "Somatic Experiencing Coaching",
        "description": "60-minute Somatic Experiencing coaching focused on nervous system regulation skills.",
        "price": "200",
        "priceCurrency": "USD",
        "itemOffered": {
          "@type": "Service",
          "name": "Somatic Experiencing Coaching",
          "serviceType": "Somatic Experiencing coaching",
          "provider": {
            "@type": "Person",
            "name": "Candy Smith"
          }
        }
      }
    ]
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "16:00"
    }
  ],
  "paymentAccepted": "Credit Card",
  "hasFAQPage": {
    "@type": "FAQPage",
    "name": "Frequently Asked Questions - Candy Smith Counseling",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Relational Life Therapy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Relational Life Therapy is a form of couples counseling that helps partners understand the dance they do relationally. Once you begin to understand the dance, you can look at the pattern and work to change the steps that are not working for the couple. To change the dance, you need insight and understanding to gain awareness of where those patterns come from. When you start to understand where they are coming from, you learn new skills that help resolve conflicts, develop personal accountability, improve communication, and foster intimacy."
        }
      },
      {
        "@type": "Question",
        "name": "What is Somatic Experiencing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Somatic Experiencing is a neurobiological approach to treating trauma. Somatic means \"of the body.\" SE is a method of releasing stress and trauma that gets stuck in the body. When we become stressed by an overwhelming life event, our brains tell our bodies to run, fight, or freeze. Because we often stifle this energy, it can become trapped and create problematic symptoms. Somatic Experiencing helps release this stored energy so the nervous system can rebalance."
        }
      },
      {
        "@type": "Question",
        "name": "What is the goal of Somatic Experiencing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The goal of Somatic Experiencing is to regulate the nervous system through the use of sensations, imagery, behaviors, emotion, and meaning. The method is designed to restore resilience and reconnect the body's inner wisdom, which naturally moves toward balance."
        }
      },
      {
        "@type": "Question",
        "name": "Will I get better?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most people report feeling hope after their first session and continue to shift toward healing and growth over time. Therapy is a very individual process, and in partnership with Candy, close attention is paid to shifts and changes in your sense of well-being."
        }
      },
      {
        "@type": "Question",
        "name": "What is the work process like with Candy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Whether doing individual or couples sessions, Candy will invite you to share what you would like out of your time together, often starting with, \"If this were a great session what would we accomplish in our time together.\" She aims to meet you where you are, help you slow down, come into your body, find your wisdom, and lean into your story and truth."
        }
      },
      {
        "@type": "Question",
        "name": "Are in-person sessions available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Candy is fully remote, and telephone and Zoom sessions are available Monday through Friday from 8 a.m. to 4 p.m. Central Time."
        }
      },
      {
        "@type": "Question",
        "name": "Do you take insurance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, Candy does not take insurance, but an invoice will be sent to you with everything you need to submit to your insurance company for potential reimbursement."
        }
      },
      {
        "@type": "Question",
        "name": "How does billing work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your credit card is kept on file and charged the agreed-upon fee after each scheduled session or appointment."
        }
      },
      {
        "@type": "Question",
        "name": "What is your cancellation or missed appointment policy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A 24-hour notice is required for all cancellations. Failure to cancel within that time frame results in a full session fee charge."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
