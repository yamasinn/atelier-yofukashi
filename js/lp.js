/**
 * Atelier Yofukashi — Interactive LP Controller
 * Handles:
 *  - Release status & Google Play / Social links from ATELIER_CONFIG
 *  - Localized title logo, PV video/poster, 6 theme screenshots, and gallery tabs
 *  - Receptionist expression switcher, sleep/surprise pixel sprite, and single-channel voice player
 *  - Lightbox with keyboard & prev/next navigation
 *  - Data-driven Studio Works rendering
 */
(function (global) {
  "use strict";

  var STORE_ITEMS = [
    { file: "01.webp", ja: "破産寸前のギルドを再建", en: "Rebuild a Guild on the Brink" },
    { file: "02.webp", ja: "命令を待たない冒険者たち", en: "Adventurers Who Ignore Orders" },
    { file: "03.webp", ja: "酒場で才能ある冒険者を発掘", en: "Scout Talented Recruits at the Tavern" },
    { file: "04.webp", ja: "装備とスキルで自分だけの育成", en: "Custom Builds with Gear & Skills" },
    { file: "05.webp", ja: "レア装備の獲得と分配", en: "Earn & Distribute Rare Gear" },
    { file: "06.webp", ja: "技術研究と経営戦略", en: "Tech Research & Guild Strategy" },
    { file: "07.webp", ja: "遠征のリスクと撤退判断", en: "Expedition Risk & Tactical Retreat" },
    { file: "08.webp", ja: "仲間の物語を刻むギルド新聞", en: "Guild Newspaper Chronicling Their Tales" }
  ];

  var GAME_ITEMS = [
    { file: "01_dispatch_world_map.webp", ja: "ワールドマップと特命派遣", en: "World Map & Strike Team Dispatch" },
    { file: "02_home_guild_overview.webp", ja: "拠点ホーム・経営サマリー", en: "Guild HQ & Daily Financial Summary" },
    { file: "03_unique_loot_drop.webp", ja: "レア装備の獲得と性能確認", en: "Rare Gear Drop & Affix Inspection" },
    { file: "04_clan_member_build.webp", ja: "メンバー育成・装備・スキル編成", en: "Member Growth, Gear & Skill Builds" },
    { file: "05_research_tech_tree.webp", ja: "ギルドの技術研究ツリー", en: "Guild Wisdom Tech Tree" },
    { file: "06_crisis_three_routes.webp", ja: "5大派閥と3ルートのクライシス", en: "5 Factions & 3 Crisis Routes" },
    { file: "07a_hardcore_result.webp", ja: "ハードコア遠征リザルト（撤退・ロスト例）", en: "Hardcore Expedition Result (Loss Example)" },
    { file: "07b_guild_newspaper.webp", ja: "仲間の活躍を伝えるギルド新聞", en: "Guild Newspaper Reporting the Aftermath" },
    { file: "08_tavern_or_requests.webp", ja: "酒場でのスカウト・依頼掲示板", en: "Tavern Recruiting & Quest Board" }
  ];

  var VOICES = [
    {
      src: "/assets/guild/voice/act_return_2.mp3",
      ja: "みなさん、おかえりなさい！無事で安心しましたよ。",
      en: "Welcome back, everyone! I'm so glad you're safe."
    },
    {
      src: "/assets/guild/voice/dot_sleep_01.mp3",
      ja: "すぅ……あと五分だけ……。",
      en: "Zzz… Just five more minutes…"
    },
    {
      src: "/assets/guild/voice/dot_wake_01.mp3",
      ja: "はっ！い、いえ、起きてます！いつでもどうぞ！",
      en: "Ah! N-no, I'm awake! How can I help?"
    },
    {
      src: "/assets/guild/voice/ev_rogue_dispatch.mp3",
      ja: "あの……メンバーの何人かが、勝手に出撃してしまったようです……。",
      en: "Um… it looks like some of our adventurers left without orders…"
    }
  ];

  var SOCIAL_META = [
    { key: "x", label: "X (Twitter)" },
    { key: "reddit", label: "Reddit" },
    { key: "youtube", label: "YouTube" },
    { key: "note", label: "note", langOnly: "ja" }
  ];

  var currentPvKey = "main";
  var currentGalleryTab = "store";
  var currentAudio = null;
  var currentVoiceBtn = null;
  var lightboxItems = [];
  var lightboxIndex = 0;

  function track(name, params) {
    if (typeof global.atelierTrack === "function") {
      global.atelierTrack(name, params);
    }
  }

  function resolveEffectiveReleaseStatus(cfg) {
    var phase = cfg.releasePhase || cfg.releaseStatus || "coming_soon";
    var hasUrl = !!cfg.googlePlayUrl;
    var isGuildLp = (window.location.pathname || "").toLowerCase().indexOf("/sleepless-guild") !== -1;
    if (phase === "released" && hasUrl) return "released";
    if (phase === "preregistration" && hasUrl && isGuildLp) return "preregistration";
    return "coming_soon";
  }

  function applyConfig(lang) {
    var cfg = global.ATELIER_CONFIG || {};
    var effectiveStatus = resolveEffectiveReleaseStatus(cfg);
    document.documentElement.setAttribute("data-release-status", effectiveStatus);

    if (cfg.googlePlayUrl) {
      document.querySelectorAll("[data-google-play-link], [data-preregister-link]").forEach(function (a) {
        a.setAttribute("href", cfg.googlePlayUrl);
      });
    }

    // Social links (only show configured URLs)
    var socialContainer = document.getElementById("social-links-row");
    if (socialContainer && cfg.socialLinks) {
      socialContainer.innerHTML = "";
      SOCIAL_META.forEach(function (item) {
        var url = cfg.socialLinks[item.key];
        if (!url) return;
        // Hide note in EN if desired, or keep all configured links
        var a = document.createElement("a");
        a.className = "btn btn-brass-outline btn-sm";
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = item.label;
        if (item.langOnly) {
          a.setAttribute("data-lang-only", item.langOnly);
        }
        a.addEventListener("click", function () {
          track("social_link_click", { social_platform: item.key });
        });
        socialContainer.appendChild(a);
      });
      socialContainer.classList.toggle("is-hidden", socialContainer.children.length === 0);
    }

    // Press kit link (hidden if empty)
    var pressLink = document.getElementById("press-kit-link");
    if (pressLink) {
      if (cfg.pressKitUrl) {
        pressLink.href = cfg.pressKitUrl;
        pressLink.classList.remove("is-hidden");
      } else {
        pressLink.classList.add("is-hidden");
      }
    }

    // Studio works list (data-driven)
    var worksList = document.getElementById("studio-works-list");
    if (worksList && Array.isArray(cfg.works)) {
      worksList.innerHTML = "";
      cfg.works.forEach(function (work) {
        var card = document.createElement("article");
        card.className = "work-card";
        var title = (work.title && work.title[lang]) || "";
        var genre = (work.genre && work.genre[lang]) || "";
        var status = (work.status && work.status[lang]) || "";
        var summary = (work.summary && work.summary[lang]) || "";
        var ctaText = lang === "en" ? "View Game Details" : "ゲームの詳細を見る";
        var targetUrl = (lang === "en" ? "/en" + work.url : work.url) + "#themes";

        card.innerHTML =
          '<img class="work-icon" src="' +
          work.icon +
          '" alt="' +
          title +
          '" width="76" height="76" loading="lazy">' +
          '<div>' +
          '<h4 style="margin:0 0 4px;font-size:1.05rem;">' +
          title +
          "</h4>" +
          '<div class="sans" style="font-size:0.78rem;color:var(--accent-gold-bright);font-weight:700;margin-bottom:6px;">' +
          genre +
          " — " +
          status +
          "</div>" +
          '<p class="card-text muted" style="font-size:0.86rem;margin-bottom:10px;">' +
          summary +
          "</p>" +
          '<a class="btn btn-brass-outline btn-sm" href="' +
          targetUrl +
          '">' +
          ctaText +
          "</a>" +
          "</div>";
        var ctaBtn = card.querySelector("a.btn");
        if (ctaBtn) {
          ctaBtn.addEventListener("click", function () {
            track("game_detail_click", {
              cta_location: "studio_works",
              target_game_id: work.id
            });
          });
        }
        worksList.appendChild(card);
      });
    }
  }

  function updateLocalizedAssets(lang) {
    // 1. Hero title logo
    var heroLogo = document.getElementById("hero-title-logo");
    if (heroLogo) {
      heroLogo.src = "/assets/guild/art/title_logo_" + lang + ".webp";
    }

    // 2. PV video & poster (reset playback when switching lang/tab)
    var video = document.getElementById("pv-video");
    if (video) {
      video.pause();
      video.poster = "/assets/guild/" + lang + "/" + currentPvKey + ".webp";
      video.src = "/assets/guild/" + lang + "/" + currentPvKey + ".mp4";
      video.load();
    }

    // 3. 6 Theme images
    document.querySelectorAll("[data-theme-img]").forEach(function (img) {
      var rel = img.getAttribute("data-theme-img");
      img.src = "/assets/guild/" + lang + "/" + rel;
    });
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      var rel = btn.getAttribute("data-theme-btn");
      btn.setAttribute("data-full", "/assets/guild/" + lang + "/" + rel);
      var captionKey = lang === "en" ? "data-caption-en" : "data-caption-ja";
      btn.setAttribute("data-caption", btn.getAttribute(captionKey) || "");
    });

    // 4. Gallery
    renderGallery(lang);

    // 5. Voice buttons
    renderVoices(lang);
  }

  function renderGallery(lang) {
    var trackEl = document.getElementById("gallery-track");
    if (!trackEl) return;

    var items = currentGalleryTab === "game" ? GAME_ITEMS : STORE_ITEMS;
    var folder = currentGalleryTab === "game" ? "game" : "store";

    trackEl.innerHTML = "";
    items.forEach(function (item, idx) {
      var src = "/assets/guild/" + lang + "/" + folder + "/" + item.file;
      var caption = item[lang];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shot-card";
      btn.innerHTML =
        '<img class="shot-thumb" src="' +
        src +
        '" alt="' +
        caption +
        '" width="360" height="640" loading="lazy">' +
        '<div class="shot-caption">' +
        caption +
        "</div>";
      btn.addEventListener("click", function () {
        var list = items.map(function (it) {
          return {
            id: folder + "_" + it.file,
            src: "/assets/guild/" + lang + "/" + folder + "/" + it.file,
            caption: it[lang]
          };
        });
        openLightbox(list, idx);
      });
      trackEl.appendChild(btn);
    });
  }

  function renderVoices(lang) {
    var listEl = document.getElementById("voice-list");
    if (!listEl) return;

    stopCurrentVoice();
    listEl.innerHTML = "";

    VOICES.forEach(function (v, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "voice-btn";
      var label = lang === "en" ? v.en : v.ja;
      btn.innerHTML =
        '<span class="voice-icon" aria-hidden="true">&#9654;</span>' +
        "<span>" +
        label +
        "</span>";
      btn.addEventListener("click", function () {
        toggleVoice(v.src, btn, idx);
      });
      listEl.appendChild(btn);
    });
  }

  function stopCurrentVoice() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    if (currentVoiceBtn) {
      currentVoiceBtn.classList.remove("is-playing");
      var icon = currentVoiceBtn.querySelector(".voice-icon");
      if (icon) icon.innerHTML = "&#9654;";
      currentVoiceBtn = null;
    }
  }

  function toggleVoice(src, btn, idx) {
    if (currentVoiceBtn === btn && currentAudio && !currentAudio.paused) {
      stopCurrentVoice();
      return;
    }
    stopCurrentVoice();

    var audio = new Audio(src);
    currentAudio = audio;
    currentVoiceBtn = btn;
    btn.classList.add("is-playing");
    var icon = btn.querySelector(".voice-icon");
    if (icon) icon.innerHTML = "&#9632;";

    audio.addEventListener("ended", stopCurrentVoice);
    audio.addEventListener("error", stopCurrentVoice);
    var playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(function () {
        track("voice_sample_play", { sample_index: idx });
      }).catch(stopCurrentVoice);
    } else {
      track("voice_sample_play", { sample_index: idx });
    }
  }

  function initReceptionistInteractions() {
    var portrait = document.getElementById("receptionist-portrait-img");
    var portraitBtn = document.getElementById("receptionist-portrait-btn");
    var exprBtns = document.querySelectorAll("[data-expr]");
    var outfitBtns = document.querySelectorAll("[data-outfit]");
    var outfitPackBadge = document.getElementById("outfit-pack-badge");
    var dotImg = document.getElementById("dot-sprite-img");
    var dotBtn = document.getElementById("dot-tap-btn");
    var dotCaption = document.getElementById("dot-caption");

    var exprOrder = ["normal", "smile", "oh", "pout"];
    var currentExprIdx = 0;
    var currentExpr = "normal";
    var currentOutfit = "default";
    var sleepFrame = 0;
    var surprised = false;
    var surpriseTimer = null;

    function getArtBase() {
      return currentOutfit === "default"
        ? "/assets/guild/art/"
        : "/assets/guild/art/outfits/" + currentOutfit + "/";
    }

    function updateSprites() {
      var base = getArtBase();
      if (portrait) {
        portrait.src = base + currentExpr + ".webp";
      }
      if (dotImg) {
        dotImg.src = surprised
          ? base + "dot_surprise_0.webp"
          : base + "dot_sleep_" + sleepFrame + ".webp";
      }
    }

    function setExpr(expr) {
      currentExpr = expr;
      exprBtns.forEach(function (b) {
        var active = b.getAttribute("data-expr") === expr;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      currentExprIdx = Math.max(0, exprOrder.indexOf(expr));
      updateSprites();
    }

    function setOutfit(outfit, isUserAction) {
      currentOutfit = outfit || "default";
      outfitBtns.forEach(function (b) {
        var active = b.getAttribute("data-outfit") === currentOutfit;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (outfitPackBadge) {
        outfitPackBadge.classList.toggle("is-hidden", currentOutfit === "default");
      }
      updateSprites();
      if (isUserAction) {
        track("costume_preview", { costume_id: currentOutfit });
      }
    }

    exprBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setExpr(btn.getAttribute("data-expr"));
      });
    });

    outfitBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setOutfit(btn.getAttribute("data-outfit"), true);
      });
    });

    if (portraitBtn) {
      portraitBtn.addEventListener("click", function () {
        currentExprIdx = (currentExprIdx + 1) % exprOrder.length;
        setExpr(exprOrder[currentExprIdx]);
      });
    }

    // Pixel sprite sleep animation + tap surprise
    if (dotImg && dotBtn) {
      var reducedMotion =
        global.matchMedia &&
        global.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reducedMotion) {
        setInterval(function () {
          if (surprised) return;
          sleepFrame = sleepFrame === 0 ? 1 : 0;
          dotImg.src = getArtBase() + "dot_sleep_" + sleepFrame + ".webp";
        }, 900);
      }

      dotBtn.addEventListener("click", function () {
        surprised = true;
        dotImg.src = getArtBase() + "dot_surprise_0.webp";
        var lang = typeof global.atelierGetLang === "function" ? global.atelierGetLang() : "ja";
        if (dotCaption) {
          dotCaption.textContent = lang === "en" ? "\"Ah! I'm awake!\"" : "「はっ！お、起きてます！」";
        }
        clearTimeout(surpriseTimer);
        surpriseTimer = setTimeout(function () {
          surprised = false;
          dotImg.src = getArtBase() + "dot_sleep_0.webp";
          if (dotCaption) {
            var curLang = typeof global.atelierGetLang === "function" ? global.atelierGetLang() : "ja";
            dotCaption.textContent =
              curLang === "en" ? "Tap to wake her up!" : "タップすると目を覚まします";
          }
        }, 1800);
      });
    }
  }

  function openLightbox(items, index) {
    var lb = document.getElementById("lightbox");
    if (!lb || !items.length) return;
    lightboxItems = items;
    lightboxIndex = index || 0;
    updateLightboxView();
    lb.classList.add("open");
    var item = lightboxItems[lightboxIndex];
    track("screenshot_view", {
      screenshot_id: item.id || ("shot_" + lightboxIndex)
    });
  }

  function updateLightboxView() {
    var lbImg = document.getElementById("lightbox-img");
    var lbCap = document.getElementById("lightbox-caption");
    var item = lightboxItems[lightboxIndex];
    if (!item || !lbImg || !lbCap) return;
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
  }

  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lightbox-img");
    if (!lb) return;
    lb.classList.remove("open");
    if (lbImg) lbImg.src = "";
  }

  function initLightbox() {
    var lb = document.getElementById("lightbox");
    var btnClose = document.getElementById("lightbox-close");
    var btnPrev = document.getElementById("lightbox-prev");
    var btnNext = document.getElementById("lightbox-next");

    if (btnClose) btnClose.addEventListener("click", closeLightbox);
    if (btnPrev) {
      btnPrev.addEventListener("click", function () {
        if (!lightboxItems.length) return;
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        updateLightboxView();
        var item = lightboxItems[lightboxIndex];
        track("screenshot_view", {
          screenshot_id: item.id || ("shot_" + lightboxIndex)
        });
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", function () {
        if (!lightboxItems.length) return;
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        updateLightboxView();
        var item = lightboxItems[lightboxIndex];
        track("screenshot_view", {
          screenshot_id: item.id || ("shot_" + lightboxIndex)
        });
      });
    }
    if (lb) {
      lb.addEventListener("click", function (e) {
        if (e.target === lb) closeLightbox();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (!lb || !lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && btnPrev) btnPrev.click();
      if (e.key === "ArrowRight" && btnNext) btnNext.click();
    });

    // Theme screenshot click -> lightbox
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-full");
        var rel = btn.getAttribute("data-theme-btn") || "theme";
        var caption = btn.getAttribute("data-caption") || "";
        if (src) openLightbox([{ id: rel, src: src, caption: caption }], 0);
      });
    });
  }

  function initPvControls() {
    var pvTabs = document.querySelectorAll("[data-pv-tab]");
    var video = document.getElementById("pv-video");
    var startedForCurrentSource = false;

    pvTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        currentPvKey = tab.getAttribute("data-pv-tab") || "main";
        startedForCurrentSource = false;
        pvTabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", active ? "true" : "false");
        });
        var lang = typeof global.atelierGetLang === "function" ? global.atelierGetLang() : "ja";
        if (video) {
          video.pause();
          video.poster = "/assets/guild/" + lang + "/" + currentPvKey + ".webp";
          video.src = "/assets/guild/" + lang + "/" + currentPvKey + ".mp4";
          video.load();
        }
      });
    });

    if (video) {
      // 再生ボタン押下ではなく、実際に動画再生が開始されたことを確認して1回計測
      video.addEventListener("playing", function () {
        if (startedForCurrentSource) return;
        startedForCurrentSource = true;
        track("trailer_start", { trailer_type: currentPvKey });
      });
      video.addEventListener("ended", function () {
        track("trailer_complete", { trailer_type: currentPvKey });
      });
    }
  }

  function initGalleryTabs() {
    var tabs = document.querySelectorAll("[data-gallery-tab]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        currentGalleryTab = tab.getAttribute("data-gallery-tab") || "store";
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", active ? "true" : "false");
        });
        var lang = typeof global.atelierGetLang === "function" ? global.atelierGetLang() : "ja";
        renderGallery(lang);
      });
    });
  }

  function initGooglePlayTracking() {
    var lastTracked = {};
    var DEDUPE_MS = 800;

    function shouldSkipDuplicate(key) {
      var now = Date.now();
      if (lastTracked[key] && now - lastTracked[key] < DEDUPE_MS) {
        return true;
      }
      lastTracked[key] = now;
      return false;
    }

    // 事前登録リンククリック計測（クリック数のみ計測。Google Play上の実際の事前登録完了数とは区別する）
    document.querySelectorAll("[data-preregister-link]").forEach(function (a) {
      a.addEventListener("click", function () {
        var cfg = global.ATELIER_CONFIG || {};
        var phase = cfg.releasePhase || cfg.releaseStatus || "coming_soon";
        if (resolveEffectiveReleaseStatus(cfg) !== "preregistration") return;
        var placement = a.getAttribute("data-placement") || "hero";
        var key = "prereg:" + placement;
        if (shouldSkipDuplicate(key)) return;
        var lang = typeof global.atelierGetLang === "function" ? global.atelierGetLang() : (document.documentElement.lang === "en" ? "en" : "ja");
        track("google_play_preregister_click", {
          placement: placement,
          language: lang,
          destination: "google_play",
          release_phase: phase
        });
      });
    });

    // 正式リリース後のストアリンククリック計測（事前登録フェーズとは排他）
    document.querySelectorAll("[data-google-play-link]").forEach(function (a) {
      a.addEventListener("click", function () {
        var cfg = global.ATELIER_CONFIG || {};
        if (resolveEffectiveReleaseStatus(cfg) !== "released") return;
        var rawLoc = a.getAttribute("data-cta-loc") || "unknown";
        var loc = rawLoc === "mobile_sticky" ? "sticky" : (rawLoc === "download_panel" ? "footer" : rawLoc);
        var key = "released:" + loc;
        if (shouldSkipDuplicate(key)) return;
        track("google_play_click", { cta_location: loc });
      });
    });
  }

  function resolveCtaLocation(el) {
    var explicit = el.getAttribute("data-cta-loc");
    if (explicit) return explicit;
    if (el.closest(".hero")) return "hero";
    if (el.closest("#pv, .pv-section")) return "trailer";
    if (el.closest("footer, .download-panel, #download")) return "footer";
    if (el.closest(".mobile-sticky-cta")) return "sticky";
    return "game_detail";
  }

  function initDemoAndDetailTracking() {
    document.querySelectorAll('a[href*="/sleepless-guild/demo"]').forEach(function (a) {
      a.addEventListener("click", function () {
        track("demo_click", { cta_location: resolveCtaLocation(a) });
      });
    });

    document.querySelectorAll('a[href="/sleepless-guild/"], a[href="/en/sleepless-guild/"]').forEach(function (a) {
      if (a.closest("footer")) return;
      a.addEventListener("click", function () {
        track("game_detail_click", { cta_location: resolveCtaLocation(a) });
      });
    });

    document.querySelectorAll("[data-analytics-settings]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        if (typeof global.atelierOpenAnalyticsSettings === "function") {
          global.atelierOpenAnalyticsSettings();
        }
      });
    });
  }

  function boot() {
    var lang = typeof global.atelierGetLang === "function" ? global.atelierGetLang() : "ja";
    applyConfig(lang);
    initPvControls();
    initGalleryTabs();
    initReceptionistInteractions();
    initLightbox();
    initGooglePlayTracking();
    initDemoAndDetailTracking();
    updateLocalizedAssets(lang);

    window.addEventListener("atelier:langchange", function (e) {
      var nextLang = (e.detail && e.detail.lang) || "ja";
      applyConfig(nextLang);
      updateLocalizedAssets(nextLang);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
