export const schemes = [
  {
    id: "pm-jan-dhan-yojana",
    name: { en: "PM Jan Dhan Yojana", hi: "प्रधानमंत्री जन धन योजना (PMJDY)", kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ್ ಧನ್ ಯೋಜನೆ (PMJDY)" },
    category: "Savings",
    shortDescription: {
      en: "A basic savings account to help people open a bank account and receive government support more easily.",
      hi: "एक बुनियादी बचत खाता, जिससे लोग आसानी से बैंक खाता खोलकर सरकारी सहायता प्राप्त कर सकते हैं।",
      kn: "ಸುಲಭವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯಲು ಮತ್ತು ಸರ್ಕಾರಿ ನೆರವು ಪಡೆಯಲು ಸಹಾಯ ಮಾಡುವ ಮೂಲ ಉಳಿತಾಯ ಖಾತೆ."
    },
    benefits: {
      en: ["No minimum balance requirement in many accounts", "Access to direct benefit transfers", "RuPay debit card and basic banking services"],
      hi: ["कई खातों में न्यूनतम बैलेंस की आवश्यकता नहीं", "प्रत्यक्ष लाभ हस्तांतरण की सुविधा", "RuPay डेबिट कार्ड और बुनियादी बैंकिंग सेवाएँ"],
      kn: ["ಹಲವು ಖಾತೆಗಳಲ್ಲಿ ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಅಗತ್ಯವಿಲ್ಲ", "ನೇರ ಲಾಭ ವರ್ಗಾವಣೆ ಸೌಲಭ್ಯ", "RuPay ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ಮೂಲ ಬ್ಯಾಂಕಿಂಗ್ ಸೇವೆಗಳು"]
    },
    eligibility: {
      minAge: 0,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      occupation: ["All"],
      incomeNote: { en: "No income limit is specified.", hi: "आय की कोई सीमा निर्धारित नहीं है।", kn: "ಆದಾಯದ ಮಿತಿ ನಿಗದಿಪಡಿಸಿಲ್ಲ." },
      occupationText: { en: ["All"], hi: ["सभी"], kn: ["ಎಲ್ಲರೂ"] }
    },
    documentsRequired: {
      en: ["Aadhaar card", "Address proof if needed", "Mobile number"],
      hi: ["आधार कार्ड", "आवश्यकता होने पर पते का प्रमाण", "मोबाइल नंबर"],
      kn: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ಅಗತ್ಯವಿದ್ದರೆ ವಿಳಾಸದ ದಾಖಲೆ", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"]
    },
    howToApply: {
      en: ["Visit a participating bank branch.", "Ask for a PM Jan Dhan account.", "Submit Aadhaar and basic KYC details.", "Complete account activation and get your RuPay card."],
      hi: ["भाग लेने वाली बैंक शाखा में जाएँ।", "PM जन धन खाता खोलने के लिए कहें।", "आधार और बुनियादी KYC जानकारी जमा करें।", "खाता सक्रिय कराएँ और RuPay कार्ड प्राप्त करें।"],
      kn: ["ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.", "PM ಜನ ಧನ್ ಖಾತೆ ತೆರೆಯಲು ವಿನಂತಿಸಿ.", "ಆಧಾರ್ ಮತ್ತು ಮೂಲ KYC ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಖಾತೆಯನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ RuPay ಕಾರ್ಡ್ ಪಡೆಯಿರಿ."]
    },
    officialLink: "https://pmjdy.gov.in/",
    linkStatus: "verified",
    lastVerified: "2026-11-17",
  },
  {
    id: "atal-pension-yojana",
    name: { en: "Atal Pension Yojana", hi: "अटल पेंशन योजना (APY)", kn: "ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY)" },
    category: "Pension",
    shortDescription: {
      en: "A pension scheme for workers in the unorganized sector to receive a fixed monthly pension after retirement.",
      hi: "असंगठित क्षेत्र के कामगारों के लिए योजना, जिसमें सेवानिवृत्ति के बाद निश्चित मासिक पेंशन मिलती है।",
      kn: "ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗೆ ನಿವೃತ್ತಿಯ ನಂತರ ನಿಗದಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೀಡುವ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Regular pension after retirement", "Low monthly contribution for eligible subscribers", "Government contribution for eligible beneficiaries"],
      hi: ["सेवानिवृत्ति के बाद नियमित पेंशन", "पात्र सदस्यों के लिए कम मासिक अंशदान", "पात्र लाभार्थियों के लिए सरकारी अंशदान"],
      kn: ["ನಿವೃತ್ತಿಯ ನಂತರ ನಿಯಮಿತ ಪಿಂಚಣಿ", "ಅರ್ಹ ಸದಸ್ಯರಿಗೆ ಕಡಿಮೆ ಮಾಸಿಕ ಕೊಡುಗೆ", "ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಸರ್ಕಾರದ ಕೊಡುಗೆ"]
    },
    eligibility: {
      minAge: 18,
      maxAge: 40,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      occupation: ["Unorganized sector workers", "Informal workers", "Self-employed"],
      incomeNote: { en: "Check the official site for current contribution and eligibility rules.", hi: "वर्तमान अंशदान और पात्रता नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಕೊಡುಗೆ ಮತ್ತು ಅರ್ಹತಾ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupationText: { en: ["Unorganized sector workers", "Informal workers", "Self-employed"], hi: ["असंगठित क्षेत्र के कामगार", "अनौपचारिक कामगार", "स्वरोज़गार करने वाले"], kn: ["ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರು", "ಅನೌಪಚಾರಿಕ ಕಾರ್ಮಿಕರು", "ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳು"] }
    },
    documentsRequired: {
      en: ["Aadhaar card", "Bank account details", "Mobile number"],
      hi: ["आधार कार्ड", "बैंक खाते का विवरण", "मोबाइल नंबर"],
      kn: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"]
    },
    howToApply: {
      en: ["Open an APY account through a bank or partner outlet.", "Choose the pension amount and contribution plan.", "Submit Aadhaar, bank details, and mobile number.", "Start regular contributions until retirement age."],
      hi: ["बैंक या साझेदार केंद्र के माध्यम से APY खाता खोलें।", "पेंशन राशि और अंशदान योजना चुनें।", "आधार, बैंक विवरण और मोबाइल नंबर जमा करें।", "सेवानिवृत्ति की आयु तक नियमित अंशदान करें।"],
      kn: ["ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾಲುದಾರ ಕೇಂದ್ರದ ಮೂಲಕ APY ಖಾತೆ ತೆರೆಯಿರಿ.", "ಪಿಂಚಣಿ ಮೊತ್ತ ಮತ್ತು ಕೊಡುಗೆ ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.", "ಆಧಾರ್, ಬ್ಯಾಂಕ್ ವಿವರಗಳು ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಸಲ್ಲಿಸಿ.", "ನಿವೃತ್ತಿ ವಯಸ್ಸಿನವರೆಗೆ ನಿಯಮಿತವಾಗಿ ಕೊಡುಗೆ ನೀಡಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=Atal+Pension+Yojana",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "pm-jeevan-jyoti-bima-yojana",
    name: { en: "PM Jeevan Jyoti Bima Yojana", hi: "प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY)", kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (PMJJBY)" },
    category: "Insurance",
    shortDescription: {
      en: "A life insurance plan offering a lump sum benefit to the nominee in case of the policyholder's death.",
      hi: "जीवन बीमा योजना, जिसमें पॉलिसीधारक की मृत्यु होने पर नामित व्यक्ति को एकमुश्त राशि मिलती है।",
      kn: "ಪಾಲಿಸಿದಾರರು ಮೃತಪಟ್ಟರೆ ನಾಮನಿರ್ದೇಶಿತರಿಗೆ ಒಟ್ಟು ಮೊತ್ತದ ವಿಮಾ ಸೌಲಭ್ಯ ನೀಡುವ ಜೀವ ವಿಮಾ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Life insurance cover for eligible citizens", "Simple annual premium structure", "Easy enrollment through bank accounts"],
      hi: ["पात्र नागरिकों के लिए जीवन बीमा सुरक्षा", "सरल वार्षिक प्रीमियम व्यवस्था", "बैंक खाते के माध्यम से आसान पंजीकरण"],
      kn: ["ಅರ್ಹ ನಾಗರಿಕರಿಗೆ ಜೀವ ವಿಮಾ ರಕ್ಷಣೆ", "ಸರಳ ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ವ್ಯವಸ್ಥೆ", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ಸುಲಭ ನೋಂದಣಿ"]
    },
    eligibility: {
      minAge: 18,
      maxAge: 50,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      occupation: ["All"],
      incomeNote: { en: "Check the official site for current premium and eligibility rules.", hi: "वर्तमान प्रीमियम और पात्रता नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಪ್ರೀಮಿಯಂ ಮತ್ತು ಅರ್ಹತಾ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupationText: { en: ["All"], hi: ["सभी"], kn: ["ಎಲ್ಲರೂ"] }
    },
    documentsRequired: {
      en: ["Aadhaar card", "Bank account details", "Mobile number"],
      hi: ["आधार कार्ड", "बैंक खाते का विवरण", "मोबाइल नंबर"],
      kn: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"]
    },
    howToApply: {
      en: ["Visit the bank where you hold an active savings account.", "Ask for PMJJBY enrollment.", "Complete the consent and Aadhaar-linked verification.", "Pay the annual premium through the bank account."],
      hi: ["उस बैंक में जाएँ जहाँ आपका सक्रिय बचत खाता है।", "PMJJBY में नामांकन के लिए कहें।", "सहमति दें और आधार-आधारित सत्यापन पूरा करें।", "बैंक खाते से वार्षिक प्रीमियम का भुगतान करें।"],
      kn: ["ನಿಮ್ಮ ಸಕ್ರಿಯ ಉಳಿತಾಯ ಖಾತೆ ಇರುವ ಬ್ಯಾಂಕ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.", "PMJJBY ನೋಂದಣಿಗೆ ವಿನಂತಿಸಿ.", "ಸಮ್ಮತಿ ನೀಡಿ ಆಧಾರ್ ಆಧಾರಿತ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ಪಾವತಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=PM+Jeevan+Jyoti+Bima+Yojana",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "pm-suraksha-bima-yojana",
    name: { en: "PM Suraksha Bima Yojana", hi: "प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY)", kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (PMSBY)" },
    category: "Insurance",
    shortDescription: {
      en: "A personal accident insurance scheme that provides financial protection against accidental death or disability.",
      hi: "दुर्घटनावश मृत्यु या दिव्यांगता की स्थिति में आर्थिक सुरक्षा देने वाली व्यक्तिगत दुर्घटना बीमा योजना।",
      kn: "ಅಪಘಾತದ ಮರಣ ಅಥವಾ ಅಂಗವೈಕಲ್ಯದ ಸಂದರ್ಭದಲ್ಲಿ ಆರ್ಥಿಕ ರಕ್ಷಣೆ ನೀಡುವ ವೈಯಕ್ತಿಕ ಅಪಘಾತ ವಿಮಾ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Accidental death and disability cover", "Affordable annual premium", "Easy enrollment through participating banks"],
      hi: ["दुर्घटना में मृत्यु और दिव्यांगता का बीमा", "किफ़ायती वार्षिक प्रीमियम", "भाग लेने वाले बैंकों के माध्यम से आसान नामांकन"],
      kn: ["ಅಪಘಾತದ ಮರಣ ಮತ್ತು ಅಂಗವೈಕಲ್ಯಕ್ಕೆ ವಿಮಾ ರಕ್ಷಣೆ", "ಕೈಗೆಟುಕುವ ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ", "ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್‌ಗಳ ಮೂಲಕ ಸುಲಭ ನೋಂದಣಿ"]
    },
    eligibility: {
      minAge: 18,
      maxAge: 70,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      occupation: ["All"],
      incomeNote: { en: "Check the official site for current premium and eligibility rules.", hi: "वर्तमान प्रीमियम और पात्रता नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಪ್ರೀಮಿಯಂ ಮತ್ತು ಅರ್ಹತಾ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupationText: { en: ["All"], hi: ["सभी"], kn: ["ಎಲ್ಲರೂ"] }
    },
    documentsRequired: {
      en: ["Aadhaar card", "Bank account details", "Mobile number"],
      hi: ["आधार कार्ड", "बैंक खाते का विवरण", "मोबाइल नंबर"],
      kn: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"]
    },
    howToApply: {
      en: ["Go to your bank account or bank branch.", "Request enrollment in PMSBY.", "Give Aadhaar-linked details and consent.", "Pay the annual premium through the linked bank account."],
      hi: ["अपने बैंक खाते या बैंक शाखा से संपर्क करें।", "PMSBY में नामांकन का अनुरोध करें।", "आधार से जुड़ी जानकारी दें और सहमति प्रदान करें।", "जुड़े बैंक खाते से वार्षिक प्रीमियम भरें।"],
      kn: ["ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", "PMSBY ನೋಂದಣಿಗೆ ವಿನಂತಿಸಿ.", "ಆಧಾರ್ ಸಂಬಂಧಿತ ವಿವರಗಳನ್ನು ನೀಡಿ ಸಮ್ಮತಿ ಸಲ್ಲಿಸಿ.", "ಸಂಬಂಧಿತ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ಪಾವತಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=PM+Suraksha+Bima+Yojana",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "sukanya-samriddhi-yojana",
    name: { en: "Sukanya Samriddhi Yojana (SSY)", hi: "सुकन्या समृद्धि योजना (SSY)", kn: "ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)" },
    category: "Savings",
    shortDescription: {
      en: "A long-term savings scheme for the education and marriage of a girl child.",
      hi: "बालिका की शिक्षा और भविष्य की ज़रूरतों के लिए दीर्घकालीन बचत योजना।",
      kn: "ಹೆಣ್ಣುಮಗುವಿನ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳಿಗಾಗಿ ದೀರ್ಘಾವಧಿಯ ಉಳಿತಾಯ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Tax-advantaged long-term savings", "Useful for girl child education and future needs", "Government-backed savings option"],
      hi: ["कर लाभ वाली दीर्घकालीन बचत", "बालिका की शिक्षा और भविष्य की ज़रूरतों में उपयोगी", "सरकार समर्थित बचत विकल्प"],
      kn: ["ತೆರಿಗೆ ಪ್ರಯೋಜನ ಹೊಂದಿರುವ ದೀರ್ಘಾವಧಿಯ ಉಳಿತಾಯ", "ಹೆಣ್ಣುಮಗುವಿನ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳಿಗೆ ಉಪಯುಕ್ತ", "ಸರ್ಕಾರದ ಬೆಂಬಲಿತ ಉಳಿತಾಯ ಆಯ್ಕೆ"]
    },
    eligibility: {
      minAge: 0,
      maxAge: 10,
      maxIncome: "check the official site for the latest value",
      gender: "Female",
      genderText: { en: "Girl child", hi: "बालिका", kn: "ಹೆಣ್ಣುಮಗು" },
      occupation: ["All"],
      incomeNote: { en: "Check the official site for current deposit and eligibility rules.", hi: "वर्तमान जमा और पात्रता नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಠೇವಣಿ ಮತ್ತು ಅರ್ಹತಾ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupationText: { en: ["All"], hi: ["सभी"], kn: ["ಎಲ್ಲರೂ"] }
    },
    documentsRequired: {
      en: ["Girl child's birth certificate", "Parent or guardian identity proof", "Aadhaar card and address proof", "Bank account details"],
      hi: ["बालिका का जन्म प्रमाण पत्र", "माता-पिता या अभिभावक का पहचान प्रमाण", "आधार कार्ड और पते का प्रमाण", "बैंक खाते का विवरण"],
      kn: ["ಹೆಣ್ಣುಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ", "ಪೋಷಕರ ಅಥವಾ ಪಾಲಕರ ಗುರುತಿನ ದಾಖಲೆ", "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು"]
    },
    howToApply: {
      en: ["Visit a post office or authorized bank branch.", "Open an account in the name of the girl child.", "Submit the required documents and guardian details.", "Start depositing money as per your plan."],
      hi: ["डाकघर या अधिकृत बैंक शाखा जाएँ।", "बालिका के नाम पर खाता खोलें।", "आवश्यक दस्तावेज़ और अभिभावक का विवरण जमा करें।", "अपनी योजना के अनुसार जमा शुरू करें।"],
      kn: ["ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.", "ಹೆಣ್ಣುಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಖಾತೆ ತೆರೆಯಿರಿ.", "ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಪಾಲಕರ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ನಿಮ್ಮ ಯೋಜನೆಯಂತೆ ಹಣ ಠೇವಣಿ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=Sukanya+Samriddhi+Yojana",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "ppf",
    name: { en: "Public Provident Fund (PPF)", hi: "लोक भविष्य निधि (PPF)", kn: "ಸಾರ್ವಜನಿಕ ಭವಿಷ್ಯ ನಿಧಿ (PPF)" },
    category: "Savings",
    shortDescription: {
      en: "A long-term savings scheme that helps build wealth with tax benefits and a government-backed structure.",
      hi: "कर लाभ और सरकारी समर्थन के साथ धन बनाने में मदद करने वाली दीर्घकालीन बचत योजना।",
      kn: "ತೆರಿಗೆ ಪ್ರಯೋಜನ ಮತ್ತು ಸರ್ಕಾರದ ಬೆಂಬಲದೊಂದಿಗೆ ಸಂಪತ್ತು ಬೆಳೆಸಲು ಸಹಾಯ ಮಾಡುವ ದೀರ್ಘಾವಧಿಯ ಉಳಿತಾಯ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Long-term savings with government backing", "Tax benefits under the applicable rules", "Useful for retirement and long-term goals"],
      hi: ["सरकारी समर्थन के साथ दीर्घकालीन बचत", "लागू नियमों के अनुसार कर लाभ", "सेवानिवृत्ति और दीर्घकालीन लक्ष्यों के लिए उपयोगी"],
      kn: ["ಸರ್ಕಾರದ ಬೆಂಬಲದೊಂದಿಗೆ ದೀರ್ಘಾವಧಿಯ ಉಳಿತಾಯ", "ಅನ್ವಯಿಸುವ ನಿಯಮಗಳಂತೆ ತೆರಿಗೆ ಪ್ರಯೋಜನಗಳು", "ನಿವೃತ್ತಿ ಮತ್ತು ದೀರ್ಘಾವಧಿಯ ಗುರಿಗಳಿಗೆ ಉಪಯುಕ್ತ"]
    },
    eligibility: {
      minAge: 0,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      occupation: ["All"],
      incomeNote: { en: "Check the official site for current deposit and tax rules.", hi: "वर्तमान जमा और कर नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಠೇವಣಿ ಮತ್ತು ತೆರಿಗೆ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupationText: { en: ["All"], hi: ["सभी"], kn: ["ಎಲ್ಲರೂ"] }
    },
    documentsRequired: {
      en: ["Identity proof", "Address proof", "Bank account details", "Passport-size photo if required"],
      hi: ["पहचान प्रमाण", "पते का प्रमाण", "बैंक खाते का विवरण", "आवश्यकता होने पर पासपोर्ट आकार का फोटो"],
      kn: ["ಗುರುತಿನ ದಾಖಲೆ", "ವಿಳಾಸದ ದಾಖಲೆ", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು", "ಅಗತ್ಯವಿದ್ದರೆ ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಭಾವಚಿತ್ರ"]
    },
    howToApply: {
      en: ["Open a PPF account at a post office or bank branch.", "Submit KYC and address documents.", "Deposit the initial amount and continue regular contributions.", "Track the account maturity and extension rules on the official portal."],
      hi: ["डाकघर या बैंक शाखा में PPF खाता खोलें।", "KYC और पते के दस्तावेज़ जमा करें।", "प्रारंभिक राशि जमा करके नियमित अंशदान जारी रखें।", "आधिकारिक पोर्टल पर खाते की परिपक्वता और विस्तार के नियम देखें।"],
      kn: ["ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ PPF ಖಾತೆ ತೆರೆಯಿರಿ.", "KYC ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಆರಂಭಿಕ ಮೊತ್ತ ಠೇವಣಿ ಮಾಡಿ ನಿಯಮಿತ ಕೊಡುಗೆ ಮುಂದುವರಿಸಿ.", "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಖಾತೆಯ ಮೆಚ್ಯೂರಿಟಿ ಮತ್ತು ವಿಸ್ತರಣೆಯ ನಿಯಮಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=Public+Provident+Fund+%28PPF%29",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "nps",
    name: { en: "National Pension System (NPS)", hi: "राष्ट्रीय पेंशन प्रणाली (NPS)", kn: "ರಾಷ್ಟ್ರೀಯ ಪಿಂಚಣಿ ವ್ಯವಸ್ಥೆ (NPS)" },
    category: "Pension",
    shortDescription: {
      en: "A retirement-focused investment scheme where contributions are invested to build long-term pension wealth.",
      hi: "सेवानिवृत्ति के लिए निवेश योजना, जिसमें अंशदान से दीर्घकालीन पेंशन निधि बनाई जाती है।",
      kn: "ಕೊಡುಗೆಗಳನ್ನು ಹೂಡಿಕೆ ಮಾಡಿ ದೀರ್ಘಾವಧಿಯ ಪಿಂಚಣಿ ನಿಧಿ ನಿರ್ಮಿಸುವ ನಿವೃತ್ತಿ ಹೂಡಿಕೆ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Retirement savings with market-linked investing", "Flexible contribution options", "Tax benefits under the applicable rules"],
      hi: ["बाज़ार से जुड़े निवेश के साथ सेवानिवृत्ति बचत", "लचीले अंशदान विकल्प", "लागू नियमों के अनुसार कर लाभ"],
      kn: ["ಮಾರುಕಟ್ಟೆ ಆಧಾರಿತ ಹೂಡಿಕೆಯೊಂದಿಗೆ ನಿವೃತ್ತಿ ಉಳಿತಾಯ", "ಹೊಂದಿಕೊಳ್ಳುವ ಕೊಡುಗೆ ಆಯ್ಕೆಗಳು", "ಅನ್ವಯಿಸುವ ನಿಯಮಗಳಂತೆ ತೆರಿಗೆ ಪ್ರಯೋಜನಗಳು"]
    },
    eligibility: {
      minAge: 18,
      maxAge: 70,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      incomeNote: { en: "Check the official site for current account and tax rules.", hi: "वर्तमान खाता और कर नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಖಾತೆ ಮತ್ತು ತೆರಿಗೆ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupation: ["Salaried", "Self-employed", "Professionals"],
      occupationText: { en: ["Salaried", "Self-employed", "Professionals"], hi: ["वेतनभोगी", "स्वरोज़गार करने वाले", "पेशेवर"], kn: ["ವೇತನ ಪಡೆಯುವವರು", "ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳು", "ವೃತ್ತಿಪರರು"] }
    },
    documentsRequired: {
      en: ["Aadhaar card", "PAN card", "Bank account details", "Photo and address proof"],
      hi: ["आधार कार्ड", "PAN कार्ड", "बैंक खाते का विवरण", "फोटो और पते का प्रमाण"],
      kn: ["ಆಧಾರ್ ಕಾರ್ಡ್", "PAN ಕಾರ್ಡ್", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು", "ಭಾವಚಿತ್ರ ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ"]
    },
    howToApply: {
      en: ["Register on the official NPS portal or visit an authorized point.", "Complete KYC and bank account setup.", "Choose a pension account type and investment preference.", "Start contributing regularly."],
      hi: ["आधिकारिक NPS पोर्टल पर पंजीकरण करें या अधिकृत केंद्र जाएँ।", "KYC और बैंक खाता सेटअप पूरा करें।", "पेंशन खाते का प्रकार और निवेश विकल्प चुनें।", "नियमित अंशदान शुरू करें।"],
      kn: ["ಅಧಿಕೃತ NPS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ ಅಥವಾ ಅಧಿಕೃತ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.", "KYC ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ವ್ಯವಸ್ಥೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.", "ಪಿಂಚಣಿ ಖಾತೆಯ ಪ್ರಕಾರ ಮತ್ತು ಹೂಡಿಕೆ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ.", "ನಿಯಮಿತ ಕೊಡುಗೆ ಪ್ರಾರಂಭಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=National+Pension+System+%28NPS%29",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "senior-citizens-savings-scheme",
    name: { en: "Senior Citizens Savings Scheme (SCSS)", hi: "वरिष्ठ नागरिक बचत योजना (SCSS)", kn: "ಹಿರಿಯ ನಾಗರಿಕರ ಉಳಿತಾಯ ಯೋಜನೆ (SCSS)" },
    category: "Savings",
    shortDescription: {
      en: "A government-backed fixed income scheme designed for senior citizens seeking regular interest income.",
      hi: "नियमित ब्याज आय चाहने वाले वरिष्ठ नागरिकों के लिए सरकार समर्थित निश्चित आय योजना।",
      kn: "ನಿಯಮಿತ ಬಡ್ಡಿ ಆದಾಯ ಬಯಸುವ ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ ಸರ್ಕಾರದ ಬೆಂಬಲಿತ ಸ್ಥಿರ ಆದಾಯ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Regular interest income", "Safe and government-backed investment option", "Suitable for retirement planning"],
      hi: ["नियमित ब्याज आय", "सुरक्षित और सरकार समर्थित निवेश विकल्प", "सेवानिवृत्ति योजना के लिए उपयोगी"],
      kn: ["ನಿಯಮಿತ ಬಡ್ಡಿ ಆದಾಯ", "ಸುರಕ್ಷಿತ ಮತ್ತು ಸರ್ಕಾರದ ಬೆಂಬಲಿತ ಹೂಡಿಕೆ ಆಯ್ಕೆ", "ನಿವೃತ್ತಿ ಯೋಜನೆಗೆ ಸೂಕ್ತ"]
    },
    eligibility: {
      minAge: 60,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      incomeNote: { en: "Check the official site for current deposit and interest rules.", hi: "वर्तमान जमा और ब्याज नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಠೇವಣಿ ಮತ್ತು ಬಡ್ಡಿ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupation: ["Retired", "Senior citizens"],
      occupationText: { en: ["Retired", "Senior citizens"], hi: ["सेवानिवृत्त", "वरिष्ठ नागरिक"], kn: ["ನಿವೃತ್ತರು", "ಹಿರಿಯ ನಾಗರಿಕರು"] }
    },
    documentsRequired: {
      en: ["Age proof", "Identity proof", "Address proof", "Bank account details"],
      hi: ["आयु प्रमाण", "पहचान प्रमाण", "पते का प्रमाण", "बैंक खाते का विवरण"],
      kn: ["ವಯಸ್ಸಿನ ದಾಖಲೆ", "ಗುರುತಿನ ದಾಖಲೆ", "ವಿಳಾಸದ ದಾಖಲೆ", "ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಿವರಗಳು"]
    },
    howToApply: {
      en: ["Visit a post office or authorized bank branch.", "Submit age proof and identity documents.", "Complete the account opening form.", "Deposit the amount and start receiving interest."],
      hi: ["डाकघर या अधिकृत बैंक शाखा जाएँ।", "आयु और पहचान के दस्तावेज़ जमा करें।", "खाता खोलने का फ़ॉर्म पूरा करें।", "राशि जमा करें और ब्याज प्राप्त करना शुरू करें।"],
      kn: ["ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.", "ವಯಸ್ಸು ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಖಾತೆ ತೆರೆಯುವ ಅರ್ಜಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.", "ಮೊತ್ತವನ್ನು ಠೇವಣಿ ಮಾಡಿ ಬಡ್ಡಿ ಪಡೆಯಲು ಪ್ರಾರಂಭಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=Senior+Citizens+Savings+Scheme",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "pm-mudra-yojana",
    name: { en: "Pradhan Mantri Mudra Yojana (PMMY)", hi: "प्रधानमंत्री मुद्रा योजना (PMMY)", kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ (PMMY)" },
    category: "Loan",
    shortDescription: {
      en: "A micro-finance loan scheme to support small business owners and self-employed people with working capital needs.",
      hi: "छोटे व्यवसायों और स्वरोज़गार करने वालों की कार्यशील पूँजी की ज़रूरतों के लिए सूक्ष्म ऋण योजना।",
      kn: "ಸಣ್ಣ ಉದ್ಯಮಿಗಳು ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳ ಕಾರ್ಯನಿರ್ವಹಣಾ ಬಂಡವಾಳದ ಅಗತ್ಯಕ್ಕೆ ನೆರವಾಗುವ ಸೂಕ್ಷ್ಮ ಸಾಲ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Business loans for small and micro enterprises", "Helps with working capital and asset needs", "Designed for informal and small businesses"],
      hi: ["छोटे और सूक्ष्म उद्यमों के लिए व्यवसाय ऋण", "कार्यशील पूँजी और संपत्ति की ज़रूरतों में सहायता", "अनौपचारिक और छोटे व्यवसायों के लिए बनाई गई"],
      kn: ["ಸಣ್ಣ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಉದ್ಯಮಗಳಿಗೆ ವ್ಯಾಪಾರ ಸಾಲ", "ಕಾರ್ಯನಿರ್ವಹಣಾ ಬಂಡವಾಳ ಮತ್ತು ಆಸ್ತಿ ಅಗತ್ಯಗಳಿಗೆ ನೆರವು", "ಅನೌಪಚಾರಿಕ ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗಾಗಿ ರೂಪಿಸಲಾಗಿದೆ"]
    },
    eligibility: {
      minAge: 18,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      incomeNote: { en: "Check the official site for current loan categories and eligibility.", hi: "वर्तमान ऋण श्रेणियों और पात्रता के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಸಾಲದ ವರ್ಗಗಳು ಮತ್ತು ಅರ್ಹತೆಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupation: ["Self-employed", "Micro-entrepreneurs", "Small business owners"],
      occupationText: { en: ["Self-employed", "Micro-entrepreneurs", "Small business owners"], hi: ["स्वरोज़गार करने वाले", "सूक्ष्म उद्यमी", "छोटे व्यवसाय के मालिक"], kn: ["ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳು", "ಸೂಕ್ಷ್ಮ ಉದ್ಯಮಿಗಳು", "ಸಣ್ಣ ವ್ಯಾಪಾರ ಮಾಲೀಕರು"] }
    },
    documentsRequired: {
      en: ["Identity proof", "Address proof", "Business proof if needed", "Bank details"],
      hi: ["पहचान प्रमाण", "पते का प्रमाण", "आवश्यकता होने पर व्यवसाय का प्रमाण", "बैंक विवरण"],
      kn: ["ಗುರುತಿನ ದಾಖಲೆ", "ವಿಳಾಸದ ದಾಖಲೆ", "ಅಗತ್ಯವಿದ್ದರೆ ಉದ್ಯಮದ ದಾಖಲೆ", "ಬ್ಯಾಂಕ್ ವಿವರಗಳು"]
    },
    howToApply: {
      en: ["Visit a participating bank or lending institution.", "Apply for a Mudra loan under the relevant category.", "Submit business and personal documents.", "Complete verification and loan approval process."],
      hi: ["भाग लेने वाले बैंक या ऋणदाता संस्थान में जाएँ।", "उपयुक्त श्रेणी के अंतर्गत मुद्रा ऋण के लिए आवेदन करें।", "व्यवसाय और व्यक्तिगत दस्तावेज़ जमा करें।", "सत्यापन और ऋण स्वीकृति की प्रक्रिया पूरी करें।"],
      kn: ["ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಾಲ ನೀಡುವ ಸಂಸ್ಥೆಗೆ ಭೇಟಿ ನೀಡಿ.", "ಸಂಬಂಧಿತ ವರ್ಗದಡಿ ಮುದ್ರಾ ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.", "ವ್ಯಾಪಾರ ಮತ್ತು ವೈಯಕ್ತಿಕ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಪರಿಶೀಲನೆ ಮತ್ತು ಸಾಲ ಅನುಮೋದನೆ ಪ್ರಕ್ರಿಯೆ ಪೂರ್ಣಗೊಳಿಸಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=PM+Mudra+Yojana",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  },
  {
    id: "stand-up-india",
    name: { en: "Stand-Up India", hi: "स्टैंड-अप इंडिया योजना", kn: "ಸ್ಟ್ಯಾಂಡ್-ಅಪ್ ಇಂಡಿಯಾ ಯೋಜನೆ" },
    category: "Loan",
    shortDescription: {
      en: "A loan scheme supporting women and SC/ST entrepreneurs to start or expand an enterprise.",
      hi: "महिलाओं और SC/ST उद्यमियों को नया उद्यम शुरू करने या बढ़ाने के लिए ऋण सहायता।",
      kn: "ಮಹಿಳೆಯರು ಮತ್ತು SC/ST ಉದ್ಯಮಿಗಳು ಉದ್ಯಮ ಆರಂಭಿಸಲು ಅಥವಾ ವಿಸ್ತರಿಸಲು ನೆರವಾಗುವ ಸಾಲ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Loan support for new businesses", "Helps first-generation entrepreneurs", "Can support business expansion and capital needs"],
      hi: ["नए व्यवसायों के लिए ऋण सहायता", "पहली पीढ़ी के उद्यमियों को सहयोग", "व्यवसाय विस्तार और पूँजी की ज़रूरतों में सहायता"],
      kn: ["ಹೊಸ ಉದ್ಯಮಗಳಿಗೆ ಸಾಲದ ನೆರವು", "ಮೊದಲ ತಲೆಮಾರಿನ ಉದ್ಯಮಿಗಳಿಗೆ ಸಹಾಯ", "ವ್ಯಾಪಾರ ವಿಸ್ತರಣೆ ಮತ್ತು ಬಂಡವಾಳದ ಅಗತ್ಯಗಳಿಗೆ ನೆರವು"]
    },
    eligibility: {
      minAge: 18,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "Women and eligible SC/ST applicants", hi: "महिलाएँ और पात्र SC/ST आवेदक", kn: "ಮಹಿಳೆಯರು ಮತ್ತು ಅರ್ಹ SC/ST ಅರ್ಜಿದಾರರು" },
      incomeNote: { en: "Check the official site and lending bank for current eligibility and loan terms.", hi: "वर्तमान पात्रता और ऋण शर्तों के लिए आधिकारिक वेबसाइट और ऋणदाता बैंक से जाँचें।", kn: "ಪ್ರಸ್ತುತ ಅರ್ಹತೆ ಮತ್ತು ಸಾಲದ ಷರತ್ತುಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣ ಮತ್ತು ಸಾಲ ನೀಡುವ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ." },
      occupation: ["Entrepreneurs", "Business owners"],
      occupationText: { en: ["Entrepreneurs", "Business owners"], hi: ["उद्यमी", "व्यवसाय के मालिक"], kn: ["ಉದ್ಯಮಿಗಳು", "ವ್ಯಾಪಾರ ಮಾಲೀಕರು"] }
    },
    documentsRequired: {
      en: ["Identity proof", "Address proof", "Business plan or project details", "Bank and caste or gender category proof if applicable"],
      hi: ["पहचान प्रमाण", "पते का प्रमाण", "व्यवसाय योजना या परियोजना का विवरण", "लागू होने पर बैंक और जाति या लिंग श्रेणी का प्रमाण"],
      kn: ["ಗುರುತಿನ ದಾಖಲೆ", "ವಿಳಾಸದ ದಾಖಲೆ", "ವ್ಯವಹಾರ ಯೋಜನೆ ಅಥವಾ ಯೋಜನೆಯ ವಿವರಗಳು", "ಅನ್ವಯಿಸಿದರೆ ಬ್ಯಾಂಕ್ ಮತ್ತು ಜಾತಿ ಅಥವಾ ಲಿಂಗ ವರ್ಗದ ದಾಖಲೆ"]
    },
    howToApply: {
      en: ["Contact a participating bank branch.", "Submit your business idea or enterprise plan.", "Complete the application and KYC checks.", "Apply for the sanctioned loan after approval."],
      hi: ["भाग लेने वाली बैंक शाखा से संपर्क करें।", "अपना व्यवसाय विचार या उद्यम योजना जमा करें।", "आवेदन और KYC जाँच पूरी करें।", "स्वीकृति के बाद मंज़ूर ऋण के लिए आवेदन करें।"],
      kn: ["ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ನಿಮ್ಮ ವ್ಯಾಪಾರ ಆಲೋಚನೆ ಅಥವಾ ಉದ್ಯಮ ಯೋಜನೆಯನ್ನು ಸಲ್ಲಿಸಿ.", "ಅರ್ಜಿ ಮತ್ತು KYC ಪರಿಶೀಲನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.", "ಅನುಮೋದನೆಯ ನಂತರ ಮಂಜೂರಾದ ಸಾಲಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ."]
    },
    officialLink: "https://www.standupmitra.in/",
    linkStatus: "verified",
    lastVerified: "2026-11-17",
  },
  {
    id: "pm-svanidhi",
    name: { en: "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)", hi: "प्रधानमंत्री स्ट्रीट वेंडर्स आत्मनिर्भर निधि (PM SVANidhi)", kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಬೀದಿ ವ್ಯಾಪಾರಿಗಳ ಆತ್ಮನಿರ್ಭರ ನಿಧಿ (PM SVANidhi)" },
    category: "Loan",
    shortDescription: {
      en: "A scheme to support street vendors with access to collateral-free micro-credit and working capital support.",
      hi: "रेहड़ी-पटरी विक्रेताओं को बिना जमानत सूक्ष्म ऋण और कार्यशील पूँजी उपलब्ध कराने वाली योजना।",
      kn: "ಬೀದಿ ವ್ಯಾಪಾರಿಗಳಿಗೆ ಜಾಮೀನುರಹಿತ ಸೂಕ್ಷ್ಮ ಸಾಲ ಮತ್ತು ಕಾರ್ಯನಿರ್ವಹಣಾ ಬಂಡವಾಳ ಒದಗಿಸುವ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Collateral-free working capital support", "Useful for street vending businesses", "Encourages formalization and digital transactions"],
      hi: ["बिना जमानत कार्यशील पूँजी सहायता", "रेहड़ी-पटरी व्यवसायों के लिए उपयोगी", "औपचारिक पंजीकरण और डिजिटल लेनदेन को प्रोत्साहन"],
      kn: ["ಜಾಮೀನುರಹಿತ ಕಾರ್ಯನಿರ್ವಹಣಾ ಬಂಡವಾಳದ ನೆರವು", "ಬೀದಿ ವ್ಯಾಪಾರಕ್ಕೆ ಉಪಯುಕ್ತ", "ಔಪಚಾರಿಕ ನೋಂದಣಿ ಮತ್ತು ಡಿಜಿಟಲ್ ವಹಿವಾಟುಗಳಿಗೆ ಪ್ರೋತ್ಸಾಹ"]
    },
    eligibility: {
      minAge: 18,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      incomeNote: { en: "Check the official site for current loan amounts and eligibility rules.", hi: "वर्तमान ऋण राशि और पात्रता नियमों के लिए आधिकारिक वेबसाइट देखें।", kn: "ಪ್ರಸ್ತುತ ಸಾಲದ ಮೊತ್ತ ಮತ್ತು ಅರ್ಹತಾ ನಿಯಮಗಳಿಗಾಗಿ ಅಧಿಕೃತ ತಾಣವನ್ನು ನೋಡಿ." },
      occupation: ["Street vendors", "Small vendors"],
      occupationText: { en: ["Street vendors", "Small vendors"], hi: ["रेहड़ी-पटरी विक्रेता", "छोटे विक्रेता"], kn: ["ಬೀದಿ ವ್ಯಾಪಾರಿಗಳು", "ಸಣ್ಣ ಮಾರಾಟಗಾರರು"] }
    },
    documentsRequired: {
      en: ["Identity proof", "Address proof", "Vendor certificate or proof of vending work if available", "Bank details"],
      hi: ["पहचान प्रमाण", "पते का प्रमाण", "उपलब्ध होने पर विक्रेता प्रमाण पत्र या विक्रय कार्य का प्रमाण", "बैंक विवरण"],
      kn: ["ಗುರುತಿನ ದಾಖಲೆ", "ವಿಳಾಸದ ದಾಖಲೆ", "ಲಭ್ಯವಿದ್ದರೆ ಮಾರಾಟಗಾರರ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಮಾರಾಟದ ಕೆಲಸದ ದಾಖಲೆ", "ಬ್ಯಾಂಕ್ ವಿವರಗಳು"]
    },
    howToApply: {
      en: ["Visit a participating urban local body or lending partner.", "Submit your vendor documents and business details.", "Complete identity verification and application review.", "Receive the sanctioned support after approval."],
      hi: ["भाग लेने वाले शहरी स्थानीय निकाय या ऋणदाता साझेदार से संपर्क करें।", "विक्रेता दस्तावेज़ और व्यवसाय का विवरण जमा करें।", "पहचान सत्यापन और आवेदन की समीक्षा पूरी करें।", "स्वीकृति के बाद मंज़ूर सहायता प्राप्त करें।"],
      kn: ["ಭಾಗವಹಿಸುವ ನಗರ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ಅಥವಾ ಸಾಲದ ಪಾಲುದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ.", "ಮಾರಾಟಗಾರರ ದಾಖಲೆಗಳು ಮತ್ತು ವ್ಯಾಪಾರದ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಗುರುತು ಪರಿಶೀಲನೆ ಮತ್ತು ಅರ್ಜಿ ಪರಿಶೀಲನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.", "ಅನುಮೋದನೆಯ ನಂತರ ಮಂಜೂರಾದ ನೆರವು ಪಡೆಯಿರಿ."]
    },
    officialLink: "https://www.pmsvanidhi.mohua.gov.in/",
    linkStatus: "verified",
    lastVerified: "2026-11-17",
  },
  {
    id: "ayushman-bharat-pm-jay",
    name: { en: "Ayushman Bharat PM-JAY", hi: "आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY)", kn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ (PM-JAY)" },
    category: "Health",
    shortDescription: {
      en: "A health insurance scheme that provides cashless treatment for eligible families in empanelled hospitals.",
      hi: "सूचीबद्ध अस्पतालों में पात्र परिवारों को कैशलेस उपचार देने वाली स्वास्थ्य सुरक्षा योजना।",
      kn: "ಪಟ್ಟಿಯಲ್ಲಿರುವ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆ ಒದಗಿಸುವ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ."
    },
    benefits: {
      en: ["Cashless hospitalization support", "Cover for secondary and tertiary healthcare needs", "Support for eligible families"],
      hi: ["अस्पताल में कैशलेस उपचार सहायता", "द्वितीयक और तृतीयक स्वास्थ्य सेवाओं का कवरेज", "पात्र परिवारों के लिए सहायता"],
      kn: ["ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ನಗದುರಹಿತ ಚಿಕಿತ್ಸೆಯ ನೆರವು", "ದ್ವಿತೀಯ ಮತ್ತು ತೃತೀಯ ಆರೋಗ್ಯ ಸೇವೆಗಳಿಗೆ ವಿಮಾ ರಕ್ಷಣೆ", "ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ನೆರವು"]
    },
    eligibility: {
      minAge: 0,
      maxAge: null,
      maxIncome: "check the official site for the latest value",
      gender: "All",
      genderText: { en: "All genders", hi: "सभी लिंग", kn: "ಎಲ್ಲಾ ಲಿಂಗಗಳು" },
      incomeNote: { en: "Check the official portal for current family eligibility details.", hi: "वर्तमान पारिवारिक पात्रता विवरण के लिए आधिकारिक पोर्टल देखें।", kn: "ಪ್ರಸ್ತುತ ಕುಟುಂಬದ ಅರ್ಹತಾ ವಿವರಗಳಿಗಾಗಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಪರಿಶೀಲಿಸಿ." },
      occupation: ["All"],
      occupationText: { en: ["All"], hi: ["सभी"], kn: ["ಎಲ್ಲರೂ"] }
    },
    documentsRequired: {
      en: ["Aadhaar card", "Family identification details", "Ration card or other family proof if required", "Mobile number"],
      hi: ["आधार कार्ड", "परिवार की पहचान का विवरण", "आवश्यकता होने पर राशन कार्ड या परिवार का अन्य प्रमाण", "मोबाइल नंबर"],
      kn: ["ಆಧಾರ್ ಕಾರ್ಡ್", "ಕುಟುಂಬದ ಗುರುತಿನ ವಿವರಗಳು", "ಅಗತ್ಯವಿದ್ದರೆ ಪಡಿತರ ಚೀಟಿ ಅಥವಾ ಕುಟುಂಬದ ಇತರ ದಾಖಲೆ", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ"]
    },
    howToApply: {
      en: ["Check your eligibility on the PM-JAY portal or a common service centre.", "Submit family and identity documents for verification.", "Get your beneficiary or card details after approval.", "Use the scheme at empanelled hospitals."],
      hi: ["PM-JAY पोर्टल या सामान्य सेवा केंद्र पर पात्रता जाँचें।", "सत्यापन के लिए परिवार और पहचान के दस्तावेज़ जमा करें।", "स्वीकृति के बाद लाभार्थी या कार्ड का विवरण प्राप्त करें।", "सूचीबद्ध अस्पतालों में योजना का लाभ लें।"],
      kn: ["PM-JAY ಪೋರ್ಟಲ್ ಅಥವಾ ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರದಲ್ಲಿ ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.", "ಪರಿಶೀಲನೆಗಾಗಿ ಕುಟುಂಬ ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ.", "ಅನುಮೋದನೆಯ ನಂತರ ಫಲಾನುಭವಿ ಅಥವಾ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಪಡೆಯಿರಿ.", "ಪಟ್ಟಿಯಲ್ಲಿರುವ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಯೋಜನೆಯ ಸೌಲಭ್ಯ ಪಡೆಯಿರಿ."]
    },
    officialLink: "https://www.india.gov.in/search/site?search_api_fulltext=Ayushman+Bharat+PM-JAY",
    linkStatus: "needs manual check",
    needsManualCheck: true,
    lastVerified: "2026-11-17",
  }
];

export const schemeCategories = ["Savings", "Insurance", "Pension", "Loan", "Health"];
export default schemes;
