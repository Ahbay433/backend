const uiTranslations = {
  en: {
    description: "Learn English vocabulary smarter with meanings, translations, quizzes, and games.",
    quickLinks: "Quick Links",
    grammar: "Grammar",
    home: "Home",
    quiz: "Quiz",
    games: "Games",
    tenses: "Tenses",
    idioms: "Idioms",
    phrasalVerbs: "Phrasal Verbs",
    vocabulary: "Vocabulary",
    rights: "All Rights Reserved."
  },
  bn: {
    description: "অর্থ, অনুবাদ, কুইজ এবং গেমের সাথে আরও স্মার্টভাবে ইংরেজি শব্দভাণ্ডার শিখুন।",
    quickLinks: "দ্রুত লিঙ্ক",
    grammar: "ব্যাকরণ",
    home: "হোম",
    quiz: "কুইজ",
    games: "গেম",
    tenses: "কাল",
    idioms: "বাগধারা",
    phrasalVerbs: "ফ্রেসাল ভার্ব",
    vocabulary: "শব্দভাণ্ডার",
    rights: "সমস্ত অধিকার সংরক্ষিত।"
  },
  mr: {
    description: "अर्थ, भाषांतर, प्रश्नमंजुषा आणि खेळांसह इंग्रजी शब्दसंग्रह अधिक स्मार्टपणे शिका.",
    quickLinks: "द्रुत दुवे",
    grammar: "व्याकरण",
    home: "होम",
    quiz: "क्विझ",
    games: "गेम्स",
    tenses: "काळ",
    idioms: "वाक्प्रचार",
    phrasalVerbs: "वाक्प्रचारातले क्रियापद",
    vocabulary: "शब्दसंग्रह",
    rights: "सर्व हक्क राखीव."
  }
};

export const getTranslations = (req, res) => {
  const { lang = 'en' } = req.query;
  const translations = uiTranslations[lang] || uiTranslations.en;
  res.status(200).json(translations);
};
