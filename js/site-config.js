/**
 * Atelier Yofukashi — Site Configuration & Event Tracking
 *
 * 正式リリース時は `releasePhase` を "preregistration" から "released" に変更してください。
 * 必要に応じて `googlePlayUrl` に確認済みの Google Play ストアURLを設定してください。
 */
(function (global) {
  "use strict";

  // "coming_soon" | "preregistration" | "released"
  var RELEASE_PHASE = "preregistration";

  var WORK_STATUS_BY_PHASE = {
    coming_soon: {
      ja: "Android 配信予定 / 基本プレイ無料・有料ガチャなし",
      en: "Coming to Android • Free to Play • No Paid Gacha"
    },
    preregistration: {
      ja: "Google Play 事前登録受付中 / 基本プレイ無料・有料ガチャなし",
      en: "Pre-registration Open on Google Play • Free to Play • No Paid Gacha"
    },
    released: {
      ja: "Android 配信中 / 基本プレイ無料・有料ガチャなし",
      en: "Available on Android • Free to Play • No Paid Gacha"
    }
  };

  var SITE_CONFIG = {
    // "coming_soon" | "preregistration" | "released"
    releasePhase: RELEASE_PHASE,

    // Google Play ストアURL（事前登録・配信開始共通）
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.atelieryofukashi.sleepless_guild",

    // GA4 設定（ga4MeasurementId が空文字の間はタグ読み込み・送信を行いません）
    analyticsEnabled: true,
    ga4MeasurementId: "G-BN0QCHVE0V",
    analyticsDebug: false,
    gameId: "guild_master_cant_sleep",

    // 実在する公式アカウントURLのみ設定（空文字の項目は自動的に非表示になります）
    socialLinks: {
      x: "https://x.com/AtelierYofukash",
      reddit: "https://www.reddit.com/user/AtelierYofukashi/",
      youtube: "https://www.youtube.com/channel/UCMhkiKuCz7Q4S7P40zjqNBg",
      note: "https://note.com/atelier_yofukash"
    },

    // 将来のプレスキット配布用URL（空文字の間は非表示）
    pressKitUrl: "",

    // スタジオ作品一覧（将来、複数作品を追加可能）
    works: [
      {
        id: "sleepless-guild",
        url: "/sleepless-guild/",
        icon: "/assets/guild/art/app_icon.webp",
        title: {
          ja: "ギルドマスターは眠れない",
          en: "Guild Master Can't Sleep"
        },
        genre: {
          ja: "ギルド経営シミュレーションRPG",
          en: "Guild Management RPG"
        },
        status: WORK_STATUS_BY_PHASE[RELEASE_PHASE] || WORK_STATUS_BY_PHASE.coming_soon,
        summary: {
          ja: "冒険者を雇い、装備を作り、勝手に出撃する仲間たちに振り回されながら破産寸前のギルドを立て直す日次進行RPG。",
          en: "Recruit quirky adventurers, craft gear, and rebuild a guild on the brink of bankruptcy—even when nobody follows your orders."
        },
        featured: true
      }
    ]
  };

  // UTMパラメータをセッション中に保持（流入元分析用）
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  function captureUtm() {
    try {
      var params = new URLSearchParams(window.location.search);
      var found = {};
      var hasAny = false;
      UTM_KEYS.forEach(function (k) {
        var v = params.get(k);
        if (v) {
          found[k] = v;
          hasAny = true;
        }
      });
      if (hasAny) {
        sessionStorage.setItem("atelier_utm", JSON.stringify(found));
      }
    } catch (e) {}
  }

  function getUtm() {
    try {
      var raw = sessionStorage.getItem("atelier_utm");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  var CONSENT_KEY = "atelier_ga4_consent";
  var memoryConsent = (function () {
    try {
      var v = localStorage.getItem(CONSENT_KEY);
      return v === "granted" || v === "denied" ? v : null;
    } catch (e) {
      return null;
    }
  })();
  var gtagLoaded = false;
  var gtagConfigured = false;
  var debugEvents = [];

  function isLocalEnvironment() {
    try {
      var h = (window.location.hostname || "").toLowerCase();
      var p = window.location.protocol || "";
      // 本番ドメイン（atelier-yofukashi.vercel.app）以外はすべて非本番（ローカル・Vercelプレビュー等）として扱う
      return p === "file:" || h !== "atelier-yofukashi.vercel.app";
    } catch (e) {
      return true;
    }
  }

  function getConsent() {
    return memoryConsent;
  }

  function applyGaDisableFlag(disabled) {
    var id = (SITE_CONFIG.ga4MeasurementId || "").trim();
    if (!id) return;
    try {
      global["ga-disable-" + id] = !!disabled;
    } catch (e) {}
  }

  function clearGaCookies() {
    try {
      var cookies = (document.cookie || "").split(";");
      var host = (window.location.hostname || "").toLowerCase();
      var parts = host.split(".");
      var domains = [""];
      if (parts.length >= 2) {
        domains.push(host);
        domains.push("." + host);
        domains.push("." + parts.slice(-2).join("."));
      }
      cookies.forEach(function (c) {
        var eq = c.indexOf("=");
        var name = (eq > -1 ? c.slice(0, eq) : c).trim();
        if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid") {
          domains.forEach(function (d) {
            var domAttr = d ? "; domain=" + d : "";
            document.cookie = name + "=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + domAttr;
          });
        }
      });
    } catch (e) {}
  }

  function canLoadGa4() {
    if (!SITE_CONFIG.analyticsEnabled) return false;
    var id = (SITE_CONFIG.ga4MeasurementId || "").trim();
    if (!id) return false;
    if (isLocalEnvironment()) return false;
    return getConsent() === "granted";
  }

  function ensureGa4Loaded() {
    if (!canLoadGa4()) {
      applyGaDisableFlag(true);
      return false;
    }
    var id = SITE_CONFIG.ga4MeasurementId.trim();
    applyGaDisableFlag(false);
    if (!gtagLoaded) {
      gtagLoaded = true;
      global.dataLayer = global.dataLayer || [];
      if (typeof global.gtag !== "function") {
        global.gtag = function () {
          global.dataLayer.push(arguments);
        };
      }
      global.gtag("js", new Date());
      var script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
      script.onerror = function () {
        // 広告ブロッカーや通信エラー時は静かに無視しサイト動作を止めない
      };
      document.head.appendChild(script);
    }
    if (!gtagConfigured) {
      gtagConfigured = true;
      global.gtag("config", id, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
    }
    return true;
  }

  function getPageType() {
    var path = (window.location.pathname || "/").toLowerCase();
    if (path.indexOf("/sleepless-guild/privacy") !== -1) return "privacy";
    if (path.indexOf("/sleepless-guild/support") !== -1) return "support";
    if (path.indexOf("/sleepless-guild/demo") !== -1) return "web_demo";
    if (path.indexOf("/sleepless-guild") !== -1) return "game_lp";
    return "studio_top";
  }

  function setConsent(granted) {
    var next = granted ? "granted" : "denied";
    // 保存失敗時もメモリ状態と ga-disable による撤回を最優先する
    memoryConsent = next;
    applyGaDisableFlag(!granted);
    if (!granted) {
      clearGaCookies();
    }
    try {
      localStorage.setItem(CONSENT_KEY, next);
    } catch (e) {}
    if (granted) {
      ensureGa4Loaded();
    }
    removeConsentBanner();
    window.dispatchEvent(
      new CustomEvent("atelier:consentchange", { detail: { consent: next } })
    );
  }

  function removeConsentBanner() {
    var existing = document.getElementById("atelier-consent-banner");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    document.documentElement.classList.remove("has-consent-banner");
  }

  function renderConsentBanner(forceShow) {
    if (!SITE_CONFIG.analyticsEnabled) return;
    if (!forceShow && getConsent() !== null) return;
    removeConsentBanner();
    document.documentElement.classList.add("has-consent-banner");

    var lang = document.documentElement.lang === "en" ? "en" : "ja";
    var banner = document.createElement("div");
    banner.id = "atelier-consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.style.cssText =
      "position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:640px;margin:0 auto;" +
      "background:#1b1512;color:#efe6d5;border:1px solid #7a6238;border-radius:10px;" +
      "padding:12px 16px;box-shadow:0 8px 24px rgba(0,0,0,0.55);font-size:13px;line-height:1.5;" +
      "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;";

    var msg = document.createElement("div");
    msg.style.cssText = "flex:1 1 260px;";
    msg.textContent =
      lang === "en"
        ? "We use Google Analytics 4 (without ad personalization) to improve our games and site. You can change this anytime."
        : "品質向上のため Google Analytics 4（広告パーソナライズなし）による利用状況計測を行います。いつでも変更可能です。";

    var actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:8px;align-items:center;";

    var denyBtn = document.createElement("button");
    denyBtn.type = "button";
    denyBtn.textContent = lang === "en" ? "Decline" : "拒否";
    denyBtn.style.cssText =
      "padding:6px 12px;border-radius:6px;border:1px solid #7a6238;background:transparent;color:#efe6d5;cursor:pointer;font-size:12px;";
    denyBtn.addEventListener("click", function () {
      setConsent(false);
    });

    var acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.textContent = lang === "en" ? "Accept" : "同意する";
    acceptBtn.style.cssText =
      "padding:6px 14px;border-radius:6px;border:none;background:#d4af37;color:#161210;font-weight:700;cursor:pointer;font-size:12px;";
    acceptBtn.addEventListener("click", function () {
      setConsent(true);
    });

    actions.appendChild(denyBtn);
    actions.appendChild(acceptBtn);
    banner.appendChild(msg);
    banner.appendChild(actions);
    document.body.appendChild(banner);
  }

  /**
   * イベント計測（同意済み・本番・測定ID設定時のみ GA4 へ送信）
   */
  function trackEvent(eventName, params) {
    if (!SITE_CONFIG.analyticsEnabled) return;

    var lang = document.documentElement.lang === "en" ? "en" : "ja";
    var payload = Object.assign(
      {
        game_id: SITE_CONFIG.gameId || "guild_master_cant_sleep",
        page_type: getPageType(),
        ui_language: lang
      },
      params || {}
    );

    if (SITE_CONFIG.analyticsDebug || isLocalEnvironment()) {
      debugEvents.push({
        name: eventName,
        params: Object.assign({}, getUtm(), payload),
        ts: new Date().toISOString()
      });
      if (debugEvents.length > 100) debugEvents.shift();
      if (SITE_CONFIG.analyticsDebug && global.console && typeof global.console.debug === "function") {
        global.console.debug("[GA4 Debug]", eventName, payload);
      }
    }

    try {
      if (canLoadGa4()) {
        ensureGa4Loaded();
        if (typeof global.gtag === "function") {
          global.gtag("event", eventName, payload);
        }
      }
      window.dispatchEvent(
        new CustomEvent("atelier:track", { detail: { name: eventName, params: payload } })
      );
    } catch (e) {}
  }

  captureUtm();
  // 初期状態では未同意扱いのまま ga-disable を設定し、同意済み時のみ解除
  applyGaDisableFlag(!canLoadGa4());
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      ensureGa4Loaded();
      renderConsentBanner(false);
    });
  } else {
    ensureGa4Loaded();
    renderConsentBanner(false);
  }

  // 複数タブ間での同意変更（特に撤回）を即座に反映
  window.addEventListener("storage", function (e) {
    if (!e || e.key !== CONSENT_KEY) return;
    var val = e.newValue === "granted" ? "granted" : (e.newValue === "denied" ? "denied" : null);
    memoryConsent = val;
    if (val === "granted") {
      applyGaDisableFlag(false);
      ensureGa4Loaded();
      removeConsentBanner();
    } else {
      applyGaDisableFlag(true);
      clearGaCookies();
      if (val === null) {
        renderConsentBanner(false);
      } else {
        removeConsentBanner();
      }
    }
    window.dispatchEvent(
      new CustomEvent("atelier:consentchange", { detail: { consent: val } })
    );
  });

  window.addEventListener("atelier:langchange", function () {
    if (document.getElementById("atelier-consent-banner")) {
      renderConsentBanner(true);
    }
  });

  global.ATELIER_CONFIG = SITE_CONFIG;
  global.atelierTrack = trackEvent;
  global.atelierGetAnalyticsConsent = getConsent;
  global.atelierSetAnalyticsConsent = setConsent;
  global.atelierOpenAnalyticsSettings = function () {
    renderConsentBanner(true);
  };
  global.atelierAnalyticsDebugLog = debugEvents;
})(window);
