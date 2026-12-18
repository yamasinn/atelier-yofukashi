/**
 * Atelier Yofukashi — Site Configuration & Event Tracking
 *
 * 配信開始時は `releaseStatus` を "released" に変更し、
 * `googlePlayUrl` に確認済みの Google Play ストアURLを設定してください。
 */
(function (global) {
  "use strict";

  var SITE_CONFIG = {
    // "coming_soon" | "released"
    releaseStatus: "coming_soon",

    // 公開後に確認済みURLを設定（空文字の間はストアリンクを表示しません）
    googlePlayUrl: "",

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
        status: {
          ja: "Android 配信予定 / 基本プレイ無料・有料ガチャなし",
          en: "Coming to Android • Free to Play • No Paid Gacha"
        },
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

  /**
   * イベント計測（外部トラッキングを勝手に追加せず、既存の gtag / va 等があれば送信）
   */
  function trackEvent(eventName, params) {
    var payload = Object.assign(
      {
        lang: document.documentElement.lang || "ja",
        page: window.location.pathname
      },
      getUtm(),
      params || {}
    );

    try {
      if (typeof global.gtag === "function") {
        global.gtag("event", eventName, payload);
      }
      if (typeof global.va === "function") {
        global.va("event", { name: eventName, data: payload });
      }
      window.dispatchEvent(
        new CustomEvent("atelier:track", { detail: { name: eventName, params: payload } })
      );
    } catch (e) {}
  }

  captureUtm();

  global.ATELIER_CONFIG = SITE_CONFIG;
  global.atelierTrack = trackEvent;
})(window);
