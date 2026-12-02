/* ==========================================================================
   THE FAMILY CODE — full-page translation engine
   10 fully-translated languages. Every visible string translates.
   ========================================================================== */

(function () {
  "use strict";

  const LANGUAGES = [
    { code: "en",    native: "English",  name: "English"  },
    { code: "hi",    native: "हिन्दी",     name: "Hindi"    },
    { code: "hi-en", native: "Hinglish", name: "Hinglish" },
    { code: "bn",    native: "বাংলা",     name: "Bengali"  },
    { code: "bho",   native: "भोजपुरी",   name: "Bhojpuri" },
    { code: "ta",    native: "தமிழ்",     name: "Tamil"    },
    { code: "te",    native: "తెలుగు",    name: "Telugu"   },
    { code: "mr",    native: "मराठी",     name: "Marathi"  },
    { code: "pa",    native: "ਪੰਜਾਬੀ",    name: "Punjabi"  },
    { code: "gu",    native: "ગુજરાતી",    name: "Gujarati" }
  ];

  const S = {

    /* ---------------------------------------------------------- ENGLISH */
    en: {
      "brand.title": "THE FAMILY CODE",
      "brand.sub":   "a small book of hard-won truths",
      "ui.language": "Language",
      "drawer.title": "Choose a language",
      "drawer.sub":   "Fully translated — prose, headings, quotes, buttons",
      "drawer.search": "Search a language…",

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
      "ui.language": "भाषा",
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
      "ui.language": "Bhasha",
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
      "ui.language": "ভাষা",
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
      "ui.language": "भाषा",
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
    },

    /* ---------------------------------------------------------- TAMIL */
    ta: {
      "brand.title": "குடும்பத்தின் அரசியலமைப்பு",
      "brand.sub":   "வாழ்க்கையின் கடினமான பாடங்களின் ஒரு சிறிய புத்தகம்",
      "ui.language": "மொழி",
      "drawer.title": "மொழியைத் தேர்ந்தெடுக்கவும்",
      "drawer.sub":   "முழுமையான மொழிபெயர்ப்பு — ஒவ்வொரு வாக்கியமும், தலைப்பும், பொத்தானும்",
      "drawer.search": "மொழியைத் தேடுங்கள்…",
      "c1.label": "அத்தியாயம் ஒன்று",
      "c1.title": "எல்லாமே குடும்பத்திற்கே",
      "c1.q1":    "எல்லாமே குடும்பத்திற்கே, குடும்பம்தான் முதலில்.",
      "c1.h1":    "முதல் வரி",
      "c1.p1":    "ஒவ்வொரு மணி நேர வேலையும், ஒவ்வொரு மணி நேரக் காத்திருப்பும், இருளில் எடுக்கப்பட்ட ஒவ்வொரு அமைதியான ஆபத்தும் — எல்லாம் ஒரே முகவரியை நோக்கிக் காட்டுகின்றன: குடும்பம். அது சொல்வது நாகரிகம் என்பதால் அல்ல, மாறாக எல்லாம் விழுந்த பிறகும் நிற்பது அதுவே என்பதால். குடும்பத்திற்காக உழைக்கும் மனிதனுக்குக் கைதட்டல் தேவையில்லை. உணவு மேசையே அவனது கைதட்டல்.",
      "c1.q2":    "அற்புதங்களை நம்பாதே, என்னை நம்பு.",
      "c1.h2":    "இரண்டாவது வரி",
      "c1.p2":    "அற்புதம் என்பது எதுவும் செய்யாதிருப்பதற்கான ஒரு அழகான சாக்கு. அது ஒழுக்கத்தையும் கேட்காது, பொறுமையையும் கேட்காது, திறமையையும் கேட்காது. நம்பிக்கை அதற்கு எதிரானது — அது ஒரு மனிதனின் பெயர் எழுதப்பட்ட ஒரு வாக்குறுதி. இந்த வரி ஒன்றைத் தெளிவாகச் சொல்கிறது: அதிர்ஷ்டத்தை நம்பு என்று என்னிடம் சொல்லாதே. நேரத்திற்கு வரும், ஒவ்வொரு முறையும், யாரும் பார்க்காமலே வரும் வேலையை நம்பு என்று சொல்.",
      "c1.q3":    "இன்றைய இரவை மதிப்பிடு, நாளை விடியல்.",
      "c1.h3":    "மூன்றாவது வரி",
      "c1.p3":    "இன்றைய இரவு ஏற்கனவே இங்கே உள்ளது. விடியல் ஒரு வாக்குறுதி மட்டுமே. பெரும்பாலான மக்கள் நிகழ்காலத்தை ஒரு சிறந்த நிகழ்காலத்திற்காகக் காத்திருந்து கழிக்கிறார்கள், அந்தச் சிறந்த தருணம் வரும்போது அமைதியாக இருக்க மறந்துவிட்டார்கள். இந்த வரி ஒரு அமைதியான கட்டளை: உன்னிடம் இருப்பதை, இருக்கும் வரை பிடித்துக்கொள். காலை வரும் — ஆனால் இந்த இரவு திரும்பி வராது.",
      "c1.end":   "— அத்தியாயம் ஒன்றின் முடிவு —",
      "nav.next1":"அடுத்து — பணத்தின் உளவியல் →",

      "c2.label": "அத்தியாயம் இரண்டு",
      "c2.title": "பணத்தின் உளவியல்",
      "c2.q1":    "பணத்தில் சிறப்பாகச் செயல்படுவது நீ எவ்வளவு புத்திசாலி என்பதை விட, நீ எப்படி நடந்துகொள்கிறாய் என்பதோடு அதிகம் தொடர்புடையது.",
      "c2.p1":    "பணம் கணிதப் பிரச்சினை அல்ல. அது கணித உடை அணிந்த நடத்தைப் பிரச்சினை. ஒரே சம்பளம், ஒரே நகரம், ஒரே கல்வி கொண்ட இருவர் நாற்பது ஆண்டுகள் வித்தியாசத்தில் முடியலாம் — ஒருவர் புத்திசாலி என்பதால் அல்ல, மாறாக யாரும் பார்க்காதபோது ஒருவர் வித்தியாசமாக நடந்துகொண்டதால்.",
      "c2.h1":    "காரில் இருக்கும் மனிதன்",
      "c2.p2":    "விலை உயர்ந்த காரில் இருப்பவனைப் பார்த்து 'அவன் அற்புதம்' என்று யாரும் நினைப்பதில்லை. அவர்கள் அவனைப் பார்த்து நினைக்கிறார்கள், 'அந்தக் கார் என்னிடம் இருந்தால், மக்கள் என்னை இப்படிப் பார்ப்பார்கள்.' கார் ஒருபோதும் முக்கியமல்ல. கார் தவறான மனிதனை நோக்கி எறியப்பட்ட ஒரு விருப்பம். செல்வம் என்பது நீ பார்க்காதது — செலவழிக்காத பணம், வாங்காத பொருள், அமைதியாகக் கடக்க விடப்பட்ட ஆண்டுகள்.",
      "c2.h2":    "அதிர்ஷ்டமும் ஆபத்தும் சகோதரர்கள்",
      "c2.p3":    "இரண்டும் உண்மை. இரண்டும் கண்ணுக்குத் தெரியாதவை. இரண்டும் யாரும் தலைப்புச் செய்தியில் சேர்க்காத பகுதிகள். அதிர்ஷ்டத்தைப் பற்றிச் சொல்லாமல் வெற்றியை விளக்குபவன், அல்லது ஆபத்தைப் பற்றிச் சொல்லாமல் தோல்வியை விளக்குபவன் — உனக்கு ஒரு கதை சொல்கிறான், உண்மையை அல்ல. பயனுள்ள கேள்வி ஒருபோதும் 'அந்த மனிதன் சரியா?' என்பதல்ல. 'அதில் எவ்வளவு மீண்டும் செய்யக்கூடியது?' என்பதே.",
      "c2.q2":    "போதும் என்பது ஒரு எண் அல்ல. அது ஒரு முடிவு.",
      "c2.h3":    "போதும்",
      "c2.p4":    "மனம் திடீரென 'இது போதும்' என்று சொல்லும் எண் எதுவும் இல்லை. ஏணி ஒருபோதும் முடிவதில்லை; அது மட்டும் உயர்ந்து தரையிலிருந்து விலகுகிறது. எனவே ஒரு மனிதன் தானே கோட்டை வரைய வேண்டும் — ஒரு முறை, தெளிவாக, சத்தமாக — பிறகு வாழ்நாள் முழுவதும் அந்தக் கோட்டைக் காக்க வேண்டும். அந்தக் கோட்டின் பெயர் போதும். அதற்கு மேல் எல்லாம் லட்சியம். அதற்குக் கீழ் எல்லாம் பயம்.",
      "c2.h4":    "மிக வலிமையான சக்தி — காலம்",
      "c2.p5":    "பணத்தில் மிகப்பெரிய சக்தி வருமானம் அல்ல. அது ஆண்டுகள். முப்பது ஆண்டுகள் நீடிக்கும் ஒரு சாதாரண வருமானம் ஐந்து ஆண்டுகள் நீடிக்கும் ஒரு சிறந்த வருமானத்தை வெல்லும். இதனால்தான் பெரும்பாலானவர்களின் மிக வலிமையான நிதி முடிவு சலிப்பானது: சீக்கிரம் தொடங்கு, அதைத் தனியாக விடு, எந்தச் சம்பளமும் செய்ய முடியாத பகுதியை கூட்டு வளர்ச்சி செய்யட்டும்.",
      "c2.q3":    "பணம் கொடுக்கும் மிக உயர்ந்த ஈவுத்தொகை உனது சொந்த நேரத்தின் மீதான சுதந்திரம்.",
      "c2.h5":    "சுதந்திரம்",
      "c2.p6":    "பணத்தின் சிறந்த பலன் கார், வீடு அல்லது கடிகாரம் அல்ல. காலையில் எழுந்து நாள் எப்படி இருக்கும் என்பதை முடிவு செய்யும் திறன். அதுவே உண்மையான ஈவுத்தொகை. மற்றவை எல்லாம் பொதி.",
      "c2.end":   "— அத்தியாயம் இரண்டின் முடிவு —",
      "nav.prev1":"← முந்தைய — எல்லாமே குடும்பத்திற்கே",
      "nav.next2":"அடுத்து — அணு பழக்கங்கள் →",

      "c3.label": "அத்தியாயம் மூன்று",
      "c3.title": "அணு பழக்கங்கள்",
      "c3.q1":    "நீ உனது இலக்குகளின் அளவுக்கு உயர்வதில்லை. நீ உனது அமைப்புகளின் அளவுக்கு விழுகிறாய்.",
      "c3.p1":    "இலக்குகள் அனைவருக்கும் உண்டு. ஜனவரியில் ஜிம் இலக்குகளால் நிரம்பியிருக்கும், மார்ச்சில் காலியாகும். ஜூனிலும் அங்கே நிற்பவனை வேறுபடுத்துவது ஊக்கம் அல்ல — ஒரு அமைப்பு: ஒரு நேரம், ஒரு இடம், கதவருகே ஏற்கனவே பேக் செய்யப்பட்ட பை. இலக்குகள் திசையை முடிவு செய்கின்றன. அமைப்புகள் வேகத்தை முடிவு செய்கின்றன.",
      "c3.h1":    "ஒரு சதவீதம்",
      "c3.p2":    "ஒரு சதவீதம் சிறந்தது இன்று கண்ணுக்குத் தெரியாது. ஆண்டில் அதை அடையாளம் காணவும் முடியாது. இதுவே முழுத் தந்திரம், இதுவே முழுப் பிரச்சினையும்: கூட்டு வளர்ச்சியால் முன்னேற்றம் மிக நீண்ட நேரம் எதுவும் போலத் தெரியாது, பிறகு அதிர்ஷ்டம் போலத் தெரியும். கணிதம் மாறவில்லை. பொறுமை மாறியது.",
      "c3.h2":    "பள்ளத்தாக்கு",
      "c3.p3":    "பெரும்பாலான முடிவுகள் தாமதமாக வருகின்றன. நீ வேலை செய்கிறாய், எதுவும் நடக்கவில்லை. மீண்டும் செய்கிறாய், எதுவும் நடக்கவில்லை. இந்தச் சலிப்பான நடுப்பகுதிதான் கிட்டத்தட்ட அனைவரும் வெளியேறும் இடம் — முறை தோல்வியடைந்ததால் அல்ல, மாறாக அவர்கள் ஏமாற்றத்தின் பள்ளத்தாக்கில் நின்று அதை முடிவெட்டு என்று நினைத்ததால்.",
      "c3.q2":    "ஒவ்வொரு செயலும் நீ ஆக விரும்பும் மனிதனுக்கான ஒரு வாக்கு.",
      "c3.h3":    "முடிவுக்கு முன் அடையாளம்",
      "c3.p4":    "மாறுவதற்கு இரண்டு வழிகள் உள்ளன. நீ ஒரு முடிவைப் பெற முயற்சி செய்யலாம் — அல்லது ஒரு வகை மனிதனாக மாற முயற்சி செய்யலாம். முதல் முடிவு வந்தவுடன் முடிந்துவிடும். இரண்டாவது தொடர்கிறது, ஏனெனில் அதற்கு முடிவுக்கோடு இல்லை. ஒவ்வொரு சிறிய செயலும் ஒரு வாக்குச்சீட்டு. ஒரு வாக்கு தேர்தலைத் தீர்மானிக்காது, ஆனால் வாக்குகள் சேர்ந்து ஒரு 'நான்' ஆகின்றன.",
      "c3.h4":    "நான்கு சட்டங்கள்",
      "c3.p5":    "தெளிவாக்கு: பழக்கத்திற்கு ஒரு நேரமும் இடமும் இருக்க வேண்டும், இல்லையெனில் அது ஒரு விருப்பம். கவர்ச்சிகரமாக்கு: அடுத்து செய்ய வேண்டியதை ஏற்கனவே விரும்புவதற்கு அடுத்து வை. எளிதாக்கு: தொடங்க எதுவும் செலவாகாத அளவுக்கு உராய்வைக் குறை. திருப்திகரமாக்கு: தண்டிக்கப்படுவது கைவிடப்படுகிறது; பரிசளிக்கப்படுவது திரும்பச் செய்யப்படுகிறது.",
      "c3.h5":    "சூழல் விருப்பத்தை வெல்லும்",
      "c3.p6":    "ஒழுக்கம் மிகைப்படுத்தப்படுகிறது. வடிவமைப்பு குறைமதிப்பிடப்படுகிறது. வீட்டில் சிகரெட் வைத்திருக்காதவன் இழுப்பறையில் பாக்கெட் வைத்திருப்பவனை விட வலிமையானவன் அல்ல — அவன் சண்டை போட வேண்டியதில்லை என்று வாழ்க்கையை அமைத்துக்கொண்டான். அறையை மாற்று, நடத்தை அறையைப் பின்தொடரும்.",
      "c3.end":   "— அத்தியாயம் மூன்றின் முடிவு —",
      "nav.prev2":"← முந்தைய — பணத்தின் உளவியல்"
    },

    /* --------------------------------------------------------- TELUGU */
    te: {
      "brand.title": "కుటుంబ రాజ్యాంగం",
      "brand.sub":   "జీవితం నేర్పిన కఠిన పాఠాల చిన్న పుస్తకం",
      "ui.language": "భాష",
      "drawer.title": "భాషను ఎంచుకోండి",
      "drawer.sub":   "పూర్తి అనువాదం — ప్రతి వాక్యం, శీర్షిక, బటన్",
      "drawer.search": "భాషను వెతకండి…",
      "c1.label": "అధ్యాయం ఒకటి",
      "c1.title": "అంతా కుటుంబం కోసమే",
      "c1.q1":    "అంతా కుటుంబం కోసమే, కుటుంబమే మొదట.",
      "c1.h1":    "మొదటి వాక్యం",
      "c1.p1":    "ప్రతి గంట పని, ప్రతి గంట నిరీక్షణ, చీకట్లో తీసుకున్న ప్రతి నిశ్శబ్ద ప్రమాదం — అన్నీ ఒకే చిరునామా వైపు చూపిస్తాయి: కుటుంబం. అలా చెప్పడం ఫ్యాషన్ అని కాదు, మిగతావన్నీ పడిపోయినప్పుడు నిలబడేది అదే కాబట్టి. కుటుంబం కోసం పనిచేసే మనిషికి చప్పట్లు అవసరం లేదు. భోజన బల్లే అతని చప్పట్లు.",
      "c1.q2":    "అద్భుతాలను నమ్మకు, నన్ను నమ్ము.",
      "c1.h2":    "రెండవ వాక్యం",
      "c1.p2":    "అద్భుతం అంటే ఏమీ చేయకపోవడానికి ఒక అందమైన సాకు. అది క్రమశిక్షణ అడగదు, ఓపిక అడగదు, నైపుణ్యం అడగదు. నమ్మకం దానికి వ్యతిరేకం — అది ఒక మనిషి పేరు సంతకం చేసిన వాగ్దానం. ఈ వాక్యం ఒకటి స్పష్టంగా చెబుతుంది: అదృష్టాన్ని నమ్మమని నన్ను అడగకు. సమయానికి వచ్చే పనిని, ప్రతిసారీ, ఎవరూ చూడకుండానే వచ్చే పనిని నమ్మమని అడుగు.",
      "c1.q3":    "ఈ రాత్రిని గౌరవించు, రేపు వెలుగు.",
      "c1.h3":    "మూడవ వాక్యం",
      "c1.p3":    "ఈ రాత్రి ఇప్పటికే ఇక్కడ ఉంది. వెలుగు కేవలం ఒక వాగ్దానం. చాలామంది వర్తమానాన్ని మెరుగైన వర్తమానం కోసం ఎదురుచూస్తూ గడిపేస్తారు, ఆ మెరుగైన క్షణం వచ్చేసరికి నిశ్చలంగా ఉండటం మర్చిపోతారు. ఈ వాక్యం ఒక నిశ్శబ్ద ఆదేశం: నీ దగ్గర ఉన్నదాన్ని, ఉన్నంతకాలం పట్టుకో. ఉదయం వస్తుంది — కానీ ఈ రాత్రి తిరిగి రాదు.",
      "c1.end":   "— అధ్యాయం ఒకటి ముగింపు —",
      "nav.next1":"తదుపరి — డబ్బు మనస్తత్వం →",

      "c2.label": "అధ్యాయం రెండు",
      "c2.title": "డబ్బు మనస్తత్వం",
      "c2.q1":    "డబ్బుతో బాగా చేయడం నువ్వు ఎంత తెలివైనవాడివి అనే దానితో తక్కువ సంబంధం, నువ్వు ఎలా ప్రవర్తిస్తావు అనే దానితో ఎక్కువ సంబంధం.",
      "c2.p1":    "డబ్బు గణిత సమస్య కాదు. అది గణిత దుస్తులు ధరించిన ప్రవర్తన సమస్య. ఒకే జీతం, ఒకే నగరం, ఒకే చదువు ఉన్న ఇద్దరు నలభై సంవత్సరాల దూరంలో ముగించవచ్చు — ఒకరు తెలివైనవాడు కాబట్టి కాదు, ఎవరూ చూడనప్పుడు ఒకరు భిన్నంగా ప్రవర్తించాడు కాబట్టి.",
      "c2.h1":    "కారులో మనిషి",
      "c2.p2":    "ఖరీదైన కారులో ఉన్నవాడిని చూసి 'అతను అద్భుతం' అని ఎవరూ అనుకోరు. వాళ్ళు అతన్ని చూసి అనుకుంటారు, 'ఆ కారు నా దగ్గర ఉంటే, జనం నన్ను ఇలా చూస్తారు.' కారు ఎప్పుడూ ముఖ్యం కాదు. కారు తప్పు మనిషి మీద గురిపెట్టిన కోరిక. సంపద అంటే నువ్వు చూడనిది — ఖర్చు చేయని డబ్బు, కొనని వస్తువు, నిశ్శబ్దంగా గడవడానికి అనుమతించిన సంవత్సరాలు.",
      "c2.h2":    "అదృష్టం, ప్రమాదం సోదరులు",
      "c2.p3":    "రెండూ నిజం. రెండూ కనిపించవు. రెండూ ఎవరూ హెడ్‌లైన్‌లో పెట్టని భాగాలు. అదృష్టాన్ని ప్రస్తావించకుండా విజయాన్ని వివరించేవాడు, లేదా ప్రమాదాన్ని ప్రస్తావించకుండా ఓటమిని వివరించేవాడు — నీకు ఒక కథ చెబుతున్నాడు, నిజం కాదు. ఉపయోగకరమైన ప్రశ్న ఎప్పుడూ 'ఆ మనిషి సరైనవాడా?' కాదు. 'అందులో ఎంత పునరావృతం చేయగలిగేది?'",
      "c2.q2":    "చాలు అనేది ఒక సంఖ్య కాదు. అది ఒక నిర్ణయం.",
      "c2.h3":    "చాలు",
      "c2.p4":    "మనసు అకస్మాత్తుగా 'ఇది చాలు' అని చెప్పే సంఖ్య ఏదీ లేదు. నిచ్చెన ఎప్పుడూ ముగియదు; అది ఎక్కువ ఎత్తుగా, నేలకు దూరంగా మారుతుంది. అందుకే మనిషి తనే గీత గీయాలి — ఒకసారి, స్పష్టంగా, బిగ్గరగా — ఆ తర్వాత జీవితాంతం ఆ గీతను కాపాడుకోవాలి. ఆ గీత పేరు చాలు. దాని పైన అంతా ఆశయం. దాని కింద అంతా భయం.",
      "c2.h4":    "అత్యంత శక్తివంతమైన శక్తి — కాలం",
      "c2.p5":    "డబ్బులో అతిపెద్ద శక్తి రిటర్న్ కాదు. అది సంవత్సరాలు. ముప్పై సంవత్సరాలు నిలిచిన సాధారణ రిటర్న్ ఐదు సంవత్సరాలు నిలిచిన అద్భుత రిటర్న్‌ను ఓడిస్తుంది. అందుకే చాలామంది అత్యంత శక్తివంతమైన ఆర్థిక నిర్ణయం బోరింగ్‌గా ఉంటుంది: ముందుగా ప్రారంభించు, దాన్ని ఒంటరిగా వదిలేయి, ఏ జీతం చేయలేని భాగాన్ని కాంపౌండింగ్ చేయనివ్వు.",
      "c2.q3":    "డబ్బు ఇచ్చే అత్యున్నత డివిడెండ్ నీ సొంత సమయంపై స్వేచ్ఛ.",
      "c2.h5":    "స్వేచ్ఛ",
      "c2.p6":    "డబ్బు ఇచ్చే ఉత్తమ ఫలితం కారు, ఇల్లు లేదా గడియారం కాదు. ఉదయం లేచి రోజు ఎలా ఉండాలో నిర్ణయించుకునే సామర్థ్యం. అదే నిజమైన డివిడెండ్. మిగతావన్నీ ప్యాకేజింగ్.",
      "c2.end":   "— అధ్యాయం రెండు ముగింపు —",
      "nav.prev1":"← మునుపటి — అంతా కుటుంబం కోసమే",
      "nav.next2":"తదుపరి — అణు అలవాట్లు →",

      "c3.label": "అధ్యాయం మూడు",
      "c3.title": "అణు అలవాట్లు",
      "c3.q1":    "నువ్వు నీ లక్ష్యాల స్థాయికి ఎదగవు. నువ్వు నీ వ్యవస్థల స్థాయికి పడతావు.",
      "c3.p1":    "లక్ష్యాలు అందరికీ ఉంటాయి. జనవరిలో జిమ్ లక్ష్యాలతో నిండి ఉంటుంది, మార్చి నాటికి ఖాళీ అవుతుంది. జూన్‌లో కూడా అక్కడ నిలబడినవాడిని ప్రేరణ వేరు చేయదు — ఒక వ్యవస్థ వేరు చేస్తుంది: ఒక సమయం, ఒక స్థలం, తలుపు దగ్గర ముందే ప్యాక్ చేసిన బ్యాగ్. లక్ష్యాలు దిశను నిర్ణయిస్తాయి. వ్యవస్థలు వేగాన్ని నిర్ణయిస్తాయి.",
      "c3.h1":    "ఒక శాతం",
      "c3.p2":    "ఒక శాతం మెరుగుదల ఈ రోజు కనిపించదు. సంవత్సరంలో గుర్తించలేము. ఇదే మొత్తం ఉపాయం, ఇదే మొత్తం సమస్య: కాంపౌండింగ్‌తో మెరుగుదల చాలా కాలం ఏమీలా కనిపించదు, ఆ తర్వాత అదృష్టంలా కనిపిస్తుంది. గణితం మారలేదు. ఓపిక మారింది.",
      "c3.h2":    "లోయ",
      "c3.p3":    "చాలా ఫలితాలు ఆలస్యంగా వస్తాయి. నువ్వు పని చేస్తావు, ఏమీ జరగదు. మళ్ళీ చేస్తావు, ఏమీ జరగదు. ఈ బోరింగ్ మధ్య భాగమే దాదాపు అందరూ వెళ్ళిపోయే చోటు — పద్ధతి విఫలమైంది కాదు, వాళ్ళు నిరాశ లోయలో నిలబడి దాన్ని డెడ్ ఎండ్ అనుకున్నారు.",
      "c3.q2":    "ప్రతి చర్య నువ్వు కావాలనుకునే మనిషికి ఒక ఓటు.",
      "c3.h3":    "ఫలితానికి ముందు గుర్తింపు",
      "c3.p4":    "మారడానికి రెండు మార్గాలు. నువ్వు ఫలితం పొందడానికి ప్రయత్నించవచ్చు — లేదా ఒక రకమైన మనిషిగా మారడానికి ప్రయత్నించవచ్చు. మొదటిది ఫలితం వచ్చాక ముగుస్తుంది. రెండవది కొనసాగుతుంది, ఎందుకంటే దానికి ఫినిష్ లైన్ లేదు. ప్రతి చిన్న చర్య ఒక బ్యాలెట్. ఒక ఓటు ఎన్నికను నిర్ణయించదు, కానీ ఓట్లు కలిసి ఒక 'నేను' అవుతాయి.",
      "c3.h4":    "నాలుగు చట్టాలు",
      "c3.p5":    "స్పష్టం చేయి: అలవాటుకు ఒక సమయం, ఒక స్థలం ఉండాలి, లేకపోతే అది ఒక కోరిక. ఆకర్షణీయం చేయి: తదుపరి చేయవలసినదాన్ని ఇప్పటికే ఇష్టపడేదానికి పక్కన పెట్టు. సులభం చేయి: ప్రారంభించడానికి ఏమీ ఖర్చు కానంతగా ఘర్షణను తగ్గించు. సంతృప్తికరం చేయి: శిక్షించబడేది వదిలేయబడుతుంది; బహుమతి పొందేది పునరావృతమవుతుంది.",
      "c3.h5":    "పరిసరాలు సంకల్పాన్ని ఓడిస్తాయి",
      "c3.p6":    "క్రమశిక్షణ అతిగా పొగడబడుతుంది. డిజైన్ తక్కువగా అంచనా వేయబడుతుంది. ఇంట్లో సిగరెట్ పెట్టుకోనివాడు సొరుగులో ప్యాకెట్ పెట్టుకున్నవాడి కంటే బలవంతుడు కాదు — అతను పోరాడాల్సిన అవసరం లేకుండా జీవితాన్ని అమర్చుకున్నాడు. గదిని మార్చు, ప్రవర్తన గదిని అనుసరిస్తుంది.",
      "c3.end":   "— అధ్యాయం మూడు ముగింపు —",
      "nav.prev2":"← మునుపటి — డబ్బు మనస్తత్వం"
    },

    /* -------------------------------------------------------- MARATHI */
    mr: {
      "brand.title": "कुटुंबाचे संविधान",
      "brand.sub":   "आयुष्याच्या कठीण धड्यांचे छोटे पुस्तक",
      "ui.language": "भाषा",
      "drawer.title": "भाषा निवडा",
      "drawer.sub":   "संपूर्ण भाषांतर — प्रत्येक वाक्य, शीर्षक, बटण",
      "drawer.search": "भाषा शोधा…",
      "c1.label": "अध्याय एक",
      "c1.title": "सगळं कुटुंबासाठी आहे",
      "c1.q1":    "सगळं कुटुंबासाठी आहे, कुटुंब पहिलं.",
      "c1.h1":    "पहिली ओळ",
      "c1.p1":    "प्रत्येक तासाचं काम, प्रत्येक तासाची वाट, अंधारात घेतलेला प्रत्येक शांत धोका — सगळं एकाच पत्त्याकडे बोट दाखवतं: कुटुंब. असं म्हणणं फॅशन आहे म्हणून नाही, तर कारण जेव्हा बाकी सगळं पडतं, तेव्हाही जे उभं राहतं, तेच ते. कुटुंबासाठी काम करणाऱ्या माणसाला टाळ्यांची गरज नसते. जेवणाचं टेबलच त्याच्या टाळ्या आहेत.",
      "c1.q2":    "चमत्कारांवर विश्वास ठेवू नको, माझ्यावर ठेव.",
      "c1.h2":    "दुसरी ओळ",
      "c1.p2":    "चमत्कार म्हणजे काहीच न करण्याचं सुंदर कारण. तो शिस्त मागत नाही, संयम मागत नाही, कौशल्य मागत नाही. विश्वास त्याच्या उलट आहे — तो एखाद्या माणसाचं नाव सही केलेलं वचन आहे. ही ओळ एक गोष्ट स्पष्ट सांगते: नशिबावर विश्वास ठेवायला मला सांगू नको. वेळेवर येणाऱ्या, प्रत्येक वेळी, कोणी न पाहताही येणाऱ्या कामावर विश्वास ठेवायला सांग.",
      "c1.q3":    "आजच्या रात्रीची कदर कर, उद्या पहाट आहे.",
      "c1.h3":    "तिसरी ओळ",
      "c1.p3":    "आजची रात्र आधीच इथे आहे. पहाट फक्त एक वचन आहे. बहुतेक लोक वर्तमानाला चांगल्या वर्तमानाच्या प्रतीक्षेत घालवतात, आणि तो चांगला क्षण येतो तेव्हा ते स्थिर राहायला विसरलेले असतात. ही ओळ शांत सूचना आहे: जे तुझ्याकडे आहे ते असेपर्यंत धरून ठेव. सकाळ येईल — पण ही रात्र परत येणार नाही.",
      "c1.end":   "— अध्याय एकाचा शेवट —",
      "nav.next1":"पुढे — पैशांचं मानसशास्त्र →",

      "c2.label": "अध्याय दोन",
      "c2.title": "पैशांचं मानसशास्त्र",
      "c2.q1":    "पैशांमध्ये चांगलं करणं हे तू किती हुशार आहेस याच्याशी कमी जोडलेलं आहे, आणि तू कसा वागतोस याच्याशी जास्त जोडलेलं आहे.",
      "c2.p1":    "पैसा गणिताची समस्या नाही. तो गणिताचा पोशाख घातलेली वर्तनाची समस्या आहे. एकच पगार, एकच शहर, एकच शिक्षण असलेले दोन लोक चाळीस वर्षांच्या अंतरावर पोहोचू शकतात — एक जास्त हुशार होता म्हणून नाही, तर कोणी पाहत नसताना एकाने वेगळं वागलं म्हणून.",
      "c2.h1":    "गाडीवाला माणूस",
      "c2.p2":    "महागड्या गाडीत बसलेल्या माणसाला पाहून 'तो प्रभावी आहे' असं कोणीच विचारत नाही. लोक त्याला पाहून विचारतात, 'जर ती गाडी माझ्याकडे असती, तर लोक मला असं पाहत.' गाडी कधीच मुद्दा नव्हता. गाडी एक इच्छा आहे जी चुकीच्या माणसावर धरलेली आहे. संपत्ती म्हणजे जे तू पाहत नाहीस — जे पैसे खर्च झाले नाहीत, जी वस्तू विकत घेतली नाही, जी वर्षं शांतपणे जाऊ दिली.",
      "c2.h2":    "नशीब आणि धोका भाऊ आहेत",
      "c2.p3":    "दोन्ही खरे आहेत. दोन्ही अदृश्य आहेत. दोन्ही कथेचे भाग आहेत जे कोणी हेडलाइनमध्ये टाकत नाही. जो नशिबाचा उल्लेख न करता यश समजावून सांगतो, किंवा धोक्याचा उल्लेख न करता अपयश — तो तुला एक कथा सांगत आहे, सत्य नाही. उपयुक्त प्रश्न कधीच 'तो माणूस बरोबर होता का?' नाही. 'त्यातून किती पुनरावृत्ती करता येऊ शकेल?' हा आहे.",
      "c2.q2":    "पुरेसं ही कोणतीही संख्या नाही. तो एक निर्णय आहे.",
      "c2.h3":    "पुरेसं",
      "c2.p4":    "मन अचानक 'हे पुरेसं आहे' म्हणेल अशी कोणतीही संख्या नाही. शिडी कधीच संपत नाही; ती फक्त उंच होते आणि जमिनीपासून दूर जाते. म्हणून माणसाला स्वतः रेषा आखावी लागते — एकदा, स्पष्टपणे, मोठ्याने — आणि मग आयुष्यभर ती रेषा सांभाळावी लागते. त्या रेषेचं नाव पुरेसं. तिच्या वर सगळी महत्त्वाकांक्षा. तिच्या खाली सगळी भीती.",
      "c2.h4":    "सर्वात शक्तिशाली शक्ती — वेळ",
      "c2.p5":    "पैशांमधली सर्वात मोठी शक्ती परतावा नाही. ती वर्षं आहेत. तीस वर्षं टिकलेला साधारण परतावा पाच वर्षं टिकलेल्या शानदार परताव्याला हरवतो. म्हणूनच बहुतेक लोकांचा सर्वात शक्तिशाली आर्थिक निर्णय कंटाळवाणा असतो: लवकर सुरुवात कर, त्याला एकटं सोड, आणि कोणताही पगार करू शकत नाही तो भाग कंपाउंडिंगला करू दे.",
      "c2.q3":    "पैसा देतो तो सर्वोच्च लाभांश म्हणजे स्वतःच्या वेळेवर स्वातंत्र्य.",
      "c2.h5":    "स्वातंत्र्य",
      "c2.p6":    "पैशांचं सर्वोत्तम फळ गाडी, घर किंवा घड्याळ नाही. ते म्हणजे सकाळी उठून दिवस कसा असेल हे ठरवण्याची क्षमता. हाच खरा लाभांश. बाकी सगळं पॅकेजिंग आहे.",
      "c2.end":   "— अध्याय दोनाचा शेवट —",
      "nav.prev1":"← मागील — सगळं कुटुंबासाठी आहे",
      "nav.next2":"पुढे — अणु सवयी →",

      "c3.label": "अध्याय तीन",
      "c3.title": "अणु सवयी",
      "c3.q1":    "तू तुझ्या ध्येयांच्या पातळीपर्यंत उठत नाहीस. तू तुझ्या प्रणालींच्या पातळीपर्यंत पडतोस.",
      "c3.p1":    "ध्येयं सगळ्यांना असतात. जानेवारीत जिम ध्येयांनी भरलेलं असतं आणि मार्चपर्यंत रिकामं. जो माणूस जूनमध्येही तिथे उभा असतो, त्याला प्रेरणा वेगळं करत नाही — त्याला एक प्रणाली वेगळं करते: एक वेळ, एक जागा, दाराजवळ आधीच भरलेली बॅग. ध्येयं दिशा ठरवतात. प्रणाली वेग ठरवतात.",
      "c3.h1":    "एक टक्का",
      "c3.p2":    "एक टक्का चांगलं आज अदृश्य आहे. वर्षभरात ते ओळखताही येत नाही. हीच पूर्ण युक्ती, आणि हीच पूर्ण समस्या: कंपाउंडिंगने सुधारणा खूप काळ काहीच वाटत नाही, आणि मग नशीबासारखी वाटते. गणित बदललं नाही. संयम बदलला.",
      "c3.h2":    "दरी",
      "c3.p3":    "बहुतेक निकाल उशिरा येतात. तू काम करतोस आणि काहीच होत नाही. पुन्हा करतोस आणि काहीच होत नाही. हाच कंटाळवाणा मधला भाग म्हणजे जिथून जवळपास सगळे निघून जातात — पद्धत अपयशी झाली म्हणून नाही, तर ते निराशेच्या दरीत उभे होते आणि तिला मृत टोक समजले.",
      "c3.q2":    "प्रत्येक कृती हे तू होऊ इच्छित असलेल्या माणसासाठी एक मत आहे.",
      "c3.h3":    "निकालापूर्वी ओळख",
      "c3.p4":    "बदलण्याचे दोन मार्ग आहेत. तू निकाल मिळवण्याचा प्रयत्न करू शकतोस — किंवा एका प्रकारचा माणूस होण्याचा प्रयत्न करू शकतोस. पहिला निकाल आल्यावर संपतो. दुसरा चालू राहतो, कारण त्याला फिनिश लाइन नाही. प्रत्येक छोटी कृती एक मतपत्रिका आहे. एकच मत निवडणूक ठरवत नाही, पण मतं मिळून एक 'स्व' घडवतात.",
      "c3.h4":    "चार कायदे",
      "c3.p5":    "स्पष्ट कर: सवयीला एक वेळ आणि जागा हवी, नाहीतर ती एक इच्छा आहे. आकर्षक कर: पुढे जे करायचं आहे ते आधीच आवडणाऱ्याच्या शेजारी ठेव. सोपं कर: घर्षण इतकं कमी कर की सुरुवात करायला काहीच लागू नये. समाधानकारक कर: ज्याला शिक्षा होते ते सोडलं जातं; ज्याला बक्षीस मिळतं ते पुन्हा केलं जातं.",
      "c3.h5":    "वातावरण इच्छाशक्तीला हरवतं",
      "c3.p6":    "शिस्तीचं खूप कौतुक होतं. डिझाइनचं खूप कमी. जो घरात सिगारेट ठेवत नाही तो ड्रॉवरमध्ये पाकीट ठेवणाऱ्यापेक्षा मजबूत नाही — त्याने फक्त आयुष्य असं मांडलं की लढाई लढावीच लागू नये. खोली बदल, वर्तन खोलीच्या मागे येईल.",
      "c3.end":   "— अध्याय तीनचा शेवट —",
      "nav.prev2":"← मागील — पैशांचं मानसशास्त्र"
    },

    /* -------------------------------------------------------- PUNJABI */
    pa: {
      "brand.title": "ਪਰਿਵਾਰ ਦਾ ਸੰਵਿਧਾਨ",
      "brand.sub":   "ਜ਼ਿੰਦਗੀ ਦੇ ਕਠਿਨ ਸਬਕਾਂ ਦੀ ਇੱਕ ਛੋਟੀ ਕਿਤਾਬ",
      "ui.language": "ਭਾਸ਼ਾ",
      "drawer.title": "ਭਾਸ਼ਾ ਚੁਣੋ",
      "drawer.sub":   "ਪੂਰਾ ਅਨੁਵਾਦ — ਹਰ ਵਾਕ, ਸਿਰਲੇਖ, ਬਟਨ",
      "drawer.search": "ਭਾਸ਼ਾ ਲੱਭੋ…",
      "c1.label": "ਪਹਿਲਾ ਅਧਿਆਇ",
      "c1.title": "ਸਭ ਕੁਝ ਪਰਿਵਾਰ ਲਈ ਹੈ",
      "c1.q1":    "ਸਭ ਕੁਝ ਪਰਿਵਾਰ ਲਈ ਹੈ, ਪਰਿਵਾਰ ਪਹਿਲਾਂ।",
      "c1.h1":    "ਪਹਿਲੀ ਲਾਈਨ",
      "c1.p1":    "ਹਰ ਘੰਟੇ ਦੀ ਮਿਹਨਤ, ਹਰ ਘੰਟੇ ਦੀ ਉਡੀਕ, ਹਨੇਰੇ ਵਿੱਚ ਲਿਆ ਹਰ ਚੁੱਪ ਜੋਖਮ — ਸਭ ਇੱਕ ਹੀ ਪਤੇ ਵੱਲ ਇਸ਼ਾਰਾ ਕਰਦੇ ਹਨ: ਪਰਿਵਾਰ। ਇਹ ਕਹਿਣਾ ਫੈਸ਼ਨ ਹੈ ਇਸ ਲਈ ਨਹੀਂ, ਸਗੋਂ ਇਸ ਲਈ ਕਿ ਜਦੋਂ ਬਾਕੀ ਸਭ ਕੁਝ ਡਿੱਗ ਜਾਂਦਾ ਹੈ, ਤਦ ਵੀ ਜੋ ਖੜ੍ਹਾ ਰਹਿੰਦਾ ਹੈ, ਉਹੀ ਹੈ। ਪਰਿਵਾਰ ਲਈ ਕੰਮ ਕਰਨ ਵਾਲੇ ਆਦਮੀ ਨੂੰ ਤਾੜੀਆਂ ਦੀ ਲੋੜ ਨਹੀਂ। ਖਾਣੇ ਦੀ ਮੇਜ਼ ਹੀ ਉਸਦੀਆਂ ਤਾੜੀਆਂ ਹਨ।",
      "c1.q2":    "ਚਮਤਕਾਰਾਂ 'ਤੇ ਭਰੋਸਾ ਨਾ ਕਰ, ਮੇਰੇ 'ਤੇ ਕਰ।",
      "c1.h2":    "ਦੂਜੀ ਲਾਈਨ",
      "c1.p2":    "ਚਮਤਕਾਰ ਕੁਝ ਨਾ ਕਰਨ ਦਾ ਇੱਕ ਸੋਹਣਾ ਬਹਾਨਾ ਹੈ। ਉਹ ਨਾ ਅਨੁਸ਼ਾਸਨ ਮੰਗਦਾ ਹੈ, ਨਾ ਧੀਰਜ, ਨਾ ਹੁਨਰ। ਭਰੋਸਾ ਉਸਦਾ ਉਲਟ ਹੈ — ਇਹ ਇੱਕ ਵਾਅਦਾ ਹੈ ਜਿਸ 'ਤੇ ਕਿਸੇ ਦਾ ਨਾਮ ਲਿਖਿਆ ਹੁੰਦਾ ਹੈ। ਇਹ ਲਾਈਨ ਸਿੱਧੀ ਗੱਲ ਕਹਿੰਦੀ ਹੈ: ਮੈਨੂੰ ਇਹ ਨਾ ਕਹੋ ਕਿ ਕਿਸਮਤ 'ਤੇ ਭਰੋਸਾ ਕਰਾਂ। ਮੈਨੂੰ ਇਹ ਕਹੋ ਕਿ ਉਸ ਕੰਮ 'ਤੇ ਭਰੋਸਾ ਕਰਾਂ ਜੋ ਸਮੇਂ 'ਤੇ ਆਉਂਦਾ ਹੈ, ਹਰ ਵਾਰ, ਬਿਨਾਂ ਕਿਸੇ ਦੀ ਨਿਗਰਾਨੀ ਦੇ।",
      "c1.q3":    "ਅੱਜ ਦੀ ਰਾਤ ਦੀ ਕਦਰ ਕਰ, ਕੱਲ੍ਹ ਚਾਨਣ ਹੈ।",
      "c1.h3":    "ਤੀਜੀ ਲਾਈਨ",
      "c1.p3":    "ਅੱਜ ਦੀ ਰਾਤ ਪਹਿਲਾਂ ਹੀ ਇੱਥੇ ਹੈ। ਚਾਨਣ ਸਿਰਫ਼ ਇੱਕ ਵਾਅਦਾ ਹੈ। ਜ਼ਿਆਦਾਤਰ ਲੋਕ ਵਰਤਮਾਨ ਨੂੰ ਕਿਸੇ ਬਿਹਤਰ ਵਰਤਮਾਨ ਦੀ ਉਡੀਕ ਵਿੱਚ ਗੁਜ਼ਾਰ ਦਿੰਦੇ ਹਨ, ਅਤੇ ਜਦੋਂ ਉਹ ਬਿਹਤਰ ਪਲ ਆਉਂਦਾ ਹੈ, ਤਦ ਤੱਕ ਉਹ ਠਹਿਰਨਾ ਭੁੱਲ ਚੁੱਕੇ ਹੁੰਦੇ ਹਨ। ਇਹ ਲਾਈਨ ਇੱਕ ਚੁੱਪ ਨਿਰਦੇਸ਼ ਹੈ: ਜੋ ਤੇਰੇ ਕੋਲ ਹੈ, ਉਸਨੂੰ ਤਦ ਤੱਕ ਫੜੀ ਰੱਖ ਜਦ ਤੱਕ ਹੈ। ਸਵੇਰ ਆਵੇਗੀ — ਪਰ ਇਹ ਰਾਤ ਵਾਪਸ ਨਹੀਂ ਆਵੇਗੀ।",
      "c1.end":   "— ਪਹਿਲੇ ਅਧਿਆਇ ਦਾ ਅੰਤ —",
      "nav.next1":"ਅੱਗੇ — ਪੈਸੇ ਦਾ ਮਨੋਵਿਗਿਆਨ →",

      "c2.label": "ਦੂਜਾ ਅਧਿਆਇ",
      "c2.title": "ਪੈਸੇ ਦਾ ਮਨੋਵਿਗਿਆਨ",
      "c2.q1":    "ਪੈਸੇ ਵਿੱਚ ਚੰਗਾ ਕਰਨਾ ਇਸ ਗੱਲ ਨਾਲ ਘੱਟ ਜੁੜਿਆ ਹੈ ਕਿ ਤੂੰ ਕਿੰਨਾ ਸਮਾਰਟ ਹੈਂ, ਅਤੇ ਇਸ ਗੱਲ ਨਾਲ ਜ਼ਿਆਦਾ ਜੁੜਿਆ ਹੈ ਕਿ ਤੂੰ ਕਿਵੇਂ ਵਿਵਹਾਰ ਕਰਦਾ ਹੈਂ।",
      "c2.p1":    "ਪੈਸਾ ਗਣਿਤ ਦੀ ਸਮੱਸਿਆ ਨਹੀਂ ਹੈ। ਇਹ ਵਿਵਹਾਰ ਦੀ ਸਮੱਸਿਆ ਹੈ ਜਿਸਨੇ ਗਣਿਤ ਦਾ ਚੋਗਾ ਪਾਇਆ ਹੋਇਆ ਹੈ। ਇੱਕੋ ਤਨਖਾਹ, ਇੱਕੋ ਸ਼ਹਿਰ, ਇੱਕੋ ਪੜ੍ਹਾਈ ਵਾਲੇ ਦੋ ਲੋਕ ਚਾਲੀ ਸਾਲ ਵੱਖਰੇ ਪਹੁੰਚ ਸਕਦੇ ਹਨ — ਇਸ ਲਈ ਨਹੀਂ ਕਿ ਕੋਈ ਵੱਧ ਸਿਆਣਾ ਸੀ, ਸਗੋਂ ਇਸ ਲਈ ਕਿ ਕਿਸੇ ਨੇ ਤਦ ਵੱਖਰਾ ਵਿਵਹਾਰ ਕੀਤਾ ਜਦੋਂ ਕੋਈ ਦੇਖ ਨਹੀਂ ਰਿਹਾ ਸੀ।",
      "c2.h1":    "ਗੱਡੀ ਵਾਲਾ ਆਦਮੀ",
      "c2.p2":    "ਕੋਈ ਵੀ ਮਹਿੰਗੀ ਗੱਡੀ ਵਿੱਚ ਬੈਠੇ ਆਦਮੀ ਨੂੰ ਦੇਖ ਕੇ ਇਹ ਨਹੀਂ ਸੋਚਦਾ ਕਿ 'ਉਹ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਹੈ।' ਲੋਕ ਉਸਨੂੰ ਦੇਖ ਕੇ ਇਹ ਸੋਚਦੇ ਹਨ, 'ਜੇ ਉਹ ਗੱਡੀ ਮੇਰੇ ਕੋਲ ਹੁੰਦੀ, ਤਾਂ ਲੋਕ ਮੈਨੂੰ ਇੰਝ ਦੇਖਦੇ।' ਗੱਡੀ ਕਦੇ ਗੱਲ ਨਹੀਂ ਸੀ। ਗੱਡੀ ਇੱਕ ਖ਼ਾਹਿਸ਼ ਹੈ ਜੋ ਗ਼ਲਤ ਆਦਮੀ 'ਤੇ ਲੱਗੀ ਹੈ। ਦੌਲਤ ਉਹ ਹੈ ਜੋ ਤੂੰ ਨਹੀਂ ਦੇਖਦਾ — ਉਹ ਪੈਸਾ ਜੋ ਖ਼ਰਚ ਨਹੀਂ ਹੋਇਆ, ਉਹ ਚੀਜ਼ ਜੋ ਖ਼ਰੀਦੀ ਨਹੀਂ ਗਈ, ਉਹ ਸਾਲ ਜੋ ਚੁੱਪਚਾਪ ਬੀਤਣ ਦਿੱਤੇ ਗਏ।",
      "c2.h2":    "ਕਿਸਮਤ ਅਤੇ ਜੋਖਮ ਭਰਾ ਹਨ",
      "c2.p3":    "ਦੋਵੇਂ ਸੱਚੇ ਹਨ। ਦੋਵੇਂ ਅਦ੍ਰਿਸ਼ ਹਨ। ਦੋਵੇਂ ਕਹਾਣੀ ਦੇ ਹਿੱਸੇ ਹਨ ਜਿਨ੍ਹਾਂ ਨੂੰ ਕੋਈ ਹੈੱਡਲਾਈਨ ਵਿੱਚ ਨਹੀਂ ਪਾਉਂਦਾ। ਜੋ ਕਿਸਮਤ ਦਾ ਜ਼ਿਕਰ ਕੀਤੇ ਬਿਨਾਂ ਸਫਲਤਾ ਸਮਝਾਏ, ਜਾਂ ਜੋਖਮ ਦਾ ਜ਼ਿਕਰ ਕੀਤੇ ਬਿਨਾਂ ਅਸਫਲਤਾ — ਉਹ ਤੈਨੂੰ ਇੱਕ ਕਹਾਣੀ ਸੁਣਾ ਰਿਹਾ ਹੈ, ਸੱਚ ਨਹੀਂ। ਅਸਲ ਸਵਾਲ ਕਦੇ ਨਹੀਂ 'ਕੀ ਉਹ ਆਦਮੀ ਸਹੀ ਸੀ?' ਅਸਲ ਸਵਾਲ ਹੈ 'ਉਸ ਵਿੱਚੋਂ ਕਿੰਨਾ ਦੁਹਰਾਇਆ ਜਾ ਸਕਦਾ ਹੈ?'",
      "c2.q2":    "ਬੱਸ ਇੰਨਾ ਹੀ ਕੋਈ ਅੰਕੜਾ ਨਹੀਂ ਹੈ। ਇਹ ਇੱਕ ਫੈਸਲਾ ਹੈ।",
      "c2.h3":    "ਬੱਸ ਇੰਨਾ ਹੀ",
      "c2.p4":    "ਕੋਈ ਅਜਿਹਾ ਅੰਕੜਾ ਨਹੀਂ ਜਿਸ 'ਤੇ ਮਨ ਅਚਾਨਕ ਕਹਿ ਦੇ, 'ਇਹ ਕਾਫ਼ੀ ਹੈ।' ਪੌੜੀ ਕਦੇ ਖ਼ਤਮ ਨਹੀਂ ਹੁੰਦੀ; ਉਹ ਸਿਰਫ਼ ਉੱਚੀ ਹੁੰਦੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਜ਼ਮੀਨ ਤੋਂ ਦੂਰ। ਇਸ ਲਈ ਇਨਸਾਨ ਨੂੰ ਖ਼ੁਦ ਲਕੀਰ ਖਿੱਚਣੀ ਪੈਂਦੀ ਹੈ — ਇੱਕ ਵਾਰ, ਸਾਫ਼-ਸਾਫ਼, ਜ਼ੋਰ ਨਾਲ — ਅਤੇ ਫਿਰ ਜ਼ਿੰਦਗੀ ਭਰ ਉਸ ਲਕੀਰ ਨੂੰ ਬਚਾਉਣਾ ਪੈਂਦਾ ਹੈ। ਉਸ ਲਕੀਰ ਦਾ ਨਾਮ ਹੈ — ਬੱਸ ਇੰਨਾ ਹੀ। ਉਸ ਦੇ ਉੱਪਰ ਸਭ ਮਹੱਤਵਾਕਾਂਖੀ ਹੈ। ਉਸ ਦੇ ਹੇਠਾਂ ਸਭ ਡਰ ਹੈ।",
      "c2.h4":    "ਸਭ ਤੋਂ ਤਾਕਤਵਰ ਸ਼ਕਤੀ — ਸਮਾਂ",
      "c2.p5":    "ਪੈਸੇ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਡੀ ਸ਼ਕਤੀ ਰਿਟਰਨ ਨਹੀਂ ਹੈ। ਉਹ ਸਾਲ ਹਨ। ਤੀਹ ਸਾਲ ਟਿਕਿਆ ਇੱਕ ਸਾਧਾਰਨ ਰਿਟਰਨ ਪੰਜ ਸਾਲ ਟਿਕੇ ਇੱਕ ਸ਼ਾਨਦਾਰ ਰਿਟਰਨ ਨੂੰ ਹਰਾ ਦਿੰਦਾ ਹੈ। ਇਸ ਲਈ ਜ਼ਿਆਦਾਤਰ ਲੋਕਾਂ ਦਾ ਸਭ ਤੋਂ ਤਾਕਤਵਰ ਵਿੱਤੀ ਫੈਸਲਾ ਬੋਰਿੰਗ ਹੁੰਦਾ ਹੈ: ਜਲਦੀ ਸ਼ੁਰੂ ਕਰ, ਉਸਨੂੰ ਇਕੱਲਾ ਛੱਡ ਦੇ, ਅਤੇ ਕੰਪਾਊਂਡਿੰਗ ਨੂੰ ਉਹ ਕੰਮ ਕਰਨ ਦੇ ਜੋ ਕੋਈ ਤਨਖਾਹ ਨਹੀਂ ਕਰ ਸਕਦੀ।",
      "c2.q3":    "ਪੈਸਾ ਜੋ ਸਭ ਤੋਂ ਉੱਚਾ ਲਾਭਾਂਸ਼ ਦਿੰਦਾ ਹੈ, ਉਹ ਹੈ ਆਪਣੇ ਸਮੇਂ 'ਤੇ ਆਜ਼ਾਦੀ।",
      "c2.h5":    "ਆਜ਼ਾਦੀ",
      "c2.p6":    "ਪੈਸੇ ਦਾ ਸਭ ਤੋਂ ਵਧੀਆ ਇਨਾਮ ਕੋਈ ਗੱਡੀ, ਘਰ ਜਾਂ ਘੜੀ ਨਹੀਂ। ਉਹ ਇਹ ਹੈ ਕਿ ਸਵੇਰੇ ਉੱਠੋ ਅਤੇ ਤੈਅ ਕਰੋ ਕਿ ਦਿਨ ਕਿਹੋ ਜਿਹਾ ਲੱਗੇਗਾ। ਇਹੀ ਅਸਲ ਲਾਭਾਂਸ਼ ਹੈ। ਬਾਕੀ ਸਭ ਪੈਕੇਜਿੰਗ ਹੈ।",
      "c2.end":   "— ਦੂਜੇ ਅਧਿਆਇ ਦਾ ਅੰਤ —",
      "nav.prev1":"← ਪਿਛਲਾ — ਸਭ ਕੁਝ ਪਰਿਵਾਰ ਲਈ ਹੈ",
      "nav.next2":"ਅੱਗੇ — ਐਟੋਮਿਕ ਹੈਬਿਟਸ →",

      "c3.label": "ਤੀਜਾ ਅਧਿਆਇ",
      "c3.title": "ਐਟੋਮਿਕ ਹੈਬਿਟਸ",
      "c3.q1":    "ਤੂੰ ਆਪਣੇ ਟੀਚਿਆਂ ਦੇ ਪੱਧਰ ਤੱਕ ਨਹੀਂ ਉੱਠਦਾ। ਤੂੰ ਆਪਣੇ ਸਿਸਟਮ ਦੇ ਪੱਧਰ ਤੱਕ ਡਿੱਗਦਾ ਹੈਂ।",
      "c3.p1":    "ਟੀਚੇ ਸਭ ਦੇ ਹੁੰਦੇ ਹਨ। ਜਨਵਰੀ ਵਿੱਚ ਜਿਮ ਟੀਚਿਆਂ ਨਾਲ ਭਰਿਆ ਹੁੰਦਾ ਹੈ ਅਤੇ ਮਾਰਚ ਤੱਕ ਖ਼ਾਲੀ। ਜੋ ਇਨਸਾਨ ਜੂਨ ਵਿੱਚ ਵੀ ਉੱਥੇ ਖੜ੍ਹਾ ਮਿਲਦਾ ਹੈ, ਉਸਨੂੰ ਪ੍ਰੇਰਣਾ ਵੱਖਰਾ ਨਹੀਂ ਕਰਦੀ — ਉਸਨੂੰ ਇੱਕ ਸਿਸਟਮ ਵੱਖਰਾ ਕਰਦਾ ਹੈ: ਇੱਕ ਸਮਾਂ, ਇੱਕ ਜਗ੍ਹਾ, ਦਰਵਾਜ਼ੇ ਕੋਲ ਪਹਿਲਾਂ ਹੀ ਪੈਕ ਬੈਗ। ਟੀਚੇ ਦਿਸ਼ਾ ਤੈਅ ਕਰਦੇ ਹਨ। ਸਿਸਟਮ ਗਤੀ ਤੈਅ ਕਰਦਾ ਹੈ।",
      "c3.h1":    "ਇੱਕ ਫ਼ੀਸਦ",
      "c3.p2":    "ਇੱਕ ਫ਼ੀਸਦ ਬਿਹਤਰ ਅੱਜ ਅਦ੍ਰਿਸ਼ ਹੈ। ਸਾਲ ਭਰ ਵਿੱਚ ਇਹ ਪਛਾਣਿਆ ਵੀ ਨਹੀਂ ਜਾਂਦਾ। ਇਹੀ ਪੂਰੀ ਚਾਲ ਹੈ, ਅਤੇ ਇਹੀ ਪੂਰੀ ਸਮੱਸਿਆ ਵੀ: ਕੰਪਾਊਂਡਿੰਗ ਨਾਲ ਸੁਧਾਰ ਬਹੁਤ ਦੇਰ ਤੱਕ ਕੁਝ ਨਹੀਂ ਲੱਗਦਾ, ਅਤੇ ਫਿਰ ਕਿਸਮਤ ਵਰਗਾ ਲੱਗਦਾ ਹੈ। ਗਣਿਤ ਨਹੀਂ ਬਦਲਿਆ। ਧੀਰਜ ਬਦਲਿਆ ਹੈ।",
      "c3.h2":    "ਘਾਟੀ",
      "c3.p3":    "ਜ਼ਿਆਦਾਤਰ ਨਤੀਜੇ ਦੇਰ ਨਾਲ ਆਉਂਦੇ ਹਨ। ਤੂੰ ਕੰਮ ਕਰਦਾ ਹੈਂ ਅਤੇ ਕੁਝ ਨਹੀਂ ਹੁੰਦਾ। ਫਿਰ ਕਰਦਾ ਹੈਂ ਅਤੇ ਕੁਝ ਨਹੀਂ ਹੁੰਦਾ। ਇਹੀ ਬੋਰਿੰਗ ਵਿਚਕਾਰ ਵਾਲੀ ਜਗ੍ਹਾ ਹੈ ਜਿੱਥੋਂ ਲਗਭਗ ਸਭ ਲੋਕ ਚਲੇ ਜਾਂਦੇ ਹਨ — ਇਸ ਲਈ ਨਹੀਂ ਕਿ ਤਰੀਕਾ ਫੇਲ੍ਹ ਹੋਇਆ, ਸਗੋਂ ਇਸ ਲਈ ਕਿ ਉਹ ਨਿਰਾਸ਼ਾ ਦੀ ਘਾਟੀ ਵਿੱਚ ਖੜ੍ਹੇ ਸਨ ਅਤੇ ਉਸਨੂੰ ਮ੍ਰਿਤ ਸਿਰਾ ਸਮਝ ਬੈਠੇ।",
      "c3.q2":    "ਹਰ ਕੰਮ ਉਸ ਇਨਸਾਨ ਲਈ ਇੱਕ ਵੋਟ ਹੈ ਜੋ ਤੂੰ ਬਣਨਾ ਚਾਹੁੰਦਾ ਹੈਂ।",
      "c3.h3":    "ਨਤੀਜੇ ਤੋਂ ਪਹਿਲਾਂ ਪਛਾਣ",
      "c3.p4":    "ਬਦਲਣ ਦੇ ਦੋ ਰਾਹ ਹਨ। ਤੂੰ ਨਤੀਜਾ ਪਾਉਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰ ਸਕਦਾ ਹੈਂ — ਜਾਂ ਤੂੰ ਇੱਕ ਕਿਸਮ ਦਾ ਇਨਸਾਨ ਬਣਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰ ਸਕਦਾ ਹੈਂ। ਪਹਿਲਾ ਨਤੀਜਾ ਆਉਣ ਸਾਰ ਖ਼ਤਮ ਹੋ ਜਾਂਦਾ ਹੈ। ਦੂਜਾ ਚੱਲਦਾ ਰਹਿੰਦਾ ਹੈ, ਕਿਉਂਕਿ ਉਸਦੀ ਕੋਈ ਫ਼ਿਨਿਸ਼ ਲਾਈਨ ਨਹੀਂ। ਹਰ ਛੋਟਾ ਕੰਮ ਇੱਕ ਵੋਟ ਹੈ। ਕੋਈ ਇਕੱਲੀ ਵੋਟ ਚੋਣ ਤੈਅ ਨਹੀਂ ਕਰਦੀ, ਪਰ ਵੋਟਾਂ ਮਿਲ ਕੇ ਇੱਕ 'ਖ਼ੁਦ' ਬਣਾਉਂਦੀਆਂ ਹਨ।",
      "c3.h4":    "ਚਾਰ ਕਾਨੂਨ",
      "c3.p5":    "ਸਾਫ਼ ਬਣਾ: ਆਦਤ ਲਈ ਇੱਕ ਸਮਾਂ ਅਤੇ ਇੱਕ ਜਗ੍ਹਾ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ, ਵਰਨਾ ਉਹ ਇੱਕ ਖ਼ਾਹਿਸ਼ ਹੈ। ਆਕਰਸ਼ਕ ਬਣਾ: ਜੋ ਅਗਲਾ ਕਰਨਾ ਹੈ ਉਸਨੂੰ ਉਸ ਚੀਜ਼ ਦੇ ਨਾਲ ਰੱਖ ਜੋ ਤੈਨੂੰ ਪਹਿਲਾਂ ਹੀ ਪਸੰਦ ਹੈ। ਸੌਖਾ ਬਣਾ: ਰਗੜ ਇੰਨੀ ਘਟਾ ਕਿ ਸ਼ੁਰੂ ਕਰਨ ਵਿੱਚ ਕੁਝ ਵੀ ਨਾ ਲੱਗੇ। ਸੰਤੋਸ਼ਜਨਕ ਬਣਾ: ਜਿਸਨੂੰ ਸਜ਼ਾ ਮਿਲਦੀ ਹੈ ਉਹ ਛੱਡ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ; ਜਿਸਨੂੰ ਇਨਾਮ ਮਿਲਦਾ ਹੈ ਉਹ ਦੁਹਰਾਇਆ ਜਾਂਦਾ ਹੈ।",
      "c3.h5":    "ਮਾਹੌਲ ਇੱਛਾਸ਼ਕਤੀ ਨੂੰ ਹਰਾਉਂਦਾ ਹੈ",
      "c3.p6":    "ਅਨੁਸ਼ਾਸਨ ਦੀ ਬਹੁਤ ਤਾਰੀਫ਼ ਹੁੰਦੀ ਹੈ। ਡਿਜ਼ਾਈਨ ਦੀ ਬਹੁਤ ਘੱਟ। ਜੋ ਘਰ ਵਿੱਚ ਸਿਗਰਟ ਨਹੀਂ ਰੱਖਦਾ ਉਹ ਉਸ ਤੋਂ ਮਜ਼ਬੂਤ ਨਹੀਂ ਜੋ ਦਰਾਜ਼ ਵਿੱਚ ਰੱਖਦਾ ਹੈ — ਉਸਨੇ ਬੱਸ ਜ਼ਿੰਦਗੀ ਇੰਝ ਬਿਛਾਈ ਹੈ ਕਿ ਲੜਾਈ ਲੜਨੀ ਹੀ ਨਾ ਪਵੇ। ਕਮਰਾ ਬਦਲ, ਵਿਵਹਾਰ ਕਮਰੇ ਦੇ ਪਿੱਛੇ-ਪਿੱਛੇ ਆਵੇਗਾ।",
      "c3.end":   "— ਤੀਜੇ ਅਧਿਆਇ ਦਾ ਅੰਤ —",
      "nav.prev2":"← ਪਿਛਲਾ — ਪੈਸੇ ਦਾ ਮਨੋਵਿਗਿਆਨ"
    },

    /* ------------------------------------------------------- GUJARATI */
    gu: {
      "brand.title": "પરિવારનું બંધારણ",
      "brand.sub":   "જીવનના કઠિન પાઠોનું એક નાનું પુસ્તક",
      "ui.language": "ભાષા",
      "drawer.title": "ભાષા પસંદ કરો",
      "drawer.sub":   "સંપૂર્ણ અનુવાદ — દરેક વાક્ય, શીર્ષક, બટન",
      "drawer.search": "ભાષા શોધો…",
      "c1.label": "પ્રકરણ એક",
      "c1.title": "બધું પરિવાર માટે છે",
      "c1.q1":    "બધું પરિવાર માટે છે, પરિવાર પહેલા.",
      "c1.h1":    "પહેલી લીટી",
      "c1.p1":    "દરેક કલાકની મહેનત, દરેક કલાકની રાહ, અંધારામાં લીધેલ દરેક શાંત જોખમ — બધું એક જ સરનામા તરફ ઈશારો કરે છે: પરિવાર. એમ કહેવું ફેશન છે એટલે નહીં, પણ એટલે કે જ્યારે બાકી બધું પડી જાય છે, ત્યારે પણ જે ઊભું રહે છે, તે એ જ છે. પરિવાર માટે કામ કરતા માણસને તાળીઓની જરૂર નથી. જમવાનું ટેબલ જ તેની તાળીઓ છે.",
      "c1.q2":    "ચમત્કારો પર ભરોસો ન રાખ, મારા પર રાખ.",
      "c1.h2":    "બીજી લીટી",
      "c1.p2":    "ચમત્કાર એ કંઈ ન કરવાનું એક સુંદર બહાનું છે. તે ના શિસ્ત માંગે છે, ના ધીરજ, ના કૌશલ્ય. ભરોસો તેનાથી ઊલટો છે — તે એક વચન છે જેના પર કોઈનું નામ લખેલું હોય છે. આ લીટી એક વાત સ્પષ્ટ કહે છે: નસીબ પર ભરોસો રાખવાનું મને ન કહો. સમયસર આવતા કામ પર ભરોસો રાખવાનું કહો, દર વખતે, કોઈની નજર વગર.",
      "c1.q3":    "આજની રાતની કદર કર, કાલે અજવાળું છે.",
      "c1.h3":    "ત્રીજી લીટી",
      "c1.p3":    "આજની રાત પહેલેથી જ અહીં છે. અજવાળું ફક્ત એક વચન છે. મોટાભાગના લોકો વર્તમાનને સારા વર્તમાનની રાહમાં ગુજારી દે છે, અને જ્યારે એ સારી ક્ષણ આવે છે, ત્યારે તેઓ સ્થિર રહેવું ભૂલી ગયા હોય છે. આ લીટી એક શાંત સૂચના છે: જે તારી પાસે છે તેને ત્યાં સુધી પકડી રાખ જ્યાં સુધી છે. સવાર આવશે — પણ આ રાત પાછી નહીં આવે.",
      "c1.end":   "— પ્રકરણ એકનો અંત —",
      "nav.next1":"આગળ — પૈસાનું મનોવિજ્ઞાન →",

      "c2.label": "પ્રકરણ બે",
      "c2.title": "પૈસાનું મનોવિજ્ઞાન",
      "c2.q1":    "પૈસામાં સારું કરવું એ તું કેટલો સ્માર્ટ છે તેની સાથે ઓછું જોડાયેલું છે, અને તું કેવો વર્તાવ કરે છે તેની સાથે વધુ જોડાયેલું છે.",
      "c2.p1":    "પૈસો ગણિતની સમસ્યા નથી. તે ગણિતનો પોશાક પહેરેલી વર્તનની સમસ્યા છે. એક જ પગાર, એક જ શહેર, એક જ અભ્યાસ ધરાવતા બે લોકો ચાલીસ વર્ષના અંતરે પહોંચી શકે છે — એટલે નહીં કે કોઈ વધુ હોશિયાર હતું, પણ એટલે કે કોઈએ ત્યારે અલગ વર્તન કર્યું જ્યારે કોઈ જોઈ રહ્યું ન હતું.",
      "c2.h1":    "ગાડીવાળો માણસ",
      "c2.p2":    "મોંઘી ગાડીમાં બેઠેલા માણસને જોઈને કોઈ એમ નથી વિચારતું કે 'તે પ્રભાવશાળી છે.' લોકો તેને જોઈને એમ વિચારે છે, 'જો એ ગાડી મારી પાસે હોત, તો લોકો મને આમ જોત.' ગાડી કદી વાત નહોતી. ગાડી એક ઈચ્છા છે જે ખોટા માણસ પર લાગી છે. સંપત્તિ એ છે જે તું નથી જોતો — એ પૈસા જે ખર્ચ ન થયા, એ વસ્તુ જે ખરીદી ન થઈ, એ વર્ષો જે ચૂપચાપ પસાર થવા દીધા.",
      "c2.h2":    "નસીબ અને જોખમ ભાઈઓ છે",
      "c2.p3":    "બંને સાચા છે. બંને અદૃશ્ય છે. બંને વાર્તાના ભાગ છે જે કોઈ હેડલાઇનમાં મૂકતું નથી. જે નસીબનો ઉલ્લેખ કર્યા વગર સફળતા સમજાવે, અથવા જોખમનો ઉલ્લેખ કર્યા વગર નિષ્ફળતા — તે તને એક વાર્તા કહે છે, સત્ય નહીં. ઉપયોગી પ્રશ્ન કદી 'એ માણસ સાચો હતો?' નથી. 'એમાંથી કેટલું પુનરાવર્તન કરી શકાય?' તે છે.",
      "c2.q2":    "પૂરતું એ કોઈ સંખ્યા નથી. તે એક નિર્ણય છે.",
      "c2.h3":    "પૂરતું",
      "c2.p4":    "કોઈ એવી સંખ્યા નથી જ્યાં મન અચાનક કહે, 'આ પૂરતું છે.' સીડી કદી પૂરી થતી નથી; તે ફક્ત ઊંચી થાય છે અને જમીનથી દૂર જાય છે. તેથી માણસે પોતે લીટી દોરવી પડે છે — એક વાર, સ્પષ્ટપણે, મોટેથી — અને પછી આખી જિંદગી એ લીટી બચાવવી પડે છે. એ લીટીનું નામ પૂરતું. તેની ઉપર બધું મહત્ત્વાકાંક્ષા છે. તેની નીચે બધું ડર છે.",
      "c2.h4":    "સૌથી શક્તિશાળી શક્તિ — સમય",
      "c2.p5":    "પૈસામાં સૌથી મોટી શક્તિ રિટર્ન નથી. તે વર્ષો છે. ત્રીસ વર્ષ ટકેલું સાધારણ રિટર્ન પાંચ વર્ષ ટકેલા શાનદાર રિટર્નને હરાવે છે. એટલે જ મોટાભાગના લોકોનો સૌથી શક્તિશાળી નાણાકીય નિર્ણય કંટાળાજનક હોય છે: જલદી શરૂ કર, તેને એકલું છોડી દે, અને કંપાઉન્ડિંગને એ કામ કરવા દે જે કોઈ પગાર નથી કરી શકતો.",
      "c2.q3":    "પૈસો જે સૌથી ઊંચો ડિવિડન્ડ આપે છે તે તારા પોતાના સમય પરની સ્વતંત્રતા છે.",
      "c2.h5":    "સ્વતંત્રતા",
      "c2.p6":    "પૈસાનું શ્રેષ્ઠ ફળ કોઈ ગાડી, ઘર કે ઘડિયાળ નથી. તે એ છે કે સવારે ઊઠો અને નક્કી કરો કે દિવસ કેવો દેખાશે. આ જ ખરો ડિવિડન્ડ છે. બાકી બધું પેકેજિંગ છે.",
      "c2.end":   "— પ્રકરણ બેનો અંત —",
      "nav.prev1":"← પાછલું — બધું પરિવાર માટે છે",
      "nav.next2":"આગળ — અણુ ટેવો →",

      "c3.label": "પ્રકરણ ત્રણ",
      "c3.title": "અણુ ટેવો",
      "c3.q1":    "તું તારા લક્ષ્યોના સ્તર સુધી ઊઠતો નથી. તું તારી પ્રણાલીઓના સ્તર સુધી પડે છે.",
      "c3.p1":    "લક્ષ્યો બધાને હોય છે. જાન્યુઆરીમાં જિમ લક્ષ્યોથી ભરેલું હોય છે અને માર્ચ સુધીમાં ખાલી. જે માણસ જૂનમાં પણ ત્યાં ઊભો મળે છે, તેને પ્રેરણા અલગ પાડતી નથી — તેને એક પ્રણાલી અલગ પાડે છે: એક સમય, એક જગ્યા, દરવાજા પાસે પહેલેથી ભરેલી બેગ. લક્ષ્યો દિશા નક્કી કરે છે. પ્રણાલીઓ ઝડપ નક્કી કરે છે.",
      "c3.h1":    "એક ટકો",
      "c3.p2":    "એક ટકો સારું આજે અદૃશ્ય છે. વર્ષમાં તે ઓળખાતું પણ નથી. આ જ આખી યુક્તિ છે, અને આ જ આખી સમસ્યા પણ: કંપાઉન્ડિંગથી સુધારો ઘણા સમય સુધી કંઈ લાગતો નથી, અને પછી નસીબ જેવો લાગે છે. ગણિત બદલાયું નથી. ધીરજ બદલાઈ છે.",
      "c3.h2":    "ખીણ",
      "c3.p3":    "મોટાભાગના પરિણામો મોડા આવે છે. તું કામ કરે છે અને કંઈ થતું નથી. ફરી કરે છે અને કંઈ થતું નથી. આ જ કંટાળાજનક વચ્ચેની જગ્યા છે જ્યાંથી લગભગ બધા નીકળી જાય છે — પદ્ધતિ નિષ્ફળ ગઈ એટલે નહીં, પણ તેઓ નિરાશાની ખીણમાં ઊભા હતા અને તેને મૃત અંત સમજી બેઠા.",
      "c3.q2":    "દરેક ક્રિયા એ માણસ માટે એક મત છે જે તું બનવા માગે છે.",
      "c3.h3":    "પરિણામ પહેલાં ઓળખ",
      "c3.p4":    "બદલવાના બે રસ્તા છે. તું પરિણામ મેળવવાનો પ્રયત્ન કરી શકે છે — અથવા તું એક પ્રકારનો માણસ બનવાનો પ્રયત્ન કરી શકે છે. પહેલો પરિણામ આવતાં જ પૂરો થાય છે. બીજો ચાલુ રહે છે, કારણ કે તેની કોઈ ફિનિશ લાઇન નથી. દરેક નાનું કામ એક મતપત્રક છે. કોઈ એક મત ચૂંટણી નક્કી કરતો નથી, પણ મતો મળીને એક 'સ્વ' ઘડે છે.",
      "c3.h4":    "ચાર કાયદા",
      "c3.p5":    "સ્પષ્ટ કર: ટેવ માટે એક સમય અને જગ્યા જોઈએ, નહીં તો તે એક ઈચ્છા છે. આકર્ષક કર: આગળ જે કરવાનું છે તેને પહેલેથી ગમતી વસ્તુની બાજુમાં મૂક. સરળ કર: ઘર્ષણ એટલું ઓછું કર કે શરૂ કરવામાં કંઈ ન લાગે. સંતોષજનક કર: જેને સજા મળે છે તે છોડી દેવાય છે; જેને ઇનામ મળે છે તે પુનરાવર્તિત થાય છે.",
      "c3.h5":    "વાતાવરણ ઇચ્છાશક્તિને હરાવે છે",
      "c3.p6":    "શિસ્તની ઘણી પ્રશંસા થાય છે. ડિઝાઇનની ઘણી ઓછી. જે ઘરમાં સિગારેટ રાખતો નથી તે ડ્રોઅરમાં પેકેટ રાખનારા કરતાં મજબૂત નથી — તેણે ફક્ત જિંદગી એવી ગોઠવી છે કે લડાઈ લડવી જ ન પડે. રૂમ બદલ, વર્તન રૂમની પાછળ આવશે.",
      "c3.end":   "— પ્રકરણ ત્રણનો અંત —",
      "nav.prev2":"← પાછલું — પૈસાનું મનોવિજ્ઞાન"
    }
  };

  /* ============================ ENGINE ============================== */

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));

  const STORAGE = "tfc.lang";
  const FALLBACK = "en";

  function getSaved() { try { return localStorage.getItem(STORAGE); } catch (e) { return null; } }
  function setSaved(c) { try { localStorage.setItem(STORAGE, c); } catch (e) {} }
  function byCode(c) {
    for (let i = 0; i < LANGUAGES.length; i++) if (LANGUAGES[i].code === c) return LANGUAGES[i];
    return null;
  }
  function t(code, key) {
    const d = S[code];
    if (d && Object.prototype.hasOwnProperty.call(d, key)) return d[key];
    if (S[FALLBACK] && Object.prototype.hasOwnProperty.call(S[FALLBACK], key)) return S[FALLBACK][key];
    return "";
  }

  function applyLanguage(code) {
    if (!byCode(code)) code = FALLBACK;

    $$("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const v = t(code, key);
      if (!v) return;
      const tag = el.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") el.placeholder = v;
      else if (tag === "META") el.setAttribute("content", v);
      else el.textContent = v;
    });

    $$("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      const v = t(code, key);
      if (v) el.placeholder = v;
    });

    document.documentElement.setAttribute("lang", code);
    document.documentElement.setAttribute("data-lang", code);
    document.documentElement.setAttribute("dir", "ltr");

    $$(".lang-pill").forEach(function (p) {
      const on = p.getAttribute("data-code") === code;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-pressed", on ? "true" : "false");
      if (on && p.parentElement) {
        const offset = p.offsetLeft - p.parentElement.clientWidth / 2 + p.clientWidth / 2;
        p.parentElement.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
      }
    });

    $$(".lang-chip").forEach(function (c) {
      c.classList.toggle("is-active", c.getAttribute("data-code") === code);
    });

    const pageTitle = document.title;
    if (pageTitle) {
      let chapterKey = "";
      if ($('[data-i18n="c1.title"]')) chapterKey = "c1.title";
      else if ($('[data-i18n="c2.title"]')) chapterKey = "c2.title";
      else if ($('[data-i18n="c3.title"]')) chapterKey = "c3.title";
      if (chapterKey) document.title = t(code, chapterKey) + " — " + t(code, "brand.title");
    }

    setSaved(code);
  }

  function buildCapsule() {
    const wrap = $("#langCapsule");
    if (!wrap) return;
    const frag = document.createDocumentFragment();
    LANGUAGES.forEach(function (lang) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-pill";
      btn.setAttribute("data-code", lang.code);
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("title", lang.name);
      btn.textContent = lang.native;
      btn.addEventListener("click", function () { applyLanguage(lang.code); });
      frag.appendChild(btn);
    });
    wrap.appendChild(frag);
  }

  function buildDrawer() {
    if ($("#langDrawer")) return;

    const scrim = document.createElement("div");
    scrim.className = "lang-scrim";
    document.body.appendChild(scrim);

    const drawer = document.createElement("div");
    drawer.className = "lang-drawer";
    drawer.id = "langDrawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML =
      '<div class="drawer-inner">' +
        '<div class="drawer-head">' +
          '<div>' +
            '<h2 class="drawer-title" data-i18n="drawer.title">Choose a language</h2>' +
            '<p class="drawer-sub" data-i18n="drawer.sub">Fully translated</p>' +
          '</div>' +
          '<button type="button" class="drawer-close" aria-label="Close">&#10005;</button>' +
        '</div>' +
        '<div class="drawer-search">' +
          '<input type="text" id="langSearch" autocomplete="off" placeholder="Search a language…" data-i18n-placeholder="drawer.search" />' +
        '</div>' +
        '<div class="lang-grid" id="langGrid"></div>' +
      '</div>';
    document.body.appendChild(drawer);

    const grid = $("#langGrid", drawer);
    LANGUAGES.forEach(function (lang, idx) {
      const chip = document.createElement("button");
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

    const search = $("#langSearch", drawer);
    search.addEventListener("input", function () {
      const q = search.value.trim().toLowerCase();
      $$(".lang-chip", drawer).forEach(function (chip) {
        const lang = byCode(chip.getAttribute("data-code"));
        if (!lang) return;
        const hay = (lang.native + " " + lang.name + " " + lang.code).toLowerCase();
        chip.hidden = q.length > 0 && hay.indexOf(q) === -1;
      });
    });

    $(".drawer-close", drawer).addEventListener("click", closeDrawer);
    scrim.addEventListener("click", closeDrawer);

    window.__openDrawer = function () {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      scrim.classList.add("is-open");
      document.body.classList.add("no-scroll");
      const b = $("#translatorBtn"); if (b) b.setAttribute("aria-expanded", "true");
      const active = $(".lang-chip.is-active", drawer);
      if (active) active.scrollIntoView({ block: "nearest", behavior: "smooth" });
      search.value = "";
      $$(".lang-chip", drawer).forEach(function (c) { c.hidden = false; });
    };
    window.__closeDrawer = closeDrawer;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      scrim.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      const b = $("#translatorBtn"); if (b) b.setAttribute("aria-expanded", "false");
    }
  }

  function wireButton() {
    const btn = $("#translatorBtn");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const d = $("#langDrawer");
      if (d && d.classList.contains("is-open")) window.__closeDrawer();
      else if (window.__openDrawer) window.__openDrawer();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && window.__closeDrawer) window.__closeDrawer();
  });

  function init() {
    buildCapsule();
    buildDrawer();
    wireButton();
    const saved = getSaved();
    applyLanguage(saved && byCode(saved) ? saved : FALLBACK);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.FamilyCode = { languages: LANGUAGES, setLanguage: applyLanguage };
})();
