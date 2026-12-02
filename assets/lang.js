/* ==========================================================================
   THE FAMILY CODE — full-page translation engine
   5 fully-translated languages. Everything on every page translates.
   ========================================================================== */

(function () {
  "use strict";

  /* ============================ LANGUAGES ============================ */

  const LANGUAGES = [
    { code: "en",    native: "English",  name: "English"  },
    { code: "hi",    native: "हिन्दी",     name: "Hindi"    },
    { code: "hi-en", native: "Hinglish", name: "Hinglish" },
    { code: "bn",    native: "বাংলা",     name: "Bengali"  },
    { code: "bho",   native: "भोजपुरी",   name: "Bhojpuri" }
  ];

  /* ============================ STRINGS ============================== */
  /* Every visible string key on every page lives here. If a language is
     missing a key, English is used as fallback — but every key below is
     translated for every language listed above.                            */

  const S = {

    /* ---------------------------------------------------------- ENGLISH */
    en: {
      "brand.title": "THE FAMILY CODE",
      "brand.sub":   "a small book of hard-won truths",

      "drawer.title": "Choose a language",
      "drawer.sub":   "Fully translated — prose, headings, quotes, buttons",
      "drawer.search": "Search a language…",

      /* Chapter 1 */
      "c1.label": "Chapter One",
      "c1.title": "Everything's for the Family",
      "c1.q1":    "Everything's for the family, family comes first.",
      "c1.h1":    "The First Line",
      "c1.p1":    "Every hour of work, every hour of waiting, every quiet risk taken in the dark — all of it points at one address: the family. Not because it is fashionable to say so, but because when everything else falls away, that is what is still standing. A man who works for his family does not need applause. The dinner table is his applause.",
      "c1.q2":    "Don't trust miracles, trust me.",
      "c1.h2":    "The Second Line",
      "c1.p2":    "A miracle is a beautiful excuse for doing nothing. It asks no discipline, no patience, no skill. Trust is the opposite — it is a promise with a person's name signed on it. This line says one thing plainly: do not ask me to believe in luck. Ask me to believe in work that shows up on time, every time, without being watched.",
      "c1.q3":    "Appreciate tonight, daylight.",
      "c1.h3":    "The Third Line",
      "c1.p3":    "Tonight is already here. Daylight is only a promise. Most people spend the present waiting for a better present, and by the time the better one arrives, they have forgotten how to sit still. This line is a quiet instruction: hold what you have while you still have it. The morning will come — but it will not come back to this night.",
      "c1.end":   "— End of Chapter One —",
      "nav.next1":"Next — The Psychology of Money →",

      /* Chapter 2 */
      "c2.label": "Chapter Two",
      "c2.title": "The Psychology of Money",
      "c2.q1":    "Doing well with money has little to do with how smart you are, and a lot to do with how you behave.",
      "c2.p1":    "Money is not a maths problem. It is a behaviour problem wearing a maths costume. Two people with the same salary, the same city, the same education can end up forty years apart — not because one of them was smarter, but because one of them behaved differently when nobody was checking.",
      "c2.h1":    "The Man in the Car",
      "c2.p2":    "Nobody looks at a man in an expensive car and thinks, 'he is impressive.' They look at him and think, 'if I had that car, people would look at me like this.' The car is never the point. The car is a wish pointed at the wrong person. Wealth is what you do not see — the money that was not spent, the thing that was not bought, the years that were allowed to pass quietly.",
      "c2.h2":    "Luck and Risk Are Siblings",
      "c2.p3":    "Both are real. Both are invisible. Both are the parts of the story that nobody puts in the headline. Anyone who explains success without mentioning luck, or failure without mentioning risk, is telling you a story — not the truth. The useful question is never 'was that person right?' It is 'how much of that was repeatable?'",
      "c2.q2":    "Enough is not a number. It is a decision.",
      "c2.h3":    "Enough",
      "c2.p4":    "There is no figure at which a mind suddenly says, 'this is sufficient.' The ladder never ends; it only gets taller and further from the ground. So a person has to draw the line himself — once, clearly, out loud — and then defend that line for the rest of his life. That line is called enough. Everything above it is ambition. Everything below it is fear.",
      "c2.h4":    "The Strongest Force Is Time",
      "c2.p5":    "The greatest force in money is not returns. It is years. A mediocre return held for thirty years beats a brilliant return held for five. This is why the most powerful financial decision most people ever make is boring: start early, leave it alone, and let compounding do the part that no salary can do.",
      "c2.q3":    "The highest dividend money pays is freedom over your own time.",
      "c2.h5":    "Freedom",
      "c2.p6":    "Money's finest payout is not a car, a house, or a watch. It is the ability to wake up and decide what the day looks like. That is the dividend. Everything else is packaging.",
      "c2.end":   "— End of Chapter Two —",
      "nav.prev1":"← Previous — Everything's for the Family",
      "nav.next2":"Next — Atomic Habits →",

      /* Chapter 3 */
      "c3.label": "Chapter Three",
      "c3.title": "Atomic Habits",
      "c3.q1":    "You do not rise to the level of your goals. You fall to the level of your systems.",
      "c3.p1":    "Everybody has goals. The gym is full of goals in January and empty of them by March. What separates the person who is still there in June is not motivation — it is a system: a time, a place, a bag already packed by the door. Goals set the direction. Systems decide the speed.",
      "c3.h1":    "One Percent",
      "c3.p2":    "One percent better is invisible today. It is also unrecognisable in a year. This is the whole trick, and it is also the whole problem: improvement by compounding looks like nothing for a very long time, and then looks like luck. The maths has not changed. The patience has.",
      "c3.h2":    "The Valley",
      "c3.p3":    "Most results are delayed. You do the work and nothing happens. You do it again and nothing happens. This boring middle is where almost everyone leaves — not because the method failed, but because they were standing in the valley of disappointment and mistook it for a dead end.",
      "c3.q2":    "Every action is a vote for the type of person you wish to become.",
      "c3.h3":    "Identity Before Outcome",
      "c3.p4":    "There are two ways to change. You can try to get a result — or you can try to become a kind of person. The first one ends when the result arrives. The second one keeps going, because there is no finish line. Each small act is a ballot. No single vote decides the election, but the votes add up to a self.",
      "c3.h4":    "The Four Laws",
      "c3.p5":    "Make it obvious: the habit should have a time and a place, or it is a wish. Make it attractive: stack the thing you need to do next to the thing you already want to do. Make it easy: reduce the friction until starting costs almost nothing. Make it satisfying: what is punished is abandoned; what is rewarded is repeated.",
      "c3.h5":    "Environment Beats Willpower",
      "c3.p6":    "Discipline is overrated. Design is underrated. The person who keeps no cigarettes in the house is not stronger than the one who keeps a pack in the drawer — he has simply arranged his life so the fight does not have to be fought. Change the room, and the behaviour follows the room.",
      "c3.end":   "— End of Chapter Three —",
      "nav.prev2":"← Previous — The Psychology of Money"
    },

    /* ----------------------------------------------------------- HINDI */
    hi: {
      "brand.title": "परिवार का संविधान",
      "brand.sub":   "जीवन के कड़े सबक़ों की एक छोटी किताब",

      "drawer.title": "भाषा चुनें",
      "drawer.sub":   "पूरा अनुवाद — हर वाक्य, हर शीर्षक, हर बटन",
      "drawer.search": "भाषा खोजें…",

      "c1.label": "अध्याय एक",
      "c1.title": "सब कुछ परिवार के लिए है",
      "c1.q1":    "सब कुछ परिवार के लिए है, परिवार सबसे पहले।",
      "c1.h1":    "पहली पंक्ति",
      "c1.p1":    "हर घंटे की मेहनत, हर घंटे का इंतज़ार, अंधेरे में लिया गया हर ख़ामोश जोखिम — सब एक ही पते की ओर इशारा करते हैं: परिवार। इसलिए नहीं कि यह कहना फ़ैशन है, बल्कि इसलिए कि जब बाक़ी सब कुछ छूट जाता है, तब भी जो खड़ा रहता है, वही है। परिवार के लिए काम करने वाले इंसान को तालियों की ज़रूरत नहीं। खाने की मेज़ ही उसकी तालियाँ हैं।",
      "c1.q2":    "चमत्कारों पर भरोसा मत करो, मुझ पर भरोसा करो।",
      "c1.h2":    "दूसरी पंक्ति",
      "c1.p2":    "चमत्कार कुछ न करने का एक ख़ूबसूरत बहाना है। वह न अनुशासन माँगता है, न धैर्य, न कौशल। भरोसा उसका उल्टा है — यह एक वादा है जिस पर किसी का नाम लिखा होता है। यह पंक्ति सीधी बात कहती है: मुझसे मत कहो कि क़िस्मत पर भरोसा करूँ। मुझसे कहो कि उस काम पर भरोसा करूँ जो समय पर आता है, हर बार, बिना किसी की निगरानी के।",
      "c1.q3":    "आज की रात की क़दर करो, कल उजाला है।",
      "c1.h3":    "तीसरी पंक्ति",
      "c1.p3":    "आज की रात पहले से ही यहाँ है। उजाला सिर्फ़ एक वादा है। ज़्यादातर लोग वर्तमान को किसी बेहतर वर्तमान के इंतज़ार में गुज़ार देते हैं, और जब वह बेहतर पल आता है, तब तक वे ठहरना भूल चुके होते हैं। यह पंक्ति एक ख़ामोश निर्देश है: जो तुम्हारे पास है, उसे तब तक थामे रहो जब तक है। सुबह आएगी — पर यह रात लौटकर नहीं आएगी।",
      "c1.end":   "— अध्याय एक का अंत —",
      "nav.next1":"आगे — पैसे का मनोविज्ञान →",

      "c2.label": "अध्याय दो",
      "c2.title": "पैसे का मनोविज्ञान",
      "c2.q1":    "पैसे के मामले में अच्छा करना इस बात से कम जुड़ा है कि आप कितने स्मार्ट हैं, और इस बात से ज़्यादा जुड़ा है कि आप कैसा व्यवहार करते हैं।",
      "c2.p1":    "पैसा गणित की समस्या नहीं है। यह व्यवहार की समस्या है जिसने गणित का चोला पहन रखा है। एक ही तनख्वाह, एक ही शहर, एक ही पढ़ाई वाले दो लोग चालीस साल अलग-अलग पहुँच सकते हैं — इसलिए नहीं कि कोई ज़्यादा होशियार था, बल्कि इसलिए कि किसी ने तब अलग बर्ताव किया जब कोई देख नहीं रहा था।",
      "c2.h1":    "गाड़ी वाला आदमी",
      "c2.p2":    "कोई भी महँगी गाड़ी में बैठे आदमी को देखकर यह नहीं सोचता कि 'वह प्रभावशाली है।' लोग उसे देखकर यह सोचते हैं, 'अगर वह गाड़ी मेरे पास होती, तो लोग मुझे ऐसे देखते।' गाड़ी कभी बात नहीं थी। गाड़ी एक ख़्वाहिश है जो ग़लत आदमी पर लगी है। दौलत वह है जो तुम नहीं देखते — वह पैसा जो ख़र्च नहीं हुआ, वह चीज़ जो ख़रीदी नहीं गई, वे साल जो चुपचाप बीतने दिए गए।",
      "c2.h2":    "क़िस्मत और जोखिम सगे भाई हैं",
      "c2.p3":    "दोनों सच्चे हैं। दोनों अदृश्य हैं। दोनों वे हिस्से हैं जिन्हें कोई सुर्ख़ी में नहीं डालता। जो क़िस्मत का ज़िक्र किए बिना सफलता समझाए, या जोखिम का ज़िक्र किए बिना नाकामी — वह तुम्हें एक कहानी सुना रहा है, सच नहीं। असली सवाल यह कभी नहीं कि 'क्या वह आदमी सही था?' असली सवाल यह है कि 'उसमें से कितना दोहराया जा सकता है?'",
      "c2.q2":    "बस इतना ही कोई आंकड़ा नहीं है। यह एक फ़ैसला है।",
      "c2.h3":    "बस इतना ही",
      "c2.p4":    "कोई ऐसा आंकड़ा नहीं जिस पर मन अचानक कह दे, 'यह काफ़ी है।' सीढ़ी कभी ख़त्म नहीं होती; वह सिर्फ़ ऊँची होती जाती है और ज़मीन से दूर। इसलिए इंसान को ख़ुद लकीर खींचनी पड़ती है — एक बार, साफ़-साफ़, ज़ोर से — और फिर ज़िंदगी भर उस लकीर को बचाना पड़ता है। उस लकीर का नाम है — बस इतना ही। उसके ऊपर सब महत्वाकांक्षा है। उसके नीचे सब डर है।",
      "c2.h4":    "सबसे ताक़तवर शक्ति है — समय",
      "c2.p5":    "पैसे में सबसे बड़ी शक्ति रिटर्न नहीं है। वह है साल। तीस साल तक टिका एक साधारण रिटर्न पाँच साल तक टिके एक शानदार रिटर्न को हरा देता है। इसीलिए ज़्यादातर लोगों का सबसे ताक़तवर आर्थिक फ़ैसला बोरिंग होता है: जल्दी शुरू करो, उसे अकेला छोड़ दो, और कंपाउंडिंग को वह काम करने दो जो कोई तनख्वाह नहीं कर सकती।",
      "c2.q3":    "पैसा जो सबसे ऊँचा लाभांश देता है, वह है अपने समय पर आज़ादी।",
      "c2.h5":    "आज़ादी",
      "c2.p6":    "पैसे का सबसे बेहतरीन इनाम कोई गाड़ी, घर या घड़ी नहीं। वह यह है कि सुबह उठो और तय करो कि दिन कैसा दिखेगा। यही असली लाभांश है। बाक़ी सब पैकेजिंग है।",
      "c2.end":   "— अध्याय दो का अंत —",
      "nav.prev1":"← पिछला — सब कुछ परिवार के लिए है",
      "nav.next2":"आगे — एटॉमिक हैबिट्स →",

      "c3.label": "अध्याय तीन",
      "c3.title": "एटॉमिक हैबिट्स",
      "c3.q1":    "आप अपने लक्ष्यों के स्तर तक नहीं उठते। आप अपने सिस्टम के स्तर तक गिरते हैं।",
      "c3.p1":    "लक्ष्य सबके होते हैं। जनवरी में जिम लक्ष्यों से भरा होता है और मार्च तक ख़ाली। जो इंसान जून में भी वहाँ खड़ा मिलता है, उसे प्रेरणा नहीं अलग करती — उसे एक सिस्टम अलग करता है: एक समय, एक जगह, दरवाज़े के पास पहले से बैग पैक। लक्ष्य दिशा तय करते हैं। सिस्टम गति तय करता है।",
      "c3.h1":    "एक प्रतिशत",
      "c3.p2":    "एक प्रतिशत बेहतर आज अदृश्य है। साल भर में यह पहचाना भी नहीं जाता। यही पूरी चाल है, और यही पूरी समस्या भी: कंपाउंडिंग से सुधार बहुत देर तक कुछ नहीं लगता, और फिर क़िस्मत जैसा लगता है। गणित नहीं बदला है। धैर्य बदला है।",
      "c3.h2":    "घाटी",
      "c3.p3":    "ज़्यादातर नतीजे देर से आते हैं। तुम काम करते हो और कुछ नहीं होता। फिर करते हो और कुछ नहीं होता। यही बोरिंग बीच वह जगह है जहाँ से लगभग सब लोग चले जाते हैं — इसलिए नहीं कि तरीक़ा फ़ेल हुआ, बल्कि इसलिए कि वे निराशा की घाटी में खड़े थे और उसे मृत अंत समझ बैठे।",
      "c3.q2":    "हर काम उस इंसान के लिए एक वोट है जो तुम बनना चाहते हो।",
      "c3.h3":    "नतीजे से पहले पहचान",
      "c3.p4":    "बदलने के दो रास्ते हैं। तुम नतीजा पाने की कोशिश कर सकते हो — या तुम एक किस्म के इंसान बनने की कोशिश कर सकते हो। पहला नतीजा आते ही ख़त्म हो जाता है। दूसरा चलता रहता है, क्योंकि उसका कोई फ़िनिश लाइन नहीं। हर छोटा काम एक वोट है। कोई अकेला वोट चुनाव तय नहीं करता, पर वोट मिलकर एक 'ख़ुद' बनाते हैं।",
      "c3.h4":    "चार क़ानून",
      "c3.p5":    "साफ़ बनाओ: आदत के लिए एक समय और एक जगह होनी चाहिए, वरना वह एक ख़्वाहिश है। आकर्षक बनाओ: जो अगला करना है उसे उस चीज़ के साथ रखो जो तुम्हें पहले से पसंद है। आसान बनाओ: रगड़ इतनी घटाओ कि शुरू करने में कुछ भी न लगे। संतोषजनक बनाओ: जो सज़ा देता है वह छूट जाता है; जो इनाम देता है वह दोहराया जाता है।",
      "c3.h5":    "माहौल इच्छाशक्ति को हराता है",
      "c3.p6":    "अनुशासन की बहुत तारीफ़ होती है। डिज़ाइन की बहुत कम। जो घर में सिगरेट नहीं रखता वह उससे मज़बूत नहीं जो दराज़ में रखता है — उसने बस ज़िंदगी इस तरह बिछाई है कि लड़ाई लड़नी ही न पड़े। कमरा बदलो, बर्ताव कमरे के पीछे-पीछे आएगा।",
      "c3.end":   "— अध्याय तीन का अंत —",
      "nav.prev2":"← पिछला — पैसे का मनोविज्ञान"
    },

    /* -------------------------------------------------------- HINGLISH */
    "hi-en": {
      "brand.title": "THE FAMILY CODE",
      "brand.sub":   "zindagi ke kade sabak ki ek chhoti kitaab",

      "drawer.title": "Bhasha chuno",
      "drawer.sub":   "Poora translate — prose, headings, quotes, buttons",
      "drawer.search": "Bhasha search karo…",

      "c1.label": "Chapter One",
      "c1.title": "Sab Kuch Family Ke Liye Hai",
      "c1.q1":    "Sab kuch family ke liye hai, family sabse pehle.",
      "c1.h1":    "Pehli Line",
      "c1.p1":    "Har ghante ki mehnat, har ghante ka intezaar, andhere me liya gaya har khamosh risk — sab ek hi pate ki taraf ishara karte hain: family. Isliye nahi ki yeh kehna fashion hai, balki isliye ki jab baaki sab kuch chhoot jaata hai, tab bhi jo khada rehta hai, wahi hai. Family ke liye kaam karne wale insaan ko taaliyon ki zaroorat nahi. Khaane ki mez hi uski taaliyan hain.",
      "c1.q2":    "Chamatkaar pe bharosa mat kar, mere pe kar.",
      "c1.h2":    "Doosri Line",
      "c1.p2":    "Chamatkaar kuch na karne ka ek khoobsurat bahana hai. Woh na anushasan maangta hai, na dhairya, na skill. Bharosa uska ulta hai — yeh ek vaada hai jis par kisi ka naam likha hota hai. Yeh line seedhi baat kehti hai: mujhse mat kaho ki kismat pe bharosa karun. Mujhse kaho ki us kaam pe bharosa karun jo time pe aata hai, har baar, bina kisi ki nigraani ke.",
      "c1.q3":    "Aaj ki raat ki kadar kar, kal ujaala hai.",
      "c1.h3":    "Teesri Line",
      "c1.p3":    "Aaj ki raat pehle se hi yahan hai. Ujaala sirf ek vaada hai. Zyadatar log present ko kisi better present ke intezaar me guzaar dete hain, aur jab woh better pal aata hai, tab tak woh thaharna bhool chuke hote hain. Yeh line ek khamosh nirdesh hai: jo tumhare paas hai, use tab tak thaame rakho jab tak hai. Subah aayegi — par yeh raat lautkar nahi aayegi.",
      "c1.end":   "— Chapter One ka ant —",
      "nav.next1":"Aage — The Psychology of Money →",

      "c2.label": "Chapter Two",
      "c2.title": "Paison Ka Manovigyan",
      "c2.q1":    "Paison ke maamle me achha karna is baat se kam juda hai ki tum kitne smart ho, aur is baat se zyada juda hai ki tum kaisa behave karte ho.",
      "c2.p1":    "Paisa maths ki problem nahi hai. Yeh behaviour ki problem hai jisne maths ka chola pehen rakha hai. Ek hi salary, ek hi sheher, ek hi padhai wale do log chalees saal alag-alag pahunch sakte hain — isliye nahi ki koi zyada hoshiyaar tha, balki isliye ki kisi ne tab alag bartaav kiya jab koi dekh nahi raha tha.",
      "c2.h1":    "Gaadi Wala Aadmi",
      "c2.p2":    "Koi bhi mehngi gaadi me baithe aadmi ko dekhkar yeh nahi sochta ki 'woh impressive hai.' Log use dekhkar yeh sochte hain, 'agar woh gaadi mere paas hoti, toh log mujhe aise dekhte.' Gaadi kabhi baat nahi thi. Gaadi ek khwahish hai jo galat aadmi pe lagi hai. Daulat woh hai jo tum nahi dekhte — woh paisa jo kharch nahi hua, woh cheez jo khareedi nahi gayi, woh saal jo chupchaap beetne diye gaye.",
      "c2.h2":    "Kismat aur Risk Sage Bhai Hain",
      "c2.p3":    "Dono sachche hain. Dono adrishya hain. Dono woh hisse hain jinko koi headline me nahi daalta. Jo kismat ka zikr kiye bina success samjhaye, ya risk ka zikr kiye bina failure — woh tumhe ek kahani suna raha hai, sach nahi. Asli sawaal yeh kabhi nahi ki 'kya woh aadmi sahi tha?' Asli sawaal yeh hai ki 'usme se kitna dohraya ja sakta hai?'",
      "c2.q2":    "Bas itna hi koi number nahi hai. Yeh ek faisla hai.",
      "c2.h3":    "Bas Itna Hi",
      "c2.p4":    "Koi aisa number nahi jis pe mann achaanak keh de, 'yeh kaafi hai.' Seedhi kabhi khatam nahi hoti; woh sirf oonchi hoti jaati hai aur zameen se door. Isliye insaan ko khud lakeer kheeni padti hai — ek baar, saaf-saaf, zor se — aur phir zindagi bhar us lakeer ko bachana padta hai. Us lakeer ka naam hai — bas itna hi. Uske oopar sab mahatvakanksha hai. Uske neeche sab darr hai.",
      "c2.h4":    "Sabse Taaqatwar Shakti Hai — Samay",
      "c2.p5":    "Paise me sabse badi shakti return nahi hai. Woh hai saal. Tees saal tak tika ek sadharan return paanch saal tak tike ek shandar return ko haraa deta hai. Isliye zyadatar logon ka sabse taaqatwar financial faisla boring hota hai: jaldi shuru karo, use akela chhod do, aur compounding ko woh kaam karne do jo koi salary nahi kar sakti.",
      "c2.q3":    "Paisa jo sabse ooncha dividend deta hai, woh hai apne samay pe aazadi.",
      "c2.h5":    "Aazadi",
      "c2.p6":    "Paise ka sabse behtareen inaam koi gaadi, ghar ya ghadi nahi. Woh yeh hai ki subah utho aur tay karo ki din kaisa dikhega. Yahi asli dividend hai. Baaki sab packaging hai.",
      "c2.end":   "— Chapter Two ka ant —",
      "nav.prev1":"← Pichla — Sab Kuch Family Ke Liye Hai",
      "nav.next2":"Aage — Atomic Habits →",

      "c3.label": "Chapter Three",
      "c3.title": "Atomic Habits",
      "c3.q1":    "Tum apne goals ke level tak nahi uthte. Tum apne system ke level tak girte ho.",
      "c3.p1":    "Goals sabke hote hain. January me gym goals se bhara hota hai aur March tak khaali. Jo insaan June me bhi wahan khada milta hai, use motivation nahi alag karti — use ek system alag karta hai: ek time, ek jagah, darwaze ke paas pehle se bag pack. Goals direction tay karte hain. System speed tay karta hai.",
      "c3.h1":    "Ek Percent",
      "c3.p2":    "Ek percent better aaj adrishya hai. Saal bhar me yeh pehchana bhi nahi jaata. Yahi poori chaal hai, aur yahi poori problem bhi: compounding se sudhaar bahut der tak kuch nahi lagta, aur phir kismat jaisa lagta hai. Maths nahi badla. Dhairya badla hai.",
      "c3.h2":    "Ghaati",
      "c3.p3":    "Zyadatar results der se aate hain. Tum kaam karte ho aur kuch nahi hota. Phir karte ho aur kuch nahi hota. Yahi boring beech woh jagah hai jahan se lagbhag sab log chale jaate hain — isliye nahi ki tareeka fail hua, balki isliye ki woh niraasha ki ghaati me khade the aur use dead end samajh baithe.",
      "c3.q2":    "Har kaam us insaan ke liye ek vote hai jo tum banna chahte ho.",
      "c3.h3":    "Result Se Pehle Pehchaan",
      "c3.p4":    "Badalne ke do raaste hain. Tum result paane ki koshish kar sakte ho — ya tum ek kism ke insaan banne ki koshish kar sakte ho. Pehla result aate hi khatam ho jaata hai. Doosra chalta rehta hai, kyunki uska koi finish line nahi. Har chhota kaam ek vote hai. Koi akela vote chunav tay nahi karta, par votes milkar ek 'khud' banate hain.",
      "c3.h4":    "Chaar Kanoon",
      "c3.p5":    "Saaf banao: aadat ke liye ek time aur ek jagah honi chahiye, warna woh ek khwahish hai. Attractive banao: jo agla karna hai use us cheez ke saath rakho jo tumhe pehle se pasand hai. Aasaan banao: ragad itni ghatao ki shuru karne me kuch bhi na lage. Santoshjanak banao: jo sazaa deta hai woh chhoot jaata hai; jo inaam deta hai woh dohraya jaata hai.",
      "c3.h5":    "Mahaul Willpower Ko Harata Hai",
      "c3.p6":    "Discipline ki bahut tareef hoti hai. Design ki bahut kam. Jo ghar me cigarette nahi rakhta woh usse mazboot nahi jo daraz me rakhta hai — usne bas zindagi is tarah bichhayi hai ki ladaai ladni hi na pade. Kamra badlo, behaviour kamre ke peechhe-peechhe aayega.",
      "c3.end":   "— Chapter Three ka ant —",
      "nav.prev2":"← Pichla — Paison Ka Manovigyan"
    },

    /* --------------------------------------------------------- BENGALI */
    bn: {
      "brand.title": "পরিবারের সংবিধান",
      "brand.sub":   "জীবনের কঠিন শিক্ষার একটি ছোট বই",

      "drawer.title": "ভাষা বেছে নিন",
      "drawer.sub":   "সম্পূর্ণ অনুবাদ — প্রতিটি বাক্য, শিরোনাম, বোতাম",
      "drawer.search": "ভাষা খুঁজুন…",

      "c1.label": "প্রথম অধ্যায়",
      "c1.title": "সবকিছু পরিবারের জন্য",
      "c1.q1":    "সবকিছু পরিবারের জন্য, পরিবার সবার আগে।",
      "c1.h1":    "প্রথম লাইন",
      "c1.p1":    "প্রতিটি ঘণ্টার কাজ, প্রতিটি ঘণ্টার অপেক্ষা, অন্ধকারে নেওয়া প্রতিটি নীরব ঝুঁকি — সবকিছু একটাই ঠিকানার দিকে ইশারা করে: পরিবার। এটা বলার ফ্যাশনের কারণে নয়, বরং এই কারণে যে যখন সবকিছু হারিয়ে যায়, তখনও যা দাঁড়িয়ে থাকে, সেটাই। যে মানুষ পরিবারের জন্য কাজ করে তার হাততালির দরকার নেই। খাবার টেবিলই তার হাততালি।",
      "c1.q2":    "অলৌকিকতায় বিশ্বাস করো না, আমাকে বিশ্বাস করো।",
      "c1.h2":    "দ্বিতীয় লাইন",
      "c1.p2":    "অলৌকিকতা কিছু না করার একটি সুন্দর অজুহাত। এটি কোনো শৃঙ্খলা চায় না, ধৈর্য চায় না, দক্ষতাও চায় না। বিশ্বাস তার উল্টো — এটি একটি প্রতিশ্রুতি যাতে কারও নাম লেখা থাকে। এই লাইন সোজা কথা বলে: আমাকে বলো না ভাগ্যে বিশ্বাস করতে। আমাকে বলো সেই কাজে বিশ্বাস করতে যা সময়মতো আসে, প্রতিবার, কারও নজরদারি ছাড়াই।",
      "c1.q3":    "আজকের রাতটাকে মূল্য দাও, কাল ভোর হবে।",
      "c1.h3":    "তৃতীয় লাইন",
      "c1.p3":    "আজকের রাত ইতিমধ্যেই এখানে। ভোর শুধু একটি প্রতিশ্রুতি। বেশিরভাগ মানুষ বর্তমানকে আরও ভালো বর্তমানের অপেক্ষায় কাটিয়ে দেয়, আর যখন সেই ভালো মুহূর্ত আসে, তখন তারা স্থির থাকতে ভুলে যায়। এই লাইন একটি নীরব নির্দেশ: যা তোমার আছে তা যতদিন আছে ধরে রাখো। সকাল আসবে — কিন্তু
