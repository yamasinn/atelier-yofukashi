/**
 * Atelier Yofukashi — Bilingual Dictionary & Language Switcher (ja / en)
 *
 * 翻訳文言を微調整したい場合は、このファイル内の `TRANSLATIONS` を編集してください。
 * Priority:
 *   1. URL query param (?lang=en or ?lang=ja)
 *   2. localStorage saved preference ("atelier_yofukashi_lang")
 *   3. Browser language (navigator.language starting with "ja" -> "ja", otherwise "en")
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "atelier_yofukashi_lang";

  var TRANSLATIONS = {
    meta: {
      home: {
        title: {
          ja: "Atelier Yofukashi｜ギルドマスターは眠れない｜ガチャなしのギルド経営RPG",
          en: "Atelier Yofukashi | Guild Master Can't Sleep — Guild Management RPG"
        },
        description: {
          ja: "「冒険者は、指示を聞かない。受付嬢は、今日も眠い。」基本プレイ無料・有料ガチャなしのシングルプレイギルド経営シミュレーションRPG『ギルドマスターは眠れない』およびAtelier Yofukashi公式サイト。",
          en: "Your adventurers ignore orders. Your receptionist needs a nap. Recruit adventurers, craft gear, and rebuild a guild on the brink of bankruptcy in Guild Master Can't Sleep by Atelier Yofukashi."
        },
        ogImage: {
          ja: "https://atelier-yofukashi.vercel.app/assets/guild/ogp-ja.jpg",
          en: "https://atelier-yofukashi.vercel.app/assets/guild/ogp-en.jpg"
        }
      },
      sleeplessGuild: {
        title: {
          ja: "ギルドマスターは眠れない｜ガチャなしのギルド経営RPG｜Atelier Yofukashi",
          en: "Guild Master Can't Sleep | Guild Management RPG | Atelier Yofukashi"
        },
        description: {
          ja: "冒険者を雇い、装備を作り、破産寸前のギルドを立て直そう。基本プレイ無料・有料ガチャなし・シングルプレイのギルド経営シミュレーションRPG『ギルドマスターは眠れない』公式サイト。",
          en: "Recruit adventurers, craft gear, and rebuild a guild on the brink of bankruptcy. Free to play, no paid gacha, single-player Guild Management RPG for Android."
        },
        ogImage: {
          ja: "https://atelier-yofukashi.vercel.app/assets/guild/ogp-ja.jpg",
          en: "https://atelier-yofukashi.vercel.app/assets/guild/ogp-en.jpg"
        }
      }
    },

    common: {
      gameTitle: {
        ja: "ギルドマスターは眠れない",
        en: "Guild Master Can't Sleep"
      },
      privacyPolicy: {
        ja: "プライバシーポリシー",
        en: "Privacy Policy"
      },
      privacyHref: {
        ja: "/sleepless-guild/privacy/",
        en: "/sleepless-guild/privacy/#en"
      },
      supportPage: {
        ja: "サポート・不具合報告",
        en: "Support & Bug Reports"
      },
      contact: {
        ja: "お問い合わせ",
        en: "Contact"
      },
      close: {
        ja: "閉じる",
        en: "Close"
      },
      prev: {
        ja: "前へ",
        en: "Prev"
      },
      next: {
        ja: "次へ",
        en: "Next"
      },
      backToTop: {
        ja: "トップへ",
        en: "Top"
      },
      backToStudio: {
        ja: "Atelier Yofukashi トップ",
        en: "Atelier Yofukashi Home"
      },
      releaseSoonTag: {
        ja: "Google Play 配信予定",
        en: "Coming Soon on Google Play"
      },
      downloadGooglePlay: {
        ja: "Google Playで無料ダウンロード",
        en: "Free on Google Play"
      },
      preregisterNotice: {
        ja: "Google Playで事前登録受付中！",
        en: "Pre-registration is now open on Google Play!"
      },
      preregisterGooglePlay: {
        ja: "Google Playで事前登録",
        en: "Pre-register on Google Play"
      },
      playFreeDemo: {
        ja: "無料体験版をプレイ",
        en: "Play the Free Demo"
      },
      watchPv15s: {
        ja: "15秒でゲームを見る",
        en: "Watch 15s Trailer"
      },
      playWebDemo: {
        ja: "Web体験版を遊ぶ（第1章まで）",
        en: "Play Web Demo (Ch. 1)"
      },
      checkDevInfo: {
        ja: "ゲームの詳細を見る",
        en: "View Game Details"
      },
      analyticsSettings: {
        ja: "計測設定",
        en: "Analytics Settings"
      }
    },

    nav: {
      aria: {
        ja: "メインナビゲーション",
        en: "Main navigation"
      },
      pv: {
        ja: "15秒PV",
        en: "15s Trailer"
      },
      features: {
        ja: "特徴",
        en: "Features"
      },
      works: {
        ja: "作品一覧",
        en: "Titles"
      },
      themes: {
        ja: "ゲーム体験",
        en: "Gameplay"
      },
      receptionist: {
        ja: "受付嬢",
        en: "Receptionist"
      },
      gallery: {
        ja: "画面紹介",
        en: "Screenshots"
      },
      policy: {
        ja: "課金方針",
        en: "Fair Play"
      },
      studio: {
        ja: "スタジオ",
        en: "Studio"
      }
    },

    hero: {
      kicker: {
        ja: "ギルド経営シミュレーションRPG",
        en: "Guild Management RPG"
      },
      catchMain: {
        ja: "冒険者は、指示を聞かない。",
        en: "Your adventurers ignore orders."
      },
      catchSub: {
        ja: "受付嬢は、今日も眠い。",
        en: "Your receptionist needs a nap."
      },
      desc: {
        ja: "冒険者を雇い、装備を作り、ギルドを経営する。ときには勝手に出撃する冒険者たちに振り回されながら、破産寸前のギルドを立て直そう。",
        en: "Recruit adventurers, craft gear, and rebuild a guild on the brink of bankruptcy. Just don't expect everyone to follow your orders."
      },
      badgeFree: {
        ja: "基本プレイ無料",
        en: "Free to Play"
      },
      badgeNoGacha: {
        ja: "有料ガチャなし",
        en: "No Paid Gacha"
      },
      badgeSolo: {
        ja: "シングルプレイ",
        en: "Single Player"
      },
      badgeAndroid: {
        ja: "Android",
        en: "Android"
      },
      logoAlt: {
        ja: "ギルドマスターは眠れない タイトルロゴ",
        en: "Guild Master Can't Sleep title logo"
      },
      receptionistAlt: {
        ja: "ギルドの受付嬢",
        en: "Guild Receptionist"
      }
    },

    appeal: {
      a1Label: { ja: "NO PAID GACHA", en: "NO PAID GACHA" },
      a1Title: {
        ja: "ガチャではなく、采配と厳選で強くなる",
        en: "Strategy & Loot Over Gacha"
      },
      a1Desc: {
        ja: "仲間との出会いも伝説の装備も、すべてゲーム内の探索と工房クラフトから手に入ります。",
        en: "Every recruit and legendary weapon is earned in-game through expeditions and workshop crafting."
      },
      a2Label: { ja: "AUTONOMOUS GUILD", en: "AUTONOMOUS GUILD" },
      a2Title: {
        ja: "命令を待たない、生きた冒険者たち",
        en: "Adventurers With Minds of Their Own"
      },
      a2Desc: {
        ja: "慎重派も好戦派も思い通りに動かないからこそ面白い。性格を見極めた編成が鍵を握ります。",
        en: "Cautious scouts and reckless brawlers act on their traits—even launching rogue dispatches."
      },
      a3Label: { ja: "SOLO & OFFLINE-STYLE", en: "SOLO & AT YOUR PACE" },
      a3Title: {
        ja: "時計を忘れて、1日ずつじっくり遊べる",
        en: "Play Day by Day at Your Own Pace"
      },
      a3Desc: {
        ja: "スタミナ制限や他プレイヤーとの競争はなし。深夜のランプの下で、自分のペースで進められます。",
        en: "No energy timers or PvP pressure. Plan each day's dispatches, crafts, and research at your own rhythm."
      }
    },

    pv: {
      kicker: { ja: "15-SECOND TRAILER", en: "15-SECOND TRAILER" },
      title: {
        ja: "15秒でわかる『ギルドマスターは眠れない』",
        en: "See the Guild in 15 Seconds"
      },
      tabMain: {
        ja: "メインPV（ローランド編）",
        en: "Main PV (Roland)"
      },
      tabAlt: {
        ja: "別バージョン（労災編）",
        en: "Alt PV (Hazard Pay)"
      },
      copyTitle: {
        ja: "命令無視も、赤字も、全部ギルドマスターの仕事。",
        en: "Rogue dispatches, tight budgets, and late-night decisions."
      },
      copyBody: {
        ja: "遠征の采配、勝手に出撃してしまう仲間、工房での装備厳選、そして翌朝届くギルド新聞。1日ごとにドラマが積み上がる手触りを、15秒の映像でご覧ください。",
        en: "Lead expeditions, deal with unruly recruits, forge rare gear, and read the morning guild paper—get a 15-second taste of the daily loop."
      },
      note: {
        ja: "※ タップで再生・音声ONにできます（自動再生なし）",
        en: "* Tap to play with sound (no autoplay)."
      }
    },

    themes: {
      kicker: { ja: "GAMEPLAY EXPERIENCE", en: "GAMEPLAY EXPERIENCE" },
      title: {
        ja: "眠れない夜に味わう、6つのギルド体験",
        en: "Six Ways Your Nights Slip Away"
      },
      lead: {
        ja: "数値やシステムを覚える前に、まずはギルドで起きる「ひと晩の出来事」をご紹介します。",
        en: "Here is what actually happens inside your guild each night—no spreadsheets required."
      },
      t1Title: {
        ja: "01 冒険者は、思い通りに動かない。",
        en: "01 Adventurers Don't Always Listen."
      },
      t1Desc: {
        ja: "慎重な冒険者もいれば、好戦的な冒険者もいる。命令を待たずに出撃してしまう者も。誰を雇い、誰に何を任せるか。それがギルドマスターの仕事です。",
        en: "Some scouts play it safe, while hotheads charge ahead without waiting for your orders. Hiring the right mix—and knowing who to trust—is half the job."
      },
      t2Title: {
        ja: "02 伝説の装備は、自分で作る。",
        en: "02 Forge Your Own Legendaries."
      },
      t2Desc: {
        ja: "遠征で素材を集め、工房で装備を作成。同じ武器でも品質や追加効果によって性能が変化。理想の一本を求めて、もう一度遠征へ。",
        en: "Gather loot on expeditions and craft gear in your workshop. Even identical blades roll different qualities and bonus effects—giving you one more reason to send a squad back out."
      },
      t3Title: {
        ja: "03 赤字も、人間関係も、経営のうち。",
        en: "03 Budgets & Morale Matter."
      },
      t3Desc: {
        ja: "冒険者を増やせば維持費が増える。宿舎が足りなければ、不満も溜まる。強い冒険者を集めるだけでは、ギルドは生き残れません。",
        en: "More recruits mean higher daily upkeep. Crowded quarters breed frustration. Recruiting strong fighters alone won't keep your guild out of bankruptcy."
      },
      t4Title: {
        ja: "04 この冒険者を、どう育てるか。",
        en: "04 Shape Every Adventurer's Build."
      },
      t4Desc: {
        ja: "個性も、得意な仕事も、成長の仕方も異なる仲間たち。編成、装備、転職、スキルの組み合わせから、自分だけの戦術を見つけよう。",
        en: "Every recruit brings distinct traits, strengths, and growth paths. Mix formations, gear, class promotions, and sparked skills to build your own winning tactics."
      },
      t5Title: {
        ja: "05 4人で出発。帰還は3人。",
        en: "05 Four Depart. Three Return."
      },
      t5Desc: {
        ja: "遠征の結果によっては、大切な仲間を失うことも。無事に帰還させるために、どこまで挑戦し、いつ撤退するのか。あなたの判断が、ギルドの歴史になります。",
        en: "Push too far on a high-risk run and you might lose a trusted companion. Deciding how deep to press—and when to retreat—writes your guild's history."
      },
      t5Note: {
        ja: "※ 仲間のロスト（永久離脱）はハードコア設定や高リスク遠征などの選択時に発生する要素です。",
        en: "* Permadeath / permanent loss applies in Hardcore mode and specific high-risk expedition choices, not forced on every casual run."
      },
      t6Title: {
        ja: "06 世界を救う方法は、ひとつじゃない。",
        en: "06 More Than One Way to Save the Realm."
      },
      t6Desc: {
        ja: "武力、商業、叡智。5つの派閥との関係を築きながら、ギルドの未来を切り開こう。",
        en: "Might, commerce, or wisdom—build ties with five rival factions and carve out your guild's own ending."
      },
      t1Alt: { ja: "ワールドマップと特命派遣の画面", en: "World map and expedition dispatch screen" },
      t2Alt: { ja: "工房でのユニーク装備獲得画面", en: "Unique gear drop and workshop screen" },
      t3Alt: { ja: "ギルド経営サマリーと拠点ホーム画面", en: "Guild HQ overview and daily upkeep screen" },
      t4Alt: { ja: "冒険者の育成・転職・装備編成画面", en: "Adventurer build and gear screen" },
      t5Alt: { ja: "ハードコアモードの遠征結果画面", en: "Hardcore expedition result screen" },
      t6Alt: { ja: "5大派閥と3ルートのクライシス画面", en: "Five factions and three crisis routes screen" }
    },

    receptionist: {
      kicker: { ja: "CHARACTER SPOTLIGHT", en: "CHARACTER SPOTLIGHT" },
      title: {
        ja: "「あなたより先に、眠るかもしれません。」",
        en: "\"I might fall asleep before you do.\""
      },
      lead: {
        ja: "冒険者の手配から経営状況の報告まで、ギルドを支える頼れる受付嬢。仕事はできる。でも、ちょっと眠い。",
        en: "From sorting quest boards to delivering your daily financial report, she keeps the whole guild running. Capable, dependable—and always a little sleepy."
      },
      exprNormal: { ja: "通常", en: "Default" },
      exprSmile: { ja: "笑顔", en: "Smile" },
      exprOh: { ja: "驚き", en: "Surprised" },
      exprPout: { ja: "むくれ", en: "Pout" },
      outfitDefault: { ja: "通常衣装", en: "Default" },
      outfitNap: { ja: "お昼寝", en: "Nap Pajamas" },
      outfitFormal: { ja: "王都の正装", en: "Royal Gala" },
      outfitHoliday: { ja: "休日の私服", en: "Day-Off Casual" },
      outfitPackTag: { ja: "特別支援パック特典", en: "Special Supporter Pack" },
      portraitAlt: { ja: "受付嬢の立ち絵", en: "Guild Receptionist portrait" },
      dotTitle: { ja: "ドット絵もいます", en: "Pixel Art Sprite" },
      dotHint: {
        ja: "タップすると目を覚まします",
        en: "Tap to wake her up!"
      },
      dotAwake: {
        ja: "「はっ！お、起きてます！」",
        en: "\"Ah! I'm awake!\""
      },
      voiceTitle: {
        ja: "サンプルボイス",
        en: "Voice Samples"
      },
      voiceLangTag: {
        ja: "日本語ボイス",
        en: "Japanese Voice + EN Subtitles"
      },
      outfitNote: {
        ja: "※ 「お昼寝」「王都の正装」「休日の私服」などの限定衣装は、ゲーム内の特別支援パック特典として収録されています。",
        en: "* Exclusive outfits such as Pajamas, Royal Gala Dress, and Day-Off Casual are included in the in-game Special Supporter Pack."
      }
    },

    gallery: {
      kicker: { ja: "SCREENSHOTS", en: "SCREENSHOTS" },
      title: {
        ja: "ゲーム画面＆ストア紹介ビジュアル",
        en: "Screenshots & Store Showcase"
      },
      tabStore: {
        ja: "紹介ビジュアル（ストア画像）",
        en: "Store Showcase"
      },
      tabGame: {
        ja: "実際のゲーム画面",
        en: "Actual In-Game Screens"
      },
      hint: {
        ja: "※ 横にスワイプ、またはタップ／クリックで拡大表示できます。",
        en: "* Swipe horizontally or tap any image to view full size."
      }
    },

    policy: {
      kicker: { ja: "FAIR MONETIZATION", en: "FAIR MONETIZATION" },
      title: {
        ja: "「ガチャを回すより、ゲームを遊ぶほうが楽しい。」",
        en: "Earn your legendary gear. No paid gacha required."
      },
      lead: {
        ja: "強い仲間との出会いも、伝説の装備を手に入れる喜びも、ゲームの中で味わってほしい。『ギルドマスターは眠れない』には、有料のキャラクターガチャや装備ガチャはありません。基本プレイは無料。ゲームを気に入っていただけた方に向けて、便利な機能や受付嬢の限定衣装・ボイスなどを収録した買い切りの支援パックをご用意しています。",
        en: "The thrill of recruiting great allies and finding legendary gear belongs inside the game—not behind a slot machine. Guild Master Can't Sleep has zero paid character or equipment gacha. It is free to play, with optional one-time Supporter Packs for players who want extra convenience and exclusive receptionist outfits & voices."
      },
      p1Title: { ja: "有料ガチャなし", en: "No Paid Gacha" },
      p1Desc: {
        ja: "キャラガチャ・装備ガチャは一切ありません。探索とクラフトで自分の戦力を育てられます。",
        en: "No paid character or gear gacha. Build your roster and arsenal purely through gameplay."
      },
      p2Title: { ja: "基本プレイ無料", en: "Free to Play" },
      p2Desc: {
        ja: "エンディングまで無料でプレイ可能。スタミナ課金や月額サブスクリプションもありません。",
        en: "Play all the way to the endings for free—with no stamina paywalls or subscriptions."
      },
      p3Title: { ja: "任意のリワード広告", en: "Optional Rewarded Ads" },
      p3Desc: {
        ja: "広告視聴はプレイヤーの任意です。強制割り込みに頼らないテンポを大切にしています。",
        en: "Rewarded ads are strictly optional, respecting your pace and immersion."
      },
      p4Title: { ja: "買い切り支援パック", en: "One-Time Supporter Packs" },
      p4Desc: {
        ja: "ゲームを気に入った方向けに、快適機能の解放や受付嬢の限定衣装・ボイスを収録した買い切りパックを用意しています。",
        en: "One-time purchase packs unlock convenience perks plus exclusive receptionist outfits and voice lines."
      },
      priceNote: {
        ja: "日本国内価格の目安：通常支援パック 480円 / 特別支援パック 1,200円 / 差額アップグレード 720円（海外ストアでは現地通貨の価格が適用されます）。",
        en: "Supporter Pack pricing follows your local Google Play store currency (Japan domestic reference: Standard ¥480 / Special ¥1,200 / Upgrade ¥720)."
      }
    },

    download: {
      kicker: { ja: "PLAY ON ANDROID", en: "PLAY ON ANDROID" },
      titleSoon: {
        ja: "Google Play にて配信準備中",
        en: "Coming Soon to Google Play"
      },
      titlePrereg: {
        ja: "Google Playで事前登録受付中！",
        en: "Pre-registration is now open on Google Play!"
      },
      titleReleased: {
        ja: "今すぐギルドの灯りをともそう",
        en: "Light the Guild Lantern Tonight"
      },
      descSoon: {
        ja: "現在リリースに向けて最終調整を進めています。公開後はこのページから直接 Google Play へアクセスできるようになります。",
        en: "We're putting the finishing touches on the release. Once live, you'll be able to jump straight to Google Play from here."
      },
      descPrereg: {
        ja: "Android版の事前登録を受付中です。Google Playで登録すると配信開始時に通知が届きます。第1章まで遊べるブラウザ無料体験版も公開中です。",
        en: "Pre-registration for Android is now open on Google Play. You can also try Chapter 1 right in your browser with our free demo."
      },
      descReleased: {
        ja: "基本プレイ無料・有料ガチャなし・シングルプレイ。今すぐダウンロードして、破産寸前のギルドを立て直しましょう。",
        en: "Free to play, no paid gacha, single-player. Download now on Android and take over the guild."
      }
    },

    studio: {
      kicker: { ja: "ABOUT THE STUDIO", en: "ABOUT THE STUDIO" },
      title: {
        ja: "「時計を忘れて、もう一日だけ。」",
        en: "\"Forget the clock—just one more day.\""
      },
      desc: {
        ja: "子どもの頃、眠る時間を忘れてゲームに夢中になった夜。そんな時間を、もう一度。Atelier Yofukashiは、じっくり考え、試行錯誤し、自分だけの物語を作り上げるゲームを制作する、日本の個人開発インディーゲームスタジオです。",
        en: "Remember staying up way past bedtime, completely absorbed in a game? Atelier Yofukashi is a solo Japanese indie studio crafting thoughtful, slow-burn strategy RPGs designed to bring back that feeling."
      },
      worksTitle: {
        ja: "制作タイトル",
        en: "Studio Titles"
      },
      workCta: {
        ja: "作品ページを見る",
        en: "View Game Page"
      }
    },

    support: {
      kicker: { ja: "SUPPORT & LINKS", en: "SUPPORT & LINKS" },
      title: {
        ja: "お問い合わせ・ポリシー・公式SNS",
        en: "Support, Policies & Links"
      },
      contactTitle: {
        ja: "お問い合わせ・不具合報告",
        en: "Contact & Bug Reports"
      },
      contactDesc: {
        ja: "ゲームの不具合報告、ご意見・ご要望は専用サポートフォームまたはメールにて受け付けています。",
        en: "Send bug reports, feedback, or inquiries via our support form or email:"
      },
      openSupportForm: {
        ja: "サポートフォームを開く",
        en: "Open Support Form"
      },
      docsTitle: {
        ja: "ポリシー・公式アカウント",
        en: "Policies & Official Channels"
      },
      pressKit: {
        ja: "プレスキット（メディア向け）",
        en: "Press Kit"
      }
    }
  };

  function getByPath(path) {
    var parts = path.split(".");
    var cur = TRANSLATIONS;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return null;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function getQueryLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get("lang") || "").trim().toLowerCase();
      if (q === "ja" || q === "en") return q;
    } catch (e) {}
    return null;
  }

  function getSavedLang() {
    try {
      var saved = (localStorage.getItem(STORAGE_KEY) || "").trim().toLowerCase();
      if (saved === "ja" || saved === "en") return saved;
    } catch (e) {}
    return null;
  }

  function detectInitialLang() {
    var q = getQueryLang();
    if (q) return q;
    if (window.location.pathname.indexOf("/en/") === 0 || window.location.pathname === "/en") {
      return "en";
    }
    var saved = getSavedLang();
    if (saved) return saved;
    var navLang = (
      navigator.language ||
      (navigator.languages && navigator.languages[0]) ||
      ""
    ).toLowerCase();
    return navLang.indexOf("ja") === 0 ? "ja" : "en";
  }

  function applyTranslations(lang, persist, isUserAction) {
    var safeLang = lang === "en" ? "en" : "ja";

    document.documentElement.lang = safeLang;
    document.documentElement.setAttribute("data-lang", safeLang);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", safeLang);
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      } catch (e) {}
    }

    var pageKey = document.body.getAttribute("data-i18n-page");
    if (pageKey && TRANSLATIONS.meta[pageKey]) {
      var meta = TRANSLATIONS.meta[pageKey];
      if (meta.title && meta.title[safeLang]) {
        document.title = meta.title[safeLang];
        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute("content", meta.title[safeLang]);
        var twTitle = document.querySelector('meta[name="twitter:title"]');
        if (twTitle) twTitle.setAttribute("content", meta.title[safeLang]);
      }
      if (meta.description && meta.description[safeLang]) {
        var descEl = document.querySelector('meta[name="description"]');
        if (descEl) descEl.setAttribute("content", meta.description[safeLang]);
        var ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute("content", meta.description[safeLang]);
        var twDesc = document.querySelector('meta[name="twitter:description"]');
        if (twDesc) twDesc.setAttribute("content", meta.description[safeLang]);
      }
      if (meta.ogImage && meta.ogImage[safeLang]) {
        var ogImg = document.querySelector('meta[property="og:image"]');
        if (ogImg) ogImg.setAttribute("content", meta.ogImage[safeLang]);
        var twImg = document.querySelector('meta[name="twitter:image"]');
        if (twImg) twImg.setAttribute("content", meta.ogImage[safeLang]);
      }
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var entry = getByPath(el.getAttribute("data-i18n"));
      if (entry && entry[safeLang] !== undefined) {
        el.textContent = entry[safeLang];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var entry = getByPath(el.getAttribute("data-i18n-html"));
      if (entry && entry[safeLang] !== undefined) {
        el.innerHTML = entry[safeLang];
      }
    });

    var attrMap = {
      "data-i18n-alt": "alt",
      "data-i18n-aria-label": "aria-label",
      "data-i18n-href": "href"
    };
    Object.keys(attrMap).forEach(function (dataAttr) {
      var targetAttr = attrMap[dataAttr];
      document.querySelectorAll("[" + dataAttr + "]").forEach(function (el) {
        var entry = getByPath(el.getAttribute(dataAttr));
        if (entry && entry[safeLang] !== undefined) {
          el.setAttribute(targetAttr, entry[safeLang]);
        }
      });
    });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var isMatch = btn.getAttribute("data-lang-btn") === safeLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    window.dispatchEvent(
      new CustomEvent("atelier:langchange", { detail: { lang: safeLang } })
    );

    if (isUserAction && typeof global.atelierTrack === "function") {
      global.atelierTrack("language_switch", { ui_language: safeLang });
    }
  }

  function init() {
    var initialLang = detectInitialLang();
    applyTranslations(initialLang, false, false);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang-btn");
        applyTranslations(nextLang, true, true);
      });
    });
  }

  global.atelierGetLang = function () {
    return document.documentElement.lang === "en" ? "en" : "ja";
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
