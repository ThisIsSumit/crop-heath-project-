import type { CropCategory } from "@prisma/client";

export type CropSeed = {
  slug: string;
  name: string;
  hindiName: string;
  category: CropCategory;
  description: string;
  hindiDescription: string;
};

/**
 * Fruit crops cultivated in Himachal Pradesh.
 * Images live in /public/images/crops/<slug>.jpg; credits come from image-credits.json.
 */
export const crops: CropSeed[] = [
  // ── Temperate fruits ────────────────────────────────────────────
  {
    slug: "apple",
    name: "Apple",
    hindiName: "सेब",
    category: "TEMPERATE",
    description:
      "Himachal Pradesh's most important fruit crop, grown in the mid and high hills of districts such as Shimla, Kullu, Kinnaur, Mandi and Chamba.",
    hindiDescription:
      "हिमाचल प्रदेश की सबसे महत्वपूर्ण फल फसल, जो शिमला, कुल्लू, किन्नौर, मंडी और चंबा जैसे ज़िलों की मध्य और ऊँची पहाड़ियों में उगाई जाती है।",
  },
  {
    slug: "pear",
    name: "Pear",
    hindiName: "नाशपाती",
    category: "TEMPERATE",
    description:
      "A hardy pome fruit grown in the low, mid and high hills. Both soft European pears and firmer sand pears are cultivated.",
    hindiDescription:
      "निचली, मध्य और ऊँची पहाड़ियों में उगाया जाने वाला एक मज़बूत फल। यहाँ नरम यूरोपीय और सख़्त देसी (सैंड) नाशपाती, दोनों की खेती होती है।",
  },
  {
    slug: "peach",
    name: "Peach",
    hindiName: "आड़ू",
    category: "TEMPERATE",
    description:
      "An early season stone fruit grown mostly in the low and mid hills, valued for its quick returns.",
    hindiDescription: "जल्दी पकने वाला गुठलीदार फल, जो ज़्यादातर निचली और मध्य पहाड़ियों में उगाया जाता है और जल्दी आमदनी देता है।",
  },
  {
    slug: "plum",
    name: "Plum",
    hindiName: "आलूबुखारा",
    category: "TEMPERATE",
    description: "A stone fruit suited to the mid hills. Japanese plum varieties are the most widely planted.",
    hindiDescription: "मध्य पहाड़ियों के लिए उपयुक्त गुठलीदार फल। जापानी किस्में सबसे अधिक लगाई जाती हैं।",
  },
  {
    slug: "apricot",
    name: "Apricot",
    hindiName: "खुबानी",
    category: "TEMPERATE",
    description:
      "A stone fruit of the dry temperate and mid hill zones, including Kinnaur and Lahaul-Spiti, used fresh and dried.",
    hindiDescription: "शुष्क शीतोष्ण और मध्य पहाड़ी क्षेत्रों, जैसे किन्नौर और लाहौल-स्पीति, का गुठलीदार फल, जिसे ताज़ा और सुखाकर खाया जाता है।",
  },
  {
    slug: "cherry",
    name: "Cherry",
    hindiName: "चेरी",
    category: "TEMPERATE",
    description: "Sweet cherry is grown in the high hills where it receives enough winter chilling.",
    hindiDescription: "मीठी चेरी ऊँची पहाड़ियों में उगाई जाती है, जहाँ इसे सर्दियों में पर्याप्त ठंडक मिलती है।",
  },
  {
    slug: "kiwi",
    name: "Kiwi",
    hindiName: "कीवी",
    category: "TEMPERATE",
    description: "A vigorous climbing vine grown on trellises in the mid hills. Male and female vines are planted together.",
    hindiDescription: "मध्य पहाड़ियों में जाली (ट्रेलिस) पर उगाई जाने वाली तेज़ बढ़ने वाली बेल। नर और मादा बेलें साथ लगाई जाती हैं।",
  },
  {
    slug: "strawberry",
    name: "Strawberry",
    hindiName: "स्ट्रॉबेरी",
    category: "TEMPERATE",
    description: "A low growing fruit crop raised in beds in the low and mid hills, often under mulch or protected cover.",
    hindiDescription: "निचली और मध्य पहाड़ियों में क्यारियों में उगाई जाने वाली छोटी फसल, जिसे अक्सर मल्च या संरक्षित ढाँचे में लगाया जाता है।",
  },

  // ── Subtropical fruits ─────────────────────────────────────────
  {
    slug: "pomegranate",
    name: "Pomegranate",
    hindiName: "अनार",
    category: "SUBTROPICAL",
    description: "A drought tolerant fruit grown in the low and mid hills and in drier valleys of the state.",
    hindiDescription: "सूखा सहन करने वाला फल, जो प्रदेश की निचली और मध्य पहाड़ियों तथा शुष्क घाटियों में उगाया जाता है।",
  },
  {
    slug: "mango",
    name: "Mango",
    hindiName: "आम",
    category: "SUBTROPICAL",
    description: "The main fruit of the low hills and valley areas of districts such as Kangra, Una, Hamirpur, Bilaspur and Sirmaur.",
    hindiDescription: "कांगड़ा, ऊना, हमीरपुर, बिलासपुर और सिरमौर जैसे ज़िलों की निचली पहाड़ियों और घाटियों का प्रमुख फल।",
  },
  {
    slug: "litchi",
    name: "Litchi",
    hindiName: "लीची",
    category: "SUBTROPICAL",
    description: "A subtropical evergreen fruit grown in warm, humid low hill areas with assured irrigation.",
    hindiDescription: "सदाबहार उपोष्ण फल, जो सिंचाई की सुविधा वाले गर्म और नम निचले पहाड़ी क्षेत्रों में उगाया जाता है।",
  },
  {
    slug: "guava",
    name: "Guava",
    hindiName: "अमरूद",
    category: "SUBTROPICAL",
    description: "A hardy, high yielding fruit of the low hills that fruits in both the rainy and winter seasons.",
    hindiDescription: "निचली पहाड़ियों का मज़बूत और अधिक उपज देने वाला फल, जो बरसात और सर्दी दोनों मौसम में फल देता है।",
  },
  {
    slug: "citrus",
    name: "Citrus",
    hindiName: "नींबू वर्गीय फल",
    category: "SUBTROPICAL",
    description: "The citrus group, including lemons, limes and mandarins, grown in the low and mid hills.",
    hindiDescription: "नींबू, कागज़ी नींबू और किन्नू जैसे फलों का वर्ग, जो निचली और मध्य पहाड़ियों में उगाया जाता है।",
  },
  {
    slug: "orange",
    name: "Orange",
    hindiName: "संतरा",
    category: "SUBTROPICAL",
    description: "Mandarin and sweet orange types are grown in the low hills and warmer valleys.",
    hindiDescription: "संतरे और मौसमी की किस्में निचली पहाड़ियों और गर्म घाटियों में उगाई जाती हैं।",
  },
  {
    slug: "galgal",
    name: "Galgal",
    hindiName: "गलगल",
    category: "SUBTROPICAL",
    description: "A large, sour hill lemon traditionally grown around homesteads and used for pickles and chutneys.",
    hindiDescription: "बड़े आकार का खट्टा पहाड़ी नींबू, जो पारंपरिक रूप से घरों के आसपास उगाया जाता है और अचार व चटनी में काम आता है।",
  },
  {
    slug: "amla",
    name: "Amla",
    hindiName: "आंवला",
    category: "SUBTROPICAL",
    description: "Indian gooseberry, a hardy tree of the low hills valued for processing into murabba, candy and juice.",
    hindiDescription: "भारतीय आंवला, निचली पहाड़ियों का मज़बूत पेड़, जिसके फल से मुरब्बा, कैंडी और जूस बनाया जाता है।",
  },

  // ── Other fruits and nuts ──────────────────────────────────────
  {
    slug: "walnut",
    name: "Walnut",
    hindiName: "अखरोट",
    category: "NUTS_AND_OTHERS",
    description: "A tall nut tree of the mid and high hills, including Chamba, Kullu, Shimla and Kinnaur.",
    hindiDescription: "मध्य और ऊँची पहाड़ियों का ऊँचा मेवा वृक्ष, जो चंबा, कुल्लू, शिमला और किन्नौर में पाया जाता है।",
  },
  {
    slug: "almond",
    name: "Almond",
    hindiName: "बादाम",
    category: "NUTS_AND_OTHERS",
    description: "A nut crop of the dry temperate zone that flowers very early in spring.",
    hindiDescription: "शुष्क शीतोष्ण क्षेत्र का मेवा, जिसमें बसंत की शुरुआत में ही फूल आ जाते हैं।",
  },
  {
    slug: "persimmon",
    name: "Persimmon",
    hindiName: "जापानी फल",
    category: "NUTS_AND_OTHERS",
    description: "A deciduous fruit tree of the mid hills whose orange fruits ripen in late autumn.",
    hindiDescription: "मध्य पहाड़ियों का पतझड़ी फल वृक्ष, जिसके नारंगी फल देर शरद ऋतु में पकते हैं।",
  },
  {
    slug: "grapes",
    name: "Grapes",
    hindiName: "अंगूर",
    category: "NUTS_AND_OTHERS",
    description: "Grapevines are trained on trellises in the low hills and in dry valleys such as Kinnaur.",
    hindiDescription: "अंगूर की बेलें निचली पहाड़ियों और किन्नौर जैसी शुष्क घाटियों में जाली पर चढ़ाकर उगाई जाती हैं।",
  },
  {
    slug: "loquat",
    name: "Loquat",
    hindiName: "लुकाट",
    category: "NUTS_AND_OTHERS",
    description: "An evergreen tree of the low hills that flowers in winter and gives fruit in early summer.",
    hindiDescription: "निचली पहाड़ियों का सदाबहार पेड़, जिसमें सर्दियों में फूल और गर्मियों की शुरुआत में फल आते हैं।",
  },
  {
    slug: "olive",
    name: "Olive",
    hindiName: "जैतून",
    category: "NUTS_AND_OTHERS",
    description: "An evergreen tree grown on a limited scale in the low and mid hills, used for table fruit and oil.",
    hindiDescription: "निचली और मध्य पहाड़ियों में सीमित स्तर पर उगाया जाने वाला सदाबहार पेड़, जिसके फल खाने और तेल के काम आते हैं।",
  },
  {
    slug: "pecan",
    name: "Pecan nut",
    hindiName: "पेकन नट",
    category: "NUTS_AND_OTHERS",
    description: "A large nut tree related to walnut, grown on a small scale in the low and mid hills.",
    hindiDescription: "अखरोट से संबंधित बड़ा मेवा वृक्ष, जो निचली और मध्य पहाड़ियों में छोटे स्तर पर उगाया जाता है।",
  },
];
