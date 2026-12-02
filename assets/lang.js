/* ==========================================================================
   THE FAMILY CODE — language engine
   20 world languages + 30 Indian languages = 50
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ data */

  const LANGUAGES = [

    /* ------------------------------ WORLD (20) ------------------------------ */
    {
      code: "en", native: "English", name: "English", group: "world",
      quotes: [
        "Everything's for the family, family comes first.",
        "Don't trust miracles, trust me.",
        "Appreciate tonight, daylight."
      ]
    },
    {
      code: "es", native: "Español", name: "Spanish", group: "world",
      quotes: [
        "Todo es por la familia, la familia primero.",
        "No confíes en los milagros, confía en mí.",
        "Valora esta noche, mañana amanece."
      ]
    },
    {
      code: "fr", native: "Français", name: "French", group: "world",
      quotes: [
        "Tout est pour la famille, la famille d'abord.",
        "Ne crois pas aux miracles, crois en moi.",
        "Savoure cette nuit, demain le jour se lève."
      ]
    },
    {
      code: "de", native: "Deutsch", name: "German", group: "world",
      quotes: [
        "Alles für die Familie, die Familie zuerst.",
        "Vertrau nicht auf Wunder, vertrau mir.",
        "Schätze diese Nacht, morgen wird es hell."
      ]
    },
    {
      code: "it", native: "Italiano", name: "Italian", group: "world",
      quotes: [
        "Tutto è per la famiglia, la famiglia prima.",
        "Non fidarti dei miracoli, fida di me.",
        "Assapora questa notte, domani è giorno."
      ]
    },
    {
      code: "pt", native: "Português", name: "Portuguese", group: "world",
      quotes: [
        "Tudo é pela família, a família em primeiro lugar.",
        "Não confie em milagres, confie em mim.",
        "Valorize esta noite, amanhã é dia."
      ]
    },
    {
      code: "ru", native: "Русский", name: "Russian", group: "world",
      quotes: [
        "Всё ради семьи, семья — прежде всего.",
        "Не верь в чудеса, верь мне.",
        "Цени эту ночь, завтра рассвет."
      ]
    },
    {
      code: "ja", native: "日本語", name: "Japanese", group: "world",
      quotes: [
        "すべては家族のために、家族が第一。",
        "奇跡を信じるな、俺を信じろ。",
        "今夜を大切に、明日は光。"
      ]
    },
    {
      code: "ko", native: "한국어", name: "Korean", group: "world",
      quotes: [
        "모든 것은 가족을 위해, 가족이 먼저다.",
        "기적을 믿지 마, 나를 믿어.",
        "오늘 밤을 소중히, 내일은 빛."
      ]
    },
    {
      code: "zh", native: "中文", name: "Chinese", group: "world",
      quotes: [
        "一切都为了家，家人最重要。",
        "别信奇迹，信我。",
        "珍惜今夜，明日有光。"
      ]
    },
    {
      code: "ar", native: "العربية", name: "Arabic", group: "world",
      quotes: [
        "كل شيء من أجل العائلة، العائلة أولاً.",
        "لا تثق بالمعجزات، ثق بي.",
        "قدّر هذه الليلة، غداً ضوء النهار."
      ]
    },
    {
      code: "tr", native: "Türkçe", name: "Turkish", group: "world",
      quotes: [
        "Her şey aile için, aile her şeyden önce.",
        "Mucizelere güvenme, bana güven.",
        "Bu geceyi takdir et, yarın gün doğar."
      ]
    },
    {
      code: "nl", native: "Nederlands", name: "Dutch", group: "world",
      quotes: [
        "Alles is voor de familie, familie gaat voor.",
        "Vertrouw niet op wonderen, vertrouw mij.",
        "Waardeer deze nacht, morgen is er licht."
      ]
    },
    {
      code: "sv", native: "Svenska", name: "Swedish", group: "world",
      quotes: [
        "Allt är för familjen, familjen först.",
        "Tro inte på mirakel, tro på mig.",
        "Uppskatta denna natt, i morgon gryr dagen."
      ]
    },
    {
      code: "pl", native: "Polski", name: "Polish", group: "world",
      quotes: [
        "Wszystko dla rodziny, rodzina przede wszystkim.",
        "Nie wierz w cuda, wierz mnie.",
        "Doceniaj tę noc, jutro światło dnia."
      ]
    },
    {
      code: "id", native: "Bahasa Indonesia", name: "Indonesian", group: "world",
      quotes: [
        "Semua untuk keluarga, keluarga yang utama.",
        "Jangan percaya keajaiban, percayalah padaku.",
        "Hargai malam ini, esok ada cahaya."
      ]
    },
    {
      code: "th", native: "ไทย", name: "Thai", group: "world",
      quotes: [
        "ทุกอย่างเพื่อครอบครัว ครอบครัวมาก่อน",
        "อย่าเชื่อปาฏิหาริย์ จงเชื่อฉัน",
        "เห็นคุณค่าคืนนี้ พรุ่งนี้มีแสง"
      ]
    },
    {
      code: "vi", native: "Tiếng Việt", name: "Vietnamese", group: "world",
      quotes: [
        "Mọi thứ là vì gia đình, gia đình là trên hết.",
        "Đừng tin vào phép màu, hãy tin tôi.",
        "Trân trọng đêm nay, ngày mai sẽ có ánh sáng."
      ]
    },
    {
      code: "el", native: "Ελληνικά", name: "Greek", group: "world",
      quotes: [
        "Όλα είναι για την οικογένεια, η οικογένεια πρώτα.",
        "Μην πιστεύεις στα θαύματα, πίστεψέ με.",
        "Εκτίμησε τη νύχτα, αύριο είναι φως."
      ]
    },
    {
      code: "he", native: "עברית", name: "Hebrew", group: "world",
      quotes: [
        "הכל בשביל המשפחה, המשפחה קודם.",
        "אל תאמין בנסים, תאמין בי.",
        "תעריך את הלילה, מחר אור."
      ]
    },

    /* ------------------------------ INDIA (30) ------------------------------ */
    {
      code: "hi", native: "हिन्दी", name: "Hindi", group: "india",
      quotes: [
        "सब कुछ परिवार के लिए है, परिवार सबसे पहले।",
        "चमत्कारों पर भरोसा मत करो, मुझ पर भरोसा करो।",
        "आज की रात की कदर करो, कल उजाला है।"
      ]
    },
    {
      code: "hi-en", native: "Hinglish", name: "Hinglish", group: "india",
      quotes: [
        "Sab kuch family ke liye hai, family sabse pehle.",
        "Chamatkaar pe bharosa mat kar, mere pe kar.",
        "Aaj ki raat ki kadar kar, kal ujaala hai."
      ]
    },
    {
      code: "bho", native: "भोजपुरी", name: "Bhojpuri", group: "india",
      quotes: [
        "सब कुछ परिवार खातिर बा, परिवार सबसे पहिले।",
        "चमत्कार पर भरोसा मत कर, हमरा पर कर।",
        "आज के रात के कदर कर, काल्हू उजियारा बा।"
      ]
    },
    {
      code: "bn", native: "বাংলা", name: "Bengali", group: "india",
      quotes: [
        "সবকিছু পরিবারের জন্য, পরিবার সবার আগে।",
        "অলৌকিকতায় বিশ্বাস করো না, আমাকে বিশ্বাস করো।",
        "আজকের রাতটাকে মূল্য দাও, কাল ভোর হবে।"
      ]
    },
    {
      code: "mr", native: "मराठी", name: "Marathi", group: "india",
      quotes: [
        "सगळं कुटुंबासाठी आहे, कुटुंब पहिलं.",
        "चमत्कारांवर विश्वास ठेवू नको, माझ्यावर ठेव.",
        "आजच्या रात्रीची कदर कर, उद्या पहाट आहे."
      ]
    },
    {
      code: "ta", native: "தமிழ்", name: "Tamil", group: "india",
      quotes: [
        "எல்லாமே குடும்பத்திற்கே, குடும்பம்தான் முதலில்.",
        "அற்புதங்களை நம்பாதே, என்னை நம்பு.",
        "இன்றைய இரவை மதிப்பிடு, நாளை விடியல்."
      ]
    },
    {
      code: "te", native: "తెలుగు", name: "Telugu", group: "india",
      quotes: [
        "అంతా కుటుంబం కోసమే, కుటుంబమే మొదట.",
        "అద్భుతాలను నమ్మకు, నన్ను నమ్ము.",
        "ఈ రాత్రిని గౌరవించు, రేపు వెలుగు."
      ]
    },
    {
      code: "kn", native: "ಕನ್ನಡ", name: "Kannada", group: "india",
      quotes: [
        "ಎಲ್ಲವೂ ಕುಟುಂಬಕ್ಕಾಗಿಯೇ, ಕುಟುಂಬವೇ ಮೊದಲು.",
        "ಅದ್ಭುತಗಳನ್ನು ನಂಬಬೇಡ, ನನ್ನನ್ನು ನಂಬು.",
        "ಇಂದಿನ ರಾತ್ರಿಯನ್ನು ಗೌರವಿಸು, ನಾಳೆ ಬೆಳಕು."
      ]
    },
    {
      code: "ml", native: "മലയാളം", name: "Malayalam", group: "india",
      quotes: [
        "എല്ലാം കുടുംബത്തിനുവേണ്ടിയാണ്, കുടുംബം ആദ്യം.",
        "അത്ഭുതങ്ങളെ വിശ്വസിക്കരുത്, എന്നെ വിശ്വസിക്കൂ.",
        "ഇന്നത്തെ രാത്രിയെ വിലമതിക്കൂ, നാളെ പുലരി."
      ]
    },
    {
      code: "gu", native: "ગુજરાતી", name: "Gujarati", group: "india",
      quotes: [
        "બધું પરિવાર માટે છે, પરિવાર પહેલા.",
        "ચમત્કારો પર ભરોસો ન રાખ, મારા પર રાખ.",
        "આજની રાતની કદર કર, કાલે અજવાળું."
      ]
    },
    {
      code: "pa", native: "ਪੰਜਾਬੀ", name: "Punjabi", group: "india",
      quotes: [
        "ਸਭ ਕੁਝ ਪਰਿਵਾਰ ਲਈ ਹੈ, ਪਰਿਵਾਰ ਪਹਿਲਾਂ।",
        "ਚਮਤਕਾਰਾਂ 'ਤੇ ਭਰੋਸਾ ਨਾ ਕਰ, ਮੇਰੇ 'ਤੇ ਕਰ।",
        "ਅੱਜ ਦੀ ਰਾਤ ਦੀ ਕਦਰ ਕਰ, ਕੱਲ੍ਹ ਚਾਨਣ ਹੈ।"
      ]
    },
    {
      code: "or", native: "ଓଡ଼ିଆ", name: "Odia", group: "india",
      quotes: [
        "ସବୁ ପରିବାର ପାଇଁ, ପରିବାର ପ୍ରଥମେ।",
        "ଅଲୌକିକତାରେ ଭରସା କର ନାହିଁ, ମୋତେ ଭରସା କର।",
        "ଆଜି ରାତିର ମୂଲ୍ୟ ବୁଝ, କାଲି ଆଲୋକ।"
      ]
    },
    {
      code: "as", native: "অসমীয়া", name: "Assamese", group: "india",
      quotes: [
        "সকলো পৰিয়ালৰ বাবে, পৰিয়ালেই প্ৰথম।",
        "আচৰিত কথাৰ ওপৰত ভৰসা নকৰিবা, মোৰ ওপৰত কৰা।",
        "আজিৰ ৰাতিৰ মূল্য দিয়া, কালি পোহৰ।"
      ]
    },
    {
      code: "ur", native: "اردو", name: "Urdu", group: "india",
      quotes: [
        "سب کچھ خاندان کے لیے ہے، خاندان سب سے پہلے۔",
        "معجزوں پر بھروسہ نہ کرو، مجھ پر کرو۔",
        "آج کی رات کی قدر کرو، کل روشنی ہے۔"
      ]
    },
    {
      code: "sa", native: "संस्कृतम्", name: "Sanskrit", group: "india",
      quotes: [
        "सर्वं कुटुम्बाय, कुटुम्बः प्रथमः।",
        "अद्भुतानि न विश्वसिहि, मां विश्वसिहि।",
        "अद्य रात्रिं सम्मन्यस्व, श्वः प्रकाशः।"
      ]
    },
    {
      code: "ne", native: "नेपाली", name: "Nepali", group: "india",
      quotes: [
        "सबै परिवारको लागि हो, परिवार पहिले।",
        "चमत्कारमा विश्वास नगर, ममा गर।",
        "आजको रातको कदर गर, भोलि उज्यालो।"
      ]
    },
    {
      code: "kok", native: "कोंकणी", name: "Konkani", group: "india",
      quotes: [
        "सगलें कुटुंबा खातीर आसा, कुटुंब पयलें.",
        "चमत्कारांचेर भावना दवरू नाका, म्हजेर दवरात.",
        "आयज रातीची कदर करात, फाल्यां उजवाड."
      ]
    },
    {
      code: "mai", native: "मैथिली", name: "Maithili", group: "india",
      quotes: [
        "सब किछु परिवारक लेल अछि, परिवार पहिने।",
        "चमत्कार पर भरोसा नहि करू, हमरा पर करू।",
        "आइक रातिक कदर करू, काल्हि उज्जर।"
      ]
    },
    {
      code: "sd", native: "سنڌي", name: "Sindhi", group: "india",
      quotes: [
        "سڀ ڪجهه خاندان لاءِ آهي، خاندان پهريون.",
        "معجزن تي ڀروسو نه ڪر، مون تي ڪر.",
        "اڄ رات جي قدر ڪر، سڀاڻي روشني."
      ]
    },
    {
      code: "ks", native: "کٲشُر", name: "Kashmiri", group: "india", quotes: null
    },
    {
      code: "raj", native: "राजस्थानी", name: "Rajasthani", group: "india",
      quotes: [
        "सगळो परिवार खातिर है, परिवार पैलो।",
        "चमत्कार पै भरोसो मत कर, म्हारै पै कर।",
        "आज रात री कदर कर, कालै उजास।"
      ]
    },
    {
      code: "hr", native: "हरियाणवी", name: "Haryanvi", group: "india",
      quotes: [
        "सब कुछ परिवार के खातिर सै, परिवार पहलम।",
        "चमत्कार पे भरोसा मत कर, म्हारे पे कर।",
        "आज रात की कदर कर, कल उजाला सै।"
      ]
    },
    {
      code: "cg", native: "छत्तीसगढ़ी", name: "Chhattisgarhi", group: "india",
      quotes: [
        "सब कुछ परिवार बर अहे, परिवार पहिली।",
        "चमत्कार मा भरोसा झन कर, मोर मा कर।",
        "आज रात ला मान दे, काल्हे उजियार।"
      ]
    },
    {
      code: "gbm", native: "गढ़वाली", name: "Garhwali", group: "india",
      quotes: [
        "सब कुछ परिवार खुणि च, परिवार पैलु।",
        "चमत्कार पर भरोसु मत कर, म्यर पर कर।",
        "आज रात कि कदर कर, कल उज्याळु।"
      ]
    },
    {
      code: "kfy", native: "कुमाऊँनी", name: "Kumaoni", group: "india",
      quotes: [
        "सब कुछ परिवार खुण छु, परिवार पैल।",
        "चमत्कार पर भरोस मत कर, म्यर पर कर।",
        "आज रात क कदर कर, कल उज्यौल।"
      ]
    },
    {
      code: "doi", native: "डोगरी", name: "Dogri", group: "india",
      quotes: [
        "सब कुछ परिवार लेई ऐ, परिवार पैह्ला।",
        "चमत्कारें उप्पर भरोसा न कर, मेरे उप्पर कर।",
        "अज्ज रात दी कदर कर, कल्ह चानण।"
      ]
    },
    {
      code: "mni", native: "মৈতৈলোন্", name: "Manipuri", group: "india", quotes: null
    },
    {
      code: "sat", native: "ᱥᱟᱱᱛᱟᱲᱤ", name: "Santali", group: "india", quotes: null
    },
    {
      code: "tcy", native: "ತುಳು", name: "Tulu", group: "india", quotes: null
    },
    {
      code: "anp", native: "अंगिका", name: "Angika (Bihari)", group: "india",
      quotes: [
        "सब कुछ परिवार लेल अछि, परिवार पहिने।",
        "चमत्कार पर भरोसा नहि करू, हमरा पर करू।",
        "आइक रातिक कदर करू, काल्हि उज्जर।"
      ]
    }
  ];

  const DEFAULT_CODE = "en";
  const STORAGE_KEY = "tfc.lang";

  /* --------------------------------------------------------------- helpers */

  const $  = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  function storeGet() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeSet(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* ignore */ }
  }

  function byCode(code) {
    for (let i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].code === code) return LANGUAGES[i];
    }
    return null;
  }

  function englishLang() { return byCode("en"); }
  function hindiLang()   { return byCode("hi"); }

  /** Quotes with a sensible fallback chain: own → Hindi (for India) → English */
  function quotesFor(lang) {
    if (lang && lang.quotes) return lang.quotes;
    if (lang && lang.group === "india" && hindiLang() && hindiLang().quotes) {
      return hindiLang().quotes;
    }
    return englishLang().quotes;
  }

  /* --------------------------------------------------------------- app state */

  let drawerEl = null;
  let scrimEl = null;
  let capsuleEl = null;
  let triggerEl = null;
  let searchEl = null;
  let currentCode = DEFAULT_CODE;

  /* ---------------------------------------------------------------- build UI */

  function buildCapsule() {
    capsuleEl = $("#langCapsule");
    if (!capsuleEl) return;

    const frag = document.createDocumentFragment();
    LANGUAGES.forEach(function (lang) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-pill";
      btn.dataset.code = lang.code;
      btn.textContent = lang.native;
      btn.setAttribute("title", lang.name);
      frag.appendChild(btn);
    });
    capsuleEl.appendChild(frag);

    capsuleEl.addEventListener("click", function (e) {
      const pill = e.target.closest(".lang-pill");
      if (!pill) return;
      applyLanguage(pill.dataset.code, { scrollIntoView: false });
    });
  }

  function chipMarkup(lang, index) {
    return (
      '<button type="button" class="chip" data-code="' + lang.code + '" ' +
      'style="--i:' + index + '" title="' + lang.name + '">' +
        '<span class="chip-native">' + lang.native + "</span>" +
        '<span class="chip-en">' + lang.name + "</span>" +
      "</button>"
    );
  }

  function buildDrawer() {
    scrimEl = document.createElement("div");
    scrimEl.className = "lang-scrim";
    scrimEl.id = "langScrim";
    document.body.appendChild(scrimEl);

    drawerEl = document.createElement("div");
    drawerEl.className = "lang-drawer";
    drawerEl.id = "langDrawer";
    drawerEl.setAttribute("aria-hidden", "true");
    drawerEl.setAttribute("role", "dialog");
    drawerEl.setAttribute("aria-label", "Choose a language");
    drawerEl.innerHTML =
      '<div class="drawer-inner">' +
        '<div class="drawer-head">' +
          "<div>" +
            '<h2 class="drawer-title">Choose your language</h2>' +
            '<p class="drawer-sub">20 world languages &middot; 30 Indian languages</p>' +
          "</div>" +
          '<button type="button" class="drawer-close" aria-label="Close">&#10005;</button>' +
        "</div>" +
        '<div class="drawer-search">' +
          '<input id="langSearch" type="text" autocomplete="off" ' +
                 'placeholder="Search — हिन्दी, French, தமிழ், বাংলা…" />' +
        "</div>" +
        '<section class="lang-group">' +
          '<h3 class="group-title">World <span>20</span></h3>' +
          '<div class="chip-grid" data-group="world"></div>' +
        "</section>" +
        '<section class="lang-group">' +
          '<h3 class="group-title">India <span>30</span></h3>' +
          '<div class="chip-grid" data-group="india"></div>' +
        "</section>" +
      "</div>";

    document.body.appendChild(drawerEl);

    const grids = {
      world: $('.chip-grid[data-group="world"]', drawerEl),
      india: $('.chip-grid[data-group="india"]', drawerEl)
    };

    const counters = { world: 0, india: 0 };
    LANGUAGES.forEach(function (lang) {
      const grid = grids[lang.group];
      if (!grid) return;
      grid.insertAdjacentHTML("beforeend", chipMarkup(lang, counters[lang.group]++));
    });

    searchEl = $("#langSearch", drawerEl);

    drawerEl.addEventListener("click", function (e) {
      if (e.target.closest(".drawer-close")) { closeDrawer(); return; }
      const chip = e.target.closest(".chip");
      if (!chip) return;
      applyLanguage(chip.dataset.code);
      closeDrawer();
    });

    scrimEl.addEventListener("click", closeDrawer);

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        const q = searchEl.value.trim().toLowerCase();
        $$(".chip", drawerEl).forEach(function (chip) {
          const lang = byCode(chip.dataset.code);
          if (!lang) return;
          const haystack = (lang.native + " " + lang.name + " " + lang.code).toLowerCase();
          chip.hidden = q.length > 0 && haystack.indexOf(q) === -1;
        });
      });
    }
  }

  /* ------------------------------------------------------------ open / close */

  function openDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.add("is-open");
    drawerEl.setAttribute("aria-hidden", "false");
    scrimEl.classList.add("is-open");
    document.body.classList.add("no-scroll");
    if (triggerEl) triggerEl.setAttribute("aria-expanded", "true");

    const active = $(".chip.is-active", drawerEl);
    if (active) {
      active.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    if (searchEl) {
      searchEl.value = "";
      $$(".chip", drawerEl).forEach(function (c) { c.hidden = false; });
    }
  }

  function closeDrawer() {
    if (!drawerEl) return;
    drawerEl.classList.remove("is-open");
    drawerEl.setAttribute("aria-hidden", "true");
    scrimEl.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (triggerEl) triggerEl.setAttribute("aria-expanded", "false");
  }

  function toggleDrawer() {
    if (drawerEl && drawerEl.classList.contains("is-open")) closeDrawer();
    else openDrawer();
  }

  /* -------------------------------------------------------- apply a language */

  function applyLanguage(code, opts) {
    opts = opts || {};
    const lang = byCode(code) || englishLang();
    currentCode = lang.code;

    const quotes = quotesFor(lang);

    $$("[data-quote]").forEach(function (el) {
      const index = parseInt(el.dataset.quote, 10) || 0;
      const target = el.querySelector(".q-text");
      if (!target) return;
      const text = quotes[index] || englishLang().quotes[index];
      if (target.textContent.trim() === text) return;

      target.style.transition = "opacity .18s ease";
      target.style.opacity = "0";
      window.setTimeout(function () {
        target.textContent = text;
        target.style.opacity = "1";
      }, 160);
    });

    const label = $("#currentLangLabel");
    if (label) label.textContent = lang.native + " · " + lang.name;

    document.documentElement.setAttribute("lang", lang.code);
    document.documentElement.setAttribute("data-lang", lang.code);
    if (lang.group === "india") document.documentElement.setAttribute("dir", "ltr");
    if (lang.code === "ar" || lang.code === "ur" || lang.code === "sd" || lang.code === "ks" || lang.code === "he") {
      document.documentElement.setAttribute("dir", "rtl");
    } else {
      document.documentElement.setAttribute("dir", "ltr");
    }

    $$(".lang-pill").forEach(function (pill) {
      const on = pill.dataset.code === lang.code;
      pill.classList.toggle("is-active", on);
      if (on && opts.scrollIntoView !== false && capsuleEl) {
        const offset = pill.offsetLeft - capsuleEl.clientWidth / 2 + pill.clientWidth / 2;
        capsuleEl.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
      }
    });

    $$(".chip").forEach(function (chip) {
      chip.classList.toggle("is-active", chip.dataset.code === lang.code);
    });

    storeSet(lang.code);
  }

  /* ------------------------------------------------------------------- init */

  function init() {
    buildCapsule();
    buildDrawer();

    triggerEl = $("#translatorBtn");
    if (triggerEl) {
      triggerEl.addEventListener("click", function (e) {
        e.preventDefault();
        toggleDrawer();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });

    const saved = storeGet();
    applyLanguage(saved && byCode(saved) ? saved : DEFAULT_CODE, { scrollIntoView: false });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* expose for debugging only */
  window.FamilyCode = {
    languages: LANGUAGES,
    setLanguage: applyLanguage,
    open: openDrawer,
    close: closeDrawer
  };
})();
