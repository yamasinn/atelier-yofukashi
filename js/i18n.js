/**
 * Atelier Yofukashi - Lightweight Client-Side i18n (ja / en)
 *
 * 翻訳文言を微調整したい場合は、このファイル内の `TRANSLATIONS` オブジェクトを編集してください。
 * Priority:
 *   1. URL query param (?lang=en or ?lang=ja)
 *   2. localStorage saved preference ("atelier_yofukashi_lang")
 *   3. Browser language (navigator.language starting with "ja" -> "ja", otherwise "en")
 */
(function () {
  "use strict";

  var STORAGE_KEY = "atelier_yofukashi_lang";

  var TRANSLATIONS = {
    meta: {
      home: {
        title: {
          ja: "Atelier Yofukashi | Indie Game Studio",
          en: "Atelier Yofukashi | Indie Game Studio"
        },
        description: {
          ja: "夜更かししたくなる、じっくり遊べるシミュレーションとRPGを。個人開発インディーゲームスタジオ「Atelier Yofukashi」および『ギルドマスターは眠れない』公式サイト。",
          en: "Atelier Yofukashi is a solo indie game studio crafting deep, cozy strategy RPGs and simulations. Official site for Guild Master Can't Sleep."
        }
      },
      sleeplessGuild: {
        title: {
          ja: "ギルドマスターは眠れない | Atelier Yofukashi",
          en: "Guild Master Can't Sleep | Atelier Yofukashi"
        },
        description: {
          ja: "日次進行型ギルド経営シミュレーションRPG『ギルドマスターは眠れない』公式サイト。編成・自律出撃・スキルひらめき・技術研究・5大派閥・3ルートエンディング搭載。",
          en: "Official site for Guild Master Can't Sleep, a day-by-day guild management sim RPG featuring strike teams, autonomous expeditions, skill sparks, tech trees, 5 factions, and 3 endings."
        }
      }
    },

    common: {
      privacyPolicy: {
        ja: "プライバシーポリシー",
        en: "Privacy Policy"
      },
      privacyHref: {
        ja: "/sleepless-guild/privacy/",
        en: "/sleepless-guild/privacy/#en"
      },
      contact: {
        ja: "お問い合わせ",
        en: "Contact"
      },
      close: {
        ja: "閉じる",
        en: "Close"
      },
      gameTitle: {
        ja: "ギルドマスターは眠れない",
        en: "Guild Master Can't Sleep"
      },
      gameIconAlt: {
        ja: "ギルドマスターは眠れない アプリアイコン",
        en: "Guild Master Can't Sleep app icon"
      },
      receptionistAlt: {
        ja: "ギルドの受付嬢",
        en: "Guild Receptionist"
      },
      ss1Caption: {
        ja: "ランタンが灯るタイトル画面",
        en: "Lantern-lit Title Screen"
      },
      ss1Label: {
        ja: "タイトル画面",
        en: "Title Screen"
      },
      ss1Alt: {
        ja: "タイトル画面のスクリーンショット",
        en: "Title screen screenshot"
      },
      ss2Caption: {
        ja: "拠点ホーム：経営サマリーと日報",
        en: "Guild HQ: Daily Summary & Report"
      },
      ss2Label: {
        ja: "拠点ホーム",
        en: "Guild HQ"
      },
      ss2Alt: {
        ja: "拠点ホーム画面のスクリーンショット",
        en: "Guild HQ screenshot"
      },
      ss3Caption: {
        ja: "派遣タブ：ワールドマップ＆パーティ編成",
        en: "Dispatch: World Map & Party Setup"
      },
      ss3Alt: {
        ja: "派遣・ワールドマップ画面のスクリーンショット",
        en: "World map dispatch screenshot"
      },
      ss4Caption: {
        ja: "クラン：育成・装備・系統共鳴",
        en: "Roster: Growth, Gear & Synergies"
      },
      ss4Label: {
        ja: "メンバー育成",
        en: "Roster & Builds"
      },
      ss4Alt: {
        ja: "クラン・メンバー詳細画面のスクリーンショット",
        en: "Roster and character detail screenshot"
      },
      ss5Caption: {
        ja: "工房・研究：装備クラフトと技術ツリー",
        en: "Workshop & Lab: Crafting & Tech Tree"
      },
      ss5Alt: {
        ja: "工房・クラフト画面のスクリーンショット",
        en: "Workshop and crafting screenshot"
      }
    },

    home: {
      navAria: {
        ja: "メインナビゲーション",
        en: "Main navigation"
      },
      navGame: {
        ja: "作品紹介",
        en: "Featured Game"
      },
      navFeatures: {
        ja: "特徴",
        en: "Features"
      },
      navGallery: {
        ja: "画面紹介",
        en: "Screenshots"
      },
      navSupport: {
        ja: "サポート",
        en: "Support"
      },
      logoAlt: {
        ja: "Atelier Yofukashi ロゴ",
        en: "Atelier Yofukashi logo"
      },
      heroCatch: {
        ja: "夜更かししたくなる、じっくり遊べるシミュレーションとRPGを。",
        en: "Deep, slow-burn sims & RPGs worth staying up late for."
      },
      heroLead: {
        ja: "時計を忘れて、もう一日だけ。<br>ランプの灯りの下で、自分だけの戦略と物語を少しずつ育てていく個人開発インディーゲームスタジオです。",
        en: "Forget the clock—just one more day.<br>A solo indie studio crafting thoughtful strategy and character-driven stories to savor under warm lamplight."
      },
      heroCtaGame: {
        ja: "『ギルドマスターは眠れない』特設ページへ",
        en: "Explore Guild Master Can't Sleep"
      },
      heroCtaSupport: {
        ja: "お問い合わせ・ポリシー",
        en: "Contact & Policy"
      },
      platformNote: {
        ja: "Android / Web 対応予定",
        en: "Coming to Android & Web"
      },
      badge1: {
        ja: "ギルド経営シミュレーションRPG",
        en: "Guild Management Sim RPG"
      },
      badge2: {
        ja: "日次進行・ソロじっくりプレイ",
        en: "Day-by-Day • Solo Play"
      },
      badge3: {
        ja: "3ルートED＋エンドレス対応",
        en: "3 Endings + Endless Mode"
      },
      gameQuote: {
        ja: "夜更けのギルド執務室。ランプの光に照らされた机には、今日も新たな依頼書と冒険者たちの報告書が積み上がる。<br>あなたは新米ギルドマスターとなり、個性も性格もバラバラな仲間たちを導き、街に迫る危機と栄光の物語を紡いでいく――。",
        en: "Late-night candlelight in the guild office. Fresh quests and expedition logs pile up on your desk.<br>Step into the boots of a rookie Guild Master, rally a quirky roster of adventurers, and steer your guild through looming crises toward glory."
      },
      gameDesc: {
        ja: "特命部隊の編成・派遣から、拠点の工房クラフト、技術研究、5大派閥との折衝、そして性格の異なる冒険者たちのケアまで。「次の日へ進む」たびにドラマと成長が積み重なる、クラシカルで温かみのある経営×育成RPGです。",
        en: "From assembling elite strike teams and running your workshop to researching guild tech, balancing five rival factions, and caring for eccentric adventurers—every \"Next Day\" brings new drama, steady growth, and classic tactical warmth."
      },
      gameCtaDetail: {
        ja: "特設ページ・スクリーンショットを見る",
        en: "View Game Details & Screenshots"
      },
      featuresTitle: {
        ja: "眠れなくなる4つの魅力",
        en: "4 Reasons You'll Lose Track of Time"
      },
      featuresLead: {
        ja: "忙しい操作やアクションは不要。1日ごとの采配をじっくり組み立てて、自分のペースでギルドを育て上げましょう。",
        en: "No twitch reflexes required. Plan each day at your own pace and watch your guild thrive."
      },
      f1Title: {
        ja: "特命派遣 × 自律出撃のハイブリッド運営",
        en: "Manual Strike Teams × Autonomous Guildmates"
      },
      f1Desc: {
        ja: "ここぞという依頼や強敵エリアには「特命部隊」を編成して直接指揮。待機メンバーも受付嬢の方針や性格に応じて自律出撃や拠点業務をこなし、生きたギルドが動きます。",
        en: "Hand-pick your Strike Team for tough bosses and key quests. Meanwhile, idle members automatically take on patrols, crafting, research, or guard duty based on your Receptionist's policy and their own personalities."
      },
      f2Title: {
        ja: "裏オートバトルと「スキルひらめき」",
        en: "Tactical Auto-Battles & Skill Sparks"
      },
      f2Desc: {
        ja: "遠征先での戦闘はターン制の裏オートバトルで進行し、詳細な戦況ログを確認可能。実戦や拠点作業の中でパッシブスキルをひらめき、性格との「系統共鳴」で唯一無二のエースへ育ちます。",
        en: "Expeditions play out in turn-based auto-battles with full combat logs. Adventurers spark new passive skills through combat and daily chores, unlocking Trait Synergies that turn misfits into irreplaceable aces."
      },
      f3Title: {
        ja: "素材採取・工房クラフト・DAG技術研究",
        en: "Gathering, Workshop Crafting & Tech Tree"
      },
      f3Desc: {
        ja: "森・鉱山・海から持ち帰った素材で、条件付きOPが宿る武器や霊薬を製作。調査研究で貯めた知恵Ptを使い、ツリー型の「ギルドの知恵袋」を解き明かすほど経営も戦闘も有利になります。",
        en: "Forge weapons and brew elixirs with conditional affixes from forest, mine, and coastal loot. Spend Research Points on the branching Guild Wisdom tree to boost exploration, combat, and economy."
      },
      f4Title: {
        ja: "5大派閥・大型クライシス・3ルートED",
        en: "5 Factions, Major Crises & 3 Endings"
      },
      f4Desc: {
        ja: "守備隊や商業ギルドなど5つの派閥との関係と街の治安を管理しながら、全3章の「大型クライシス」に挑め。戦闘・商業・叡智の3ルートエンディングと、クリア後のエンドレスやり込みにも対応。",
        en: "Juggle city security and your standing with 5 rival factions across a 3-chapter Major Crisis. Reach Combat, Commerce, or Wisdom endings—then keep building in Endless Mode."
      },
      galleryTitle: {
        ja: "ギルドの雰囲気と画面紹介",
        en: "Inside the Guild & Screenshots"
      },
      navigatorSpeaker: {
        ja: "ギルドの案内役・受付嬢",
        en: "Your Guide — Guild Receptionist"
      },
      navigatorLine: {
        ja: "「マスター、今日もお疲れさまです！ 依頼の仕分けも、冒険者さんたちの機嫌取りも、私にお任せください。さあ、明日はどのエリアへ送り出しましょうか？」",
        en: "\"Welcome back, Master! Leave the quest sorting and keeping our adventurers in high spirits to me. Now, where shall we send them tomorrow?\""
      },
      ss3Label: {
        ja: "ワールドマップ派遣",
        en: "World Map"
      },
      ss5Label: {
        ja: "工房・クラフト",
        en: "Workshop & Craft"
      },
      shotHint: {
        ja: "※ 各スクリーンショットをタップ／クリックすると拡大表示できます。",
        en: "* Click or tap any screenshot to enlarge."
      },
      supportTitle: {
        ja: "スタジオ案内・お問い合わせ",
        en: "Studio & Support"
      },
      aboutTitle: {
        ja: "Atelier Yofukashi について",
        en: "About Atelier Yofukashi"
      },
      aboutDesc: {
        ja: "「夜更かししてでも少しずつ進めたくなるゲーム」をテーマに、手触りのよい数値設計と温かみのあるクラシカルなUIを大切にして個人開発を行っています。",
        en: "Atelier Yofukashi is a solo indie studio dedicated to crafting \"just-one-more-day\" games—combining satisfying number-crunching with warm, classic UI."
      },
      contactTitle: {
        ja: "お問い合わせ・不具合報告",
        en: "Contact & Bug Reports"
      },
      contactDesc: {
        ja: "アプリの不具合報告、ご意見・ご要望、その他のお問い合わせは以下のメールアドレスまでご連絡ください。",
        en: "For bug reports, feedback, or general inquiries, feel free to reach out via email:"
      },
      checkPrivacy: {
        ja: "プライバシーポリシーを確認する",
        en: "Read Privacy Policy"
      },
      footerTop: {
        ja: "トップへ",
        en: "Back to Top"
      }
    },

    sleeplessGuild: {
      navAria: {
        ja: "ページ内ナビゲーション",
        en: "Page navigation"
      },
      navStory: {
        ja: "世界観",
        en: "Story"
      },
      navFeatures: {
        ja: "システム",
        en: "Systems"
      },
      navVisuals: {
        ja: "画面・ドット絵",
        en: "Visuals"
      },
      navStatus: {
        ja: "開発状況",
        en: "Status"
      },
      heroSub: {
        ja: "ランプの灯りの下で、もう一日だけ。<br>個性豊かな冒険者たちの編成・自律出撃・育成・工房クラフト・派閥交渉を采配し、迫りくる危機と3つの結末に挑む、日次進行型ギルド経営シミュレーションRPG。",
        en: "Just one more day under the lamplight.<br>A day-by-day guild management sim RPG where you assemble squads, guide autonomous expeditions, craft gear, and navigate faction politics across 3 endings."
      },
      badge1: {
        ja: "日次進行シミュレーションRPG",
        en: "Day-by-Day Sim RPG"
      },
      badge2: {
        ja: "Android / ブラウザ対応予定",
        en: "Coming to Android & Web"
      },
      badge3: {
        ja: "ソロ専用・じっくりやり込み",
        en: "Solo • Deep Progression"
      },
      playComingSoon: {
        ja: "Google Play 公開準備中",
        en: "Google Play — Coming Soon"
      },
      ctaVisuals: {
        ja: "画面・アートを見る",
        en: "Screenshots & Pixel Art"
      },
      storyTitle: {
        ja: "眠れない夜のギルド執務室から",
        en: "From a Sleepless Guild Office"
      },
      storyQuote: {
        ja: "夜更けのカウンターに積まれた依頼書と、遠征から届いたばかりの報告書。<br>「マスター、明日はどの森へ送り出しましょうか？ ――もちろん、お夜食の用意もできていますよ！」",
        en: "Quests stacked high on the midnight counter, and fresh expedition reports just off the road.<br>\"Master, which forest shall we send them to tomorrow? —And yes, I've already prepared a midnight snack!\""
      },
      storyDesc: {
        ja: "あなたは新米ギルドマスターとなり、性格も得意分野も異なる冒険者たちを雇い入れます。危険な森や古代遺跡への派遣、装備の鍛造、街の5大派閥との関係調整を1日単位で積み重ね、やがて王都を揺るがす全3章の「大型クライシス」へ立ち向かうことになります。",
        en: "As a rookie Guild Master, you'll recruit adventurers with distinct traits and specialties. Day by day, you'll dispatch expeditions into perilous woods and ancient ruins, forge gear, and manage relations with the city's 5 major factions—leading up to a 3-chapter Major Crisis that shakes the capital."
      },
      featuresTitle: {
        ja: "じっくり夜更かししたくなる4つの軸",
        en: "4 Pillars of Late-Night Strategy"
      },
      f1Title: {
        ja: "特命部隊の指揮 × 受付嬢の自律出撃",
        en: "Strike Team Command × Receptionist Autonomy"
      },
      f1Desc: {
        ja: "重要な依頼や強敵エリアには「特命部隊」を手動編成して出撃。拠点に残ったメンバーも、受付嬢の3方針や各自の性格に応じて自律出撃・クラフト・調査研究・警備をこなします。",
        en: "Manually assemble Strike Teams for crucial quests and dangerous bosses. Meanwhile, members left at HQ follow your Receptionist's 3 policies and their own traits to patrol, craft, research, or stand guard."
      },
      f2Title: {
        ja: "性格・スキルひらめき・系統共鳴",
        en: "Personalities, Skill Sparks & Trait Synergies"
      },
      f2Desc: {
        ja: "遠征先ではターン制の裏オートバトルを展開。戦いや日々の作業の中でパッシブスキルを「ひらめき」、性格とスキルの組み合わせで発動する「系統共鳴」と上位職への転職でエースを育てます。",
        en: "Expeditions resolve via turn-based auto-battles. Adventurers spark passive skills during combat and daily tasks—combine them with personalities to trigger Trait Synergies and promote heroes into advanced classes."
      },
      f3Title: {
        ja: "素材採取・工房クラフト・DAG技術研究",
        en: "Gathering, Workshop Crafting & Tech Tree"
      },
      f3Desc: {
        ja: "9つの探索エリアで得た素材から、条件付きOPが宿る武器・防具・霊薬を製造。研究ポイントでツリー型「ギルドの知恵袋」を解放すると、探索効率から戦闘・経済までギルド全体が強化されます。",
        en: "Turn loot from 9 exploration zones into weapons, armor, and elixirs with conditional affixes. Spend Research Points on the branching Guild Wisdom tree to upgrade exploration, combat, and economy."
      },
      f4Title: {
        ja: "5大派閥とクライシス・3ルート＆エンドレス",
        en: "5 Factions, Crises, 3 Endings & Endless"
      },
      f4Desc: {
        ja: "守備隊・商業ギルド・黒帆商会など5派閥の友好度と街の治安を管理しながら、全3章の「大型クライシス」を攻略。戦闘・商業・叡智の3ルートエンディングに加え、クリア後のエンドレス継続にも対応しています。",
        en: "Balance city security and reputation with 5 factions—from the City Guard to the Black Sail Syndicate—as you tackle the 3-chapter Major Crisis. Unlock Combat, Commerce, or Wisdom endings, then continue in Endless Mode."
      },
      visualsTitle: {
        ja: "ゲーム画面・ドット絵アート展示",
        en: "Screenshots & Pixel Art"
      },
      ss3Label: {
        ja: "ワールドマップ",
        en: "World Map"
      },
      ss5Label: {
        ja: "工房クラフト",
        en: "Workshop & Craft"
      },
      pixelTitle: {
        ja: "拠点で動くドット絵キャラクターたち",
        en: "Animated Pixel Art at Your Guild HQ"
      },
      pixelIdleAlt: {
        ja: "受付嬢ドット絵 待機",
        en: "Receptionist pixel sprite (Idle)"
      },
      pixelIdleLabel: {
        ja: "受付嬢（めもめも）",
        en: "Receptionist (Taking Notes)"
      },
      pixelIdleSub: {
        ja: "日々の報告書を整理中",
        en: "Sorting daily reports"
      },
      pixelSweepAlt: {
        ja: "受付嬢ドット絵 お掃除",
        en: "Receptionist pixel sprite (Sweeping)"
      },
      pixelSweepLabel: {
        ja: "受付嬢（お掃除）",
        en: "Receptionist (Sweeping)"
      },
      pixelSweepSub: {
        ja: "カウンター周りを清掃",
        en: "Tidying up the counter"
      },
      pixelSleepAlt: {
        ja: "受付嬢ドット絵 居眠り",
        en: "Receptionist pixel sprite (Dozing Off)"
      },
      pixelSleepLabel: {
        ja: "受付嬢（うとうと）",
        en: "Receptionist (Dozing Off)"
      },
      pixelSleepSub: {
        ja: "夜更かししすぎて居眠り",
        en: "Stayed up a bit too late"
      },
      pixelOwlAlt: {
        ja: "フクロウ郵便屋さん ドット絵",
        en: "Owl Postman pixel sprite"
      },
      pixelOwlLabel: {
        ja: "フクロウ郵便屋さん",
        en: "Owl Postman"
      },
      pixelOwlSub: {
        ja: "お知らせや特典をお届け",
        en: "Delivering news & rewards"
      },
      statusTitle: {
        ja: "開発状況・各種リンク・お問い合わせ",
        en: "Development Status, Links & Support"
      },
      infoTitle: {
        ja: "作品情報・開発状況",
        en: "Game Info & Status"
      },
      specTitleLabel: {
        ja: "タイトル",
        en: "Title"
      },
      specGenreLabel: {
        ja: "ジャンル",
        en: "Genre"
      },
      specGenreVal: {
        ja: "ギルド経営シミュレーションRPG",
        en: "Guild Management Sim RPG"
      },
      specPlatformLabel: {
        ja: "対応予定",
        en: "Platforms"
      },
      specPlatformVal: {
        ja: "Android（Google Play） / Web",
        en: "Android (Google Play) / Web"
      },
      specStateLabel: {
        ja: "開発状況",
        en: "Status"
      },
      specStateVal: {
        ja: "リリース準備・事前登録展開中",
        en: "In Development / Pre-release"
      },
      xComingSoon: {
        ja: "公式 X（準備中）",
        en: "Official X (Coming Soon)"
      },
      contactTitle: {
        ja: "お問い合わせ・不具合報告",
        en: "Contact & Bug Reports"
      },
      contactDesc: {
        ja: "ご意見・ご要望・不具合のご報告、メディア掲載等に関するお問い合わせは、以下のメールアドレスまでご連絡ください。",
        en: "For feedback, bug reports, or press inquiries, please reach out via email:"
      },
      backHome: {
        ja: "Atelier Yofukashi トップへ戻る",
        en: "Back to Atelier Yofukashi"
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
    // 1. URL query parameter (?lang=en or ?lang=ja)
    var q = getQueryLang();
    if (q) return q;

    // 2. localStorage saved preference
    var saved = getSavedLang();
    if (saved) return saved;

    // 3. Browser language (starts with "ja" -> "ja", otherwise "en")
    var navLang = (
      navigator.language ||
      (navigator.languages && navigator.languages[0]) ||
      ""
    ).toLowerCase();
    return navLang.indexOf("ja") === 0 ? "ja" : "en";
  }

  function applyTranslations(lang, persist) {
    var safeLang = lang === "en" ? "en" : "ja";

    document.documentElement.lang = safeLang;
    document.documentElement.setAttribute("data-lang", safeLang);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, safeLang);
      } catch (e) {}

      // Keep ?lang= in sync if the user arrived with an explicit query param
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", safeLang);
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      } catch (e) {}
    }

    // Update <title> and meta descriptions
    var pageKey = document.body.getAttribute("data-i18n-page");
    if (pageKey && TRANSLATIONS.meta[pageKey]) {
      var meta = TRANSLATIONS.meta[pageKey];
      if (meta.title && meta.title[safeLang]) {
        document.title = meta.title[safeLang];
        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute("content", meta.title[safeLang]);
      }
      if (meta.description && meta.description[safeLang]) {
        var descEl = document.querySelector('meta[name="description"]');
        if (descEl) descEl.setAttribute("content", meta.description[safeLang]);
        var ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute("content", meta.description[safeLang]);
      }
    }

    // Plain text nodes
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var entry = getByPath(el.getAttribute("data-i18n"));
      if (entry && entry[safeLang] !== undefined) {
        el.textContent = entry[safeLang];
      }
    });

    // HTML nodes (for strings with <br>)
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var entry = getByPath(el.getAttribute("data-i18n-html"));
      if (entry && entry[safeLang] !== undefined) {
        el.innerHTML = entry[safeLang];
      }
    });

    // Attribute updates
    var attrMap = {
      "data-i18n-alt": "alt",
      "data-i18n-caption": "data-caption",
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

    // Update toggle button states
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var isMatch = btn.getAttribute("data-lang-btn") === safeLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  function init() {
    var initialLang = detectInitialLang();
    applyTranslations(initialLang, false);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang-btn");
        applyTranslations(nextLang, true);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
