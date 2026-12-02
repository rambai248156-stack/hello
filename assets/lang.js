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
      "c1.p3":    "আজকের রাত ইতিমধ্যেই এখানে। ভোর শুধু একটি প্রতিশ্রুতি। বেশিরভাগ মানুষ বর্তমানকে আরও ভালো বর্তমানের অপেক্ষায় কাটিয়ে দেয়, আর যখন সেই ভালো মুহূর্ত আসে, তখন তারা স্থির থাকতে ভুলে যায়। এই লাইন একটি নীরব নির্দেশ: যা তোমার আছে তা যতদিন আছে ধরে রাখো। সকাল আসবে — কিন্তু এই রাত ফিরে আসবে না।",
      "c1.end":   "— প্রথম অধ্যায়ের সমাপ্তি —",
      "nav.next1":"পরবর্তী — টাকার মনোবিজ্ঞান →",

      "c2.label": "দ্বিতীয় অধ্যায়",
      "c2.title": "টাকার মনোবিজ্ঞান",
      "c2.q1":    "টাকার ব্যাপারে ভালো করা তোমার কতটা বুদ্ধিমান তার সাথে কম সম্পর্কিত, এবং তুমি কীভাবে আচরণ করো তার সাথে অনেক বেশি সম্পর্কিত।",
      "c2.p1":    "টাকা গণিতের সমস্যা নয়। এটি আচরণের সমস্যা যা গণিতের পোশাক পরে আছে। একই বেতন, একই শহর, একই শিক্ষার দুই ব্যক্তি চল্লিশ বছর আলাদা হয়ে যেতে পারে — এজন্য নয় যে কেউ বেশি বুদ্ধিমান ছিল, বরং এজন্য যে কেউ তখন আলাদা আচরণ করেছিল যখন কেউ দেখছিল না।",
      "c2.h1":    "গাড়ির লোকটি",
      "c2.p2":    "দামি গাড়িতে বসা লোককে দেখে কেউ ভাবে না যে 'সে দুর্দান্ত।' লোকে তাকে দেখে ভাবে, 'যদি আমার কাছে সেই গাড়ি থাকত, তবে লোকে আমাকে এমন দেখত।' গাড়ি কখনই মূল কথা নয়। গাড়ি একটি ইচ্ছা যা ভুল মানুষের দিকে তাক করা। সম্পদ হল যা তুমি দেখো না — যে টাকা খরচ হয়নি, যে জিনিস কেনা হয়নি, যে বছরগুলো চুপচাপ কাটতে দেওয়া হয়েছে।",
      "c2.h2":    "ভাগ্য আর ঝুঁকি সহোদর",
      "c2.p3":    "দুটোই সত্যি। দুটোই অদৃশ্য। দুটোই সেই অংশ যা কেউ শিরোনামে রাখে না। যে ভাগ্যের কথা না বলে সাফল্য বোঝায়, বা ঝুঁকির কথা না বলে ব্যর্থতা — সে তোমাকে গল্প শোনাচ্ছে, সত্য নয়। আসল প্রশ্ন কখনই 'সে কি ঠিক ছিল?' নয়। আসল প্রশ্ন 'এর কতটা পুনরাবৃত্তিযোগ্য ছিল?'",
      "c2.q2":    "যথেষ্ট কোনো সংখ্যা নয়। এটি একটি সিদ্ধান্ত।",
      "c2.h3":    "যথেষ্ট",
      "c2.p4":    "কোনো এমন সংখ্যা নেই যেখানে মন হঠাৎ বলে, 'এটাই যথেষ্ট।' মই কখনও শেষ হয় না; শুধু উঁচু হয় আর মাটি থেকে দূরে। তাই মানুষকে নিজেই রেখা টানতে হয় — একবার, স্পষ্টভাবে, জোরে — তারপর সারা জীবন সেই রেখা বাঁচাতে হয়। সেই রেখার নাম যথেষ্ট। তার উপরে সব উচ্চাকাঙ্ক্ষা। তার নিচে সব ভয়।",
      "c2.h4":    "সবচেয়ে শক্তিশালী শক্তি — সময়",
      "c2.p5":    "টাকার সবচেয়ে বড় শক্তি রিটার্ন নয়। এটি বছর। ত্রিশ বছর টিকে থাকা একটি সাধারণ রিটার্ন পাঁচ বছর টিকে থাকা একটি দুর্দান্ত রিটার্নকে হারিয়ে দেয়। এইজন্যই বেশিরভাগ মানুষের সবচেয়ে শক্তিশালী আর্থিক সিদ্ধান্ত বিরক্তিকর: তাড়াতাড়ি শুরু করো, তাকে একা ছেড়ে দাও, এবং চক্রবৃদ্ধিকে সেই কাজ করতে দাও যা কোনো বেতন করতে পারে না।",
      "c2.q3":    "টাকা যে সবচেয়ে উঁচু লভ্যাংশ দেয়, তা হলো নিজের সময়ের উপর স্বাধীনতা।",
      "c2.h5":    "স্বাধীনতা",
      "c2.p6":    "টাকার সেরা পুরস্কার কোনো গাড়ি, বাড়ি বা ঘড়ি নয়। এটি হল সকালে উঠে দিন কেমন দেখাবে তা ঠিক করার ক্ষমতা। এটাই আসল লভ্যাংশ। বাকি সব প্যাকেজিং।",
      "c2.end":   "— দ্বিতীয় অধ্যায়ের সমাপ্তি —",
      "nav.prev1":"← আগের — সবকিছু পরিবারের জন্য",
      "nav.next2":"পরবর্তী — অ্যাটমিক হ্যাবিটস →",

      "c3.label": "তৃতীয় অধ্যায়",
      "c3.title": "অ্যাটমিক হ্যাবিটস",
      "c3.q1":    "তুমি তোমার লক্ষ্যের স্তরে ওঠো না। তুমি তোমার সিস্টেমের স্তরে নেমে যাও।",
      "c3.p1":    "সবারই লক্ষ্য থাকে। জানুয়ারিতে জিম লক্ষ্যে ভরা আর মার্চের মধ্যে খালি। যে মানুষ জুনেও সেখানে দাঁড়িয়ে থাকে, তাকে প্রেরণা আলাদা করে না — তাকে একটি সিস্টেম আলাদা করে: একটি সময়, একটি জায়গা, দরজার পাশে আগেই প্যাক করা ব্যাগ। লক্ষ্য দিক ঠিক করে। সিস্টেম গতি ঠিক করে।",
      "c3.h1":    "এক শতাংশ",
      "c3.p2":    "এক শতাংশ ভালো আজ অদৃশ্য। এক বছরে এটি চেনাও যায় না। এটাই পুরো কৌশল, এবং এটাই পুরো সমস্যাও: চক্রবৃদ্ধিতে উন্নতি অনেকক্ষণ কিছুই মনে হয় না, তারপর ভাগ্যের মতো মনে হয়। গণিত বদলায়নি। ধৈর্য বদলেছে।",
      "c3.h2":    "উপত্যকা",
      "c3.p3":    "বেশিরভাগ ফল দেরিতে আসে। তুমি কাজ করো আর কিছুই হয় না। আবার করো আর কিছুই হয় না। এই একঘেয়ে মাঝখানটাই সেই জায়গা যেখান থেকে প্রায় সবাই চলে যায় — এজন্য নয় যে পদ্ধতি ব্যর্থ হয়েছে, বরং এজন্য যে তারা হতাশার উপত্যকায় দাঁড়িয়ে ছিল আর সেটাকে মৃত শেষ ভেবে বসেছিল।",
      "c3.q2":    "প্রতিটি কাজ সেই মানুষের জন্য একটি ভোট যা তুমি হতে চাও।",
      "c3.h3":    "ফলের আগে পরিচয়",
      "c3.p4":    "বদলানোর দুটি পথ আছে। তুমি ফল পেতে চেষ্টা করতে পারো — বা তুমি এক ধরনের মানুষ হতে চেষ্টা করতে পারো। প্রথমটি ফল আসামাত্র শেষ হয়। দ্বিতীয়টি চলতে থাকে, কারণ এর কোনো ফিনিশ লাইন নেই। প্রতিটি ছোট কাজ একটি ব্যালট। কোনো একক ভোট নির্বাচন ঠিক করে না, কিন্তু ভোটগুলো মিলে একটি 'আমি' তৈরি করে।",
      "c3.h4":    "চারটি আইন",
      "c3.p5":    "স্পষ্ট করো: অভ্যাসের একটি সময় আর একটি জায়গা থাকা দরকার, নাহলে সেটা একটি ইচ্ছা। আকর্ষণীয় করো: যা পরবর্তী করতে হবে তা তার সাথে রাখো যা তুমি ইতিমধ্যেই করতে চাও। সহজ করো: ঘর্ষণ এতটা কমানো যাতে শুরু করতে কিছুই লাগে না। সন্তোষজনক করো: যা শাস্তি দেয় তা পরিত্যক্ত হয়; যা পুরস্কার দেয় তা পুনরাবৃত্ত হয়।",
      "c3.h5":    "পরিবেশ ইচ্ছাশক্তিকে হারায়",
      "c3.p6":    "শৃঙ্খলার খুব প্রশংসা হয়। ডিজাইনের খুব কম। যে ঘরে সিগারেট রাখে না সে তার চেয়ে শক্তিশালী নয় যে ড্রয়ারে রাখে — সে শুধু জীবন এমনভাবে সাজিয়েছে যে লড়াই করতে না হয়। ঘর বদলাও, আচরণ ঘরের পিছনে আসবে।",
      "c3.end":   "— তৃতীয় অধ্যায়ের সমাপ্তি —",
      "nav.prev2":"← আগের — টাকার মনোবিজ্ঞান"
    },

    /* -------------------------------------------------------- BHOJPURI */
    bho: {
      "brand.title": "परिवार के संविधान",
      "brand.sub":   "जिनगी के कड़ा सबक के एगो छोट किताब",

      "drawer.title": "भाषा चुनीं",
      "drawer.sub":   "पूरा अनुवाद — हर बाक्य, हर शीर्षक, हर बटन",
      "drawer.search": "भाषा खोजीं…",

      "c1.label": "अध्याय एक",
      "c1.title": "सब कुछ परिवार खातिर बा",
      "c1.q1":    "सब कुछ परिवार खातिर बा, परिवार सबसे पहिले।",
      "c1.h1":    "पहिली लाइन",
      "c1.p1":    "हर घंटा के मेहनत, हर घंटा के इंतजार, अँधेरा में लिहल गइल हर चुपचाप जोखिम — सब एकही पता के ओर इशारा करेला: परिवार। एही से ना कि ई कहल फैशन बा, बल्कि एही से कि जब बाकी सब कुछ छूट जाला, तबहू जवन खड़ा रहेला, उहे बा। परिवार खातिर काम करे वाला आदमी के ताली के जरूरत ना होला। खाना के मेजही ओकर ताली बा।",
      "c1.q2":    "चमत्कार पर भरोसा मत कर, हमरा पर कर।",
      "c1.h2":    "दूसरी लाइन",
      "c1.p2":    "चमत्कार कुछ ना करे के एगो सुंदर बहाना ह। ऊ ना अनुशासन माँगेला, ना धैर्य, ना कौशल। भरोसा ओकर उल्टा ह — ई एगो वादा ह जेकरा पर कवनो के नाँव लिखल होला। ई लाइन सीधा बात कहेला: हमरा से मत कह कि किस्मत पर भरोसा करीं। हमरा से कह कि ओह काम पर भरोसा करीं जवन समय पर आवेला, हर बेर, बिना कवनो के निगरानी के।",
      "c1.q3":    "आज के रात के कदर कर, काल्हू उजियारा बा।",
      "c1.h3":    "तीसरी लाइन",
      "c1.p3":    "आज के रात पहिले से ही इहाँ बा। उजियारा खाली एगो वादा ह। ज्यादातर लोग वर्तमान के कवनो बेहतर वर्तमान के इंतजार में गुजार देला, आ जब ऊ बेहतर पल आवेला, तब तक ऊ ठहरे के भूल चुकल होखेला। ई लाइन एगो चुपचाप निर्देश ह: जवन तोहरा पास बा, ओकरा तब तक धर के रख जब तक बा। सुबह आई — बाकिर ई रात लौट के ना आई।",
      "c1.end":   "— अध्याय एक के अंत —",
      "nav.next1":"आगे — पइसा के मनोविज्ञान →",

      "c2.label": "अध्याय दो",
      "c2.title": "पइसा के मनोविज्ञान",
      "c2.q1":    "पइसा के मामला में बढ़िया करना एकरा से कम जुड़ल बा कि तू कतना स्मार्ट बाड़ू, आ एकरा से ज्यादा जुड़ल बा कि तू कइसे बर्ताव करेलू।",
      "c2.p1":    "पइसा गणित के समस्या ना ह। ई बर्ताव के समस्या ह जे गणित के चोला पहिरल बा। एकही तनख्वाह, एकही शहर, एकही पढ़ाई वाला दू लोग चालीस साल अलग-अलग पहुँच सकेला — एही से ना कि कवनो ज्यादा होशियार रहे, बल्कि एही से कि कवनो तब अलग बर्ताव कइलस जब कवनो देख ना रहल रहे।",
      "c2.h1":    "गाड़ी वाला आदमी",
      "c2.p2":    "कवनो महंगी गाड़ी में बइठल आदमी के देख के ई ना सोचेला कि 'ऊ प्रभावशाली बा।' लोग ओकरा देख के ई सोचेला, 'अगर ऊ गाड़ी हमरा पास होत, त ओकरा लोग हमरा अइसे देखत।' गाड़ी कभी बात ना रहे। गाड़ी एगो ख्वाहिश ह जे गलत आदमी पर लागल बा। दौलत ऊ बा जवन तू ना देखेलू — ऊ पइसा जवन खर्च ना भइल, ऊ चीज जवन खरीदल ना गइल, ऊ साल जवन चुपचाप बीते दिहल गइल।",
      "c2.h2":    "किस्मत आ जोखिम सगे भाई बाड़ें",
      "c2.p3":    "दुनो सच्चा बाड़ें। दुनो अदृश्य बाड़ें। दुनो ऊ हिस्सा बाड़ें जिनकरा कवनो सुर्खी में ना डालेला। जे किस्मत के जिक्र कइले बिना सफलता समझावे, या जे जोखिम के जिक्र कइले बिना नाकामी — ऊ तोहरा एगो कहानी सुना रहल बा, सच ना। असली सवाल ई कभी ना कि 'ऊ आदमी ठीक रहे?' असली सवाल ई ह कि 'ओकरा में से कतना दोहरावल जा सकेला?'",
      "c2.q2":    "बस इतना ही कवनो आंकड़ा ना ह। ई एगो फैसला ह।",
      "c2.h3":    "बस इतना ही",
      "c2.p4":    "कवनो अइसन आंकड़ा ना जेकरा पर मन अचानक कह दे, 'ई काफी बा।' सीढ़ी कभी खतम ना होले; ऊ खाली ऊँच होत जाले आ जमीन से दूर। एही से इंसान के खुद लकीर खींचे पड़ेला — एक बेर, साफ-साफ, जोर से — आ फेर जिनगी भर ओह लकीर के बचावे पड़ेला। ओह लकीर के नाँव ह — बस इतना ही। ओकर ऊपर सब महत्वाकांक्षा बा। ओकर नीचे सब डर बा।",
      "c2.h4":    "सबसे ताकतवर शक्ति ह — समय",
      "c2.p5":    "पइसा में सबसे बड़ी शक्ति रिटर्न ना ह। ऊ साल ह। तीस साल तक टिकल एगो साधारण रिटर्न पाँच साल तक टिकल एगो शानदार रिटर्न के हरा देला। एही से ज्यादातर लोगन के सबसे ताकतवर आर्थिक फैसला बोरिंग होला: जल्दी शुरू कर, ओकरा अकेल छोड़ दे, आ कंपाउंडिंग के ऊ काम करे दे जवन कवनो तनख्वाह ना कर सके।",
      "c2.q3":    "पइसा जवन सबसे ऊँच लाभांश देला, ऊ ह — अपने समय पर आजादी।",
      "c2.h5":    "आजादी",
      "c2.p6":    "पइसा के सबसे बढ़िया इनाम कवनो गाड़ी, घर या घड़ी ना ह। ऊ ई ह कि सुबह उठ आ तय कर कि दिन कइसन लागे। एही असली लाभांश ह। बाकी सब पैकेजिंग ह।",
      "c2.end":   "— अध्याय दो के अंत —",
      "nav.prev1":"← पिछला — सब कुछ परिवार खातिर बा",
      "nav.next2":"आगे — एटॉमिक हैबिट्स →",

      "c3.label": "अध्याय तीन",
      "c3.title": "एटॉमिक हैबिट्स",
      "c3.q1":    "तू अपने लक्ष्य के स्तर तक ना उठेलू। तू अपने सिस्टम के स्तर तक गिरेलू।",
      "c3.p1":    "लक्ष्य सबके होला। जनवरी में जिम लक्ष्य से भरल होला आ मार्च तक खाली। जवन इंसान जून में भी इहाँ खड़ा मिलेला, ओकरा प्रेरणा ना अलग करेला — ओकरा एगो सिस्टम अलग करेला: एगो समय, एगो जगह, दरवाजा के लगे पहिले से बैग पैक। लक्ष्य दिशा तय करेला। सिस्टम गति तय करेला।",
      "c3.h1":    "एक परसेंट",
      "c3.p2":    "एक परसेंट बढ़िया आज अदृश्य बा। साल भर में ई पहचानल भी ना जाला। ईहे पूरी चाल ह, आ ईहे पूरी समस्या भी: कंपाउंडिंग से सुधार बहुत देर तक कुछ ना लागे, आ फेर किस्मत जइसन लागे। गणित ना बदलल। धैर्य बदलल बा।",
      "c3.h2":    "घाटी",
      "c3.p3":    "ज्यादातर नतीजा देर से आवेला। तू काम करेलू आ कुछ ना होला। फेर करेलू आ कुछ ना होला। ईहे बोरिंग बीच ऊ जगह ह जहाँ से लगभग सब लोग चल जाला — एही से ना कि तरीका फेल भइल, बल्कि एही से कि ऊ निराशा के घाटी में खड़ा रहे आ ओकरा मृत अंत समझ बइठल।",
      "c3.q2":    "हर काम ओह इंसान खातिर एगो वोट ह जवन तू बने चाहत बाड़ू।",
      "c3.h3":    "नतीजा से पहिले पहचान",
      "c3.p4":    "बदले के दू रास्ता बाड़ें। तू नतीजा पावे के कोशिश कर सकेलू — या तू एगो किसिम के इंसान बने के कोशिश कर सकेलू। पहिलका नतीजा आवे साथे खतम हो जाला। दूसरका चलत रहेला, काहे कि ओकर कवनो फिनिश लाइन ना ह। हर छोट काम एगो वोट ह। कवनो एकेला वोट चुनाव तय ना करेला, बाकिर वोट मिलके एगो 'खुद' बनावेलें।",
      "c3.h4":    "चारि कानून",
      "c3.p5":    "साफ बनाव: आदत खातिर एगो समय आ एगो जगह होखे के चाहीं, नाहीं त ऊ एगो ख्वाहिश ह। आकर्षक बनाव: जवन अगिला करे के बा ओकरा ओह चीज के साथे रख जवन तोहरा पहिले से पसंद बा। आसान बनाव: रगड़ इतना घटाव कि शुरू करे में कुछ ना लागे। संतोषजनक बनाव: जवन सजा देला ऊ छूट जाला; जवन इनाम देला ऊ दोहरावल जाला।",
      "c3.h5":    "माहौल इच्छाशक्ति के हरावेला",
      "c3.p6":    "अनुशासन के बहुत तारीफ होला। डिजाइन के बहुत कम। जे घर में सिगरेट ना रखेला ऊ ओकरा से मजबूत ना ह जे दराज में रखेला — ऊ बस जिनगी अइसे बिछइलस कि लड़ाई लड़े के ना पड़े। कमरा बदल, बर्ताव कमरा के पीछे-पीछे आई।",
      "c3.end":   "— अध्याय तीन के अंत —",
      "nav.prev2":"← पिछला — पइसा के मनोविज्ञान"
    }
  };

  /* ============================ ENGINE ============================== */

  const $  = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  const STORAGE = "tfc.lang";
  const FALLBACK = "en";

  function getSaved() {
    try { return localStorage.getItem(STORAGE); } catch (e) { return null; }
  }
  function setSaved(code) {
    try { localStorage.setItem(STORAGE, code); } catch (e) { /* ignore */ }
  }
  function byCode(code) {
    for (var i = 0; i < LANGUAGES.length; i++) {
      if (LANGUAGES[i].code === code) return LANGUAGES[i];
    }
    return null;
  }

  /* ---- translate a single key, with English fallback ---- */
  function t(code, key) {
    var dict = S[code];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (S[FALLBACK] && Object.prototype.hasOwnProperty.call(S[FALLBACK], key)) {
      return S[FALLBACK][key];
    }
    return "";
  }

  /* ---- apply a language across the entire page ---- */
  function applyLanguage(code) {
    if (!byCode(code)) code = FALLBACK;

    var nodes = $$("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (!key) continue;
      var value = t(code, key);
      if (!value) continue;

      var tag = el.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") {
        el.placeholder = value;
      } else if (tag === "META") {
        el.setAttribute("content", value);
      } else {
        el.textContent = value;
      }
    }

    /* page-level attributes */
    document.documentElement.setAttribute("lang", code);
    document.documentElement.setAttribute("data-lang", code);
    document.documentElement.setAttribute("dir", "ltr");

    /* reflect active state in capsule strip */
    $$(".lang-pill").forEach(function (pill) {
      var isOn = pill.getAttribute("data-code") === code;
      pill.classList.toggle("is-active", isOn);
      pill.setAttribute("aria-pressed", isOn ? "true" : "false");
    });

    /* reflect active state in drawer chips */
    $$(".lang-chip").forEach(function (chip) {
      var isOn = chip.getAttribute("data-code") === code;
      chip.classList.toggle("is-active", isOn);
    });

    /* page title */
    var pageTitle = document.title;
    if (pageTitle) {
      var parts = pageTitle.split("—");
      if (parts.length > 1) {
        var chapterTitle = "";
        /* pick whichever chapter this page is */
        if (document.body.contains($('[data-i18n="c1.title"]'))) chapterTitle = t(code, "c1.title");
        else if (document.body.contains($('[data-i18n="c2.title"]'))) chapterTitle = t(code, "c2.title");
        else if (document.body.contains($('[data-i18n="c3.title"]'))) chapterTitle = t(code, "c3.title");
        if (chapterTitle) document.title = chapterTitle + " — " + t(code, "brand.title");
      }
    }

    setSaved(code);
  }

  /* ---- capsule strip in header ---- */
  function buildCapsule() {
    var wrap = $("#langCapsule");
    if (!wrap) return;
    LANGUAGES.forEach(function (lang) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-pill";
      btn.setAttribute("data-code", lang.code);
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("title", lang.name);
      btn.textContent = lang.native;
      btn.addEventListener("click", function () { applyLanguage(lang.code); });
      wrap.appendChild(btn);
    });
  }

  /* ---- top drawer ---- */
  function buildDrawer() {
    if ($("#langDrawer")) return;

    var scrim = document.createElement("div");
    scrim.className = "lang-scrim";
    document.body.appendChild(scrim);

    var drawer = document.createElement("div");
    drawer.className = "lang-drawer";
    drawer.id = "langDrawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-hidden", "true");
    drawer.setAttribute("aria-labelledby", "langDrawerTitle");
    drawer.innerHTML =
      '<div class="drawer-inner">' +
        '<div class="drawer-head">' +
          '<div>' +
            '<h2 class="drawer-title" id="langDrawerTitle" data-i18n="drawer.title">Choose a language</h2>' +
            '<p class="drawer-sub" data-i18n="drawer.sub">Fully translated — prose, headings, quotes, buttons</p>' +
          '</div>' +
          '<button type="button" class="drawer-close" aria-label="Close">&#10005;</button>' +
        '</div>' +
        '<div class="drawer-search">' +
          '<input type="text" id="langSearch" autocomplete="off" ' +
                 'placeholder="Search a language…" data-i18n-placeholder="drawer.search" />' +
        '</div>' +
        '<div class="lang-grid" id="langGrid"></div>' +
      '</div>';

    document.body.appendChild(drawer);

    var grid = $("#langGrid", drawer);
    LANGUAGES.forEach(function (lang, idx) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "lang-chip";
      chip.setAttribute("data-code", lang.code);
      chip.style.setProperty("--i", idx);
      chip.innerHTML =
        '<span class="chip-native">' + lang.native + '</span>' +
        '<span class="chip-en">' + lang.name + '</span>';
      chip.addEventListener("click", function () {
        applyLanguage(lang.code);
        closeDrawer();
      });
      grid.appendChild(chip);
    });

    /* search */
    var search = $("#langSearch", drawer);
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      $$(".lang-chip", drawer).forEach(function (chip) {
        var code = chip.getAttribute("data-code");
        var lang = byCode(code);
        if (!lang) return;
        var hay = (lang.native + " " + lang.name + " " + code).toLowerCase();
        chip.hidden = q.length > 0 && hay.indexOf(q) === -1;
      });
    });

    /* close */
    $(".drawer-close", drawer).addEventListener("click", closeDrawer);
    scrim.addEventListener("click", closeDrawer);

    /* open/close functions */
    window.__openDrawer = function () {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      scrim.classList.add("is-open");
      document.body.classList.add("no-scroll");
      var btn = $("#translatorBtn");
      if (btn) btn.setAttribute("aria-expanded", "true");
      var active = $(".lang-chip.is-active", drawer);
      if (active) active.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (search) { search.value = ""; $$(".lang-chip", drawer).forEach(function (c) { c.hidden = false; }); }
    };
    window.__closeDrawer = closeDrawer;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      scrim.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      var btn = $("#translatorBtn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  }

  /* ---- wire the translator button ---- */
  function wireButton() {
    var btn = $("#translatorBtn");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var drawer = $("#langDrawer");
      if (drawer && drawer.classList.contains("is-open")) window.__closeDrawer();
      else if (window.__openDrawer) window.__openDrawer();
    });
  }

  /* ---- keyboard: Escape to close ---- */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && window.__closeDrawer) window.__closeDrawer();
  });

  /* ---- init ---- */
  function init() {
    buildCapsule();
    buildDrawer();
    wireButton();

    var saved = getSaved();
    var initial = saved && byCode(saved) ? saved : FALLBACK;
    applyLanguage(initial);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* debug helper */
  window.FamilyCode = {
    languages: LANGUAGES,
    setLanguage: applyLanguage
  };
})();
