import { COMMON, type DiseaseSeed } from "./disease-types";
import { SRC } from "./sources";

export const subtropicalAndNutDiseases: DiseaseSeed[] = [
  // ───────────────────────────── MANGO ────────────────────────────
  {
    id: "mango-anthracnose",
    crop: "mango",
    name: "Mango anthracnose",
    hindiName: "आम का श्यामवर्ण (एन्थ्रेक्नोज)",
    scientificName: "Colletotrichum gloeosporioides",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "OTHER"],
    description: [
      "A widespread fungal disease that blackens leaves, blossoms and fruit. It also causes heavy rotting of fruit during ripening and storage.",
      "व्यापक फफूंद रोग जो पत्तियों, बौर और फलों को काला कर देता है। यह पकने और भंडारण के समय फलों में भारी सड़न भी करता है।",
    ],
    causes: [
      "Warm, humid and rainy weather. The fungus survives on dead twigs and leaves and spreads by rain splash.",
      "गर्म, नम और बरसाती मौसम। फफूंद सूखी टहनियों और पत्तियों पर जीवित रहती है और बारिश की छींटों से फैलती है।",
    ],
    symptoms: [
      ["Dark brown to black irregular spots on leaves.", "पत्तियों पर गहरे भूरे से काले अनियमित धब्बे।"],
      ["Black spots on flower panicles; flowers dry and drop (blossom blight).", "बौर पर काले धब्बे; फूल सूखकर झड़ जाते हैं (बौर झुलसा)।"],
      ["Sunken black spots on fruit that enlarge as the fruit ripens.", "फलों पर धँसे काले धब्बे जो फल पकने के साथ बड़े होते जाते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune out dead and diseased twigs and collect fallen leaves.", "सूखी और रोगग्रस्त टहनियाँ काटें और गिरी पत्तियाँ इकट्ठा करें।"],
        ["After harvest, TNAU recommends a hot water treatment of the fruit to reduce rotting in storage. Learn the exact method from an expert before trying it.", "तुड़ाई के बाद, भंडारण में सड़न कम करने के लिए TNAU फलों के गर्म पानी उपचार की सिफ़ारिश करता है। इसे अपनाने से पहले विशेषज्ञ से सही विधि सीखें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Keep the canopy open and avoid injuring fruit during harvest.", "छत्र खुला रखें और तुड़ाई में फलों को चोट से बचाएँ।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauMango, SRC.eppo("COLLGL", "Colletotrichum gloeosporioides")],
  },
  {
    id: "mango-powdery-mildew",
    crop: "mango",
    name: "Mango powdery mildew",
    hindiName: "आम की चूर्णिल आसिता (खर्रा रोग)",
    scientificName: "Oidium mangiferae",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "OTHER"],
    description: [
      "A fungal disease of the flowering season. White powder on panicles and young fruit causes heavy flower and fruit drop.",
      "बौर आने के मौसम का फफूंद रोग। बौर और छोटे फलों पर सफ़ेद चूर्ण से फूल और फल भारी मात्रा में झड़ते हैं।",
    ],
    causes: [
      "Cool nights and humid or cloudy weather during flowering. Spores spread through the air.",
      "बौर आने के समय ठंडी रातें और नम या बादल वाला मौसम। बीजाणु हवा से फैलते हैं।",
    ],
    symptoms: [
      ["White powdery growth on flower stalks, flowers and young leaves.", "फूल की डंठल, फूलों और नई पत्तियों पर सफ़ेद चूर्ण जैसी परत।"],
      ["Flowers fail to open or drop; poor fruit set.", "फूल नहीं खिलते या झड़ जाते हैं; फल कम लगते हैं।"],
      ["Young fruits are covered with powder and drop early.", "छोटे फल चूर्ण से ढककर जल्दी गिर जाते हैं।"],
    ],
    manage: {
      CULTURAL: [["Remove and destroy badly affected panicles and leaves.", "अधिक प्रभावित बौर और पत्तियाँ हटाकर नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Watch closely at panicle emergence; protection works best when started early in flowering.", "बौर निकलते समय ध्यान से निगरानी करें; बचाव फूल आने की शुरुआत में करने पर सबसे अच्छा काम करता है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauMango, SRC.eppo("OIDIMA", "Oidium mangiferae"), SRC.wiki("Oidium_mangiferae", "Oidium mangiferae")],
  },
  {
    id: "mango-malformation",
    crop: "mango",
    name: "Mango malformation",
    hindiName: "आम का गुच्छा रोग (मालफॉर्मेशन)",
    scientificName: "Fusarium spp. (F. mangiferae, F. subglutinans complex)",
    category: "FUNGAL",
    parts: ["OTHER", "LEAF", "BRANCH"],
    description: [
      "A disorder in which shoots or flower panicles grow into compact, bunchy masses. Malformed panicles set little or no fruit.",
      "विकार जिसमें टहनियाँ या बौर घने, गुच्छेदार ढेर में बदल जाते हैं। विकृत बौर में बहुत कम या कोई फल नहीं लगता।",
    ],
    causes: [
      "Associated with Fusarium fungi. It spreads through infected bud wood and planting material; mites and psyllids may help spread it.",
      "यह फ्यूज़ेरियम फफूंद से जुड़ा है। यह संक्रमित कलम और पौध सामग्री से फैलता है; माइट और सिला कीट भी फैलाव में मदद कर सकते हैं।",
    ],
    symptoms: [
      ["Vegetative: short shoots with small, crowded leaves forming a 'bunchy top', mostly in young plants.", "वानस्पतिक: छोटी टहनियों पर छोटी, सटी हुई पत्तियाँ जो गुच्छा बनाती हैं, ज़्यादातर नए पौधों में।"],
      ["Floral: thick, compact, crowded panicles with many male flowers.", "पुष्पीय: मोटे, घने, भीड़ वाले बौर जिनमें नर फूल अधिक होते हैं।"],
      ["Malformed panicles dry into black masses that stay on the tree.", "विकृत बौर सूखकर काले गुच्छों के रूप में पेड़ पर लटके रहते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Cut out malformed panicles and shoots along with some healthy portion and destroy them.", "विकृत बौर और टहनियाँ थोड़े स्वस्थ भाग सहित काटकर नष्ट करें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Use only disease free bud wood and planting material.", "केवल रोग मुक्त कलम और पौध सामग्री का उपयोग करें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauMango],
  },

  // ───────────────────────────── CITRUS ───────────────────────────
  {
    id: "citrus-canker",
    crop: "citrus",
    name: "Citrus canker",
    hindiName: "नींबू का कैंकर (खर्रा)",
    scientificName: "Xanthomonas citri pv. citri",
    category: "BACTERIAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "A bacterial disease that forms raised, corky spots on leaves, twigs and fruit, reducing market value. Acid lime and lemon are highly affected.",
      "जीवाणु रोग जो पत्तियों, टहनियों और फलों पर उभरे, खुरदुरे धब्बे बनाता है और बाज़ार मूल्य घटाता है। कागज़ी नींबू और नींबू अधिक प्रभावित होते हैं।",
    ],
    causes: [
      "Bacteria spread by wind driven rain and enter through natural openings and wounds, including damage made by the citrus leaf miner.",
      "जीवाणु हवा के साथ आने वाली बारिश से फैलते हैं और प्राकृतिक छिद्रों तथा घावों से अंदर जाते हैं, जिनमें सिट्रस लीफ माइनर से हुई क्षति भी शामिल है।",
    ],
    symptoms: [
      ["Raised, rough, brown spots on leaves surrounded by a yellow halo.", "पत्तियों पर उभरे, खुरदुरे, भूरे धब्बे जिनके चारों ओर पीला घेरा होता है।"],
      ["Corky, crater like spots on fruit.", "फलों पर खुरदुरे, गड्ढे जैसे धब्बे।"],
      ["Similar rough lesions on twigs; heavy infection causes leaf drop and dieback.", "टहनियों पर भी ऐसे ही खुरदुरे घाव; भारी संक्रमण में पत्तियाँ झड़ती हैं और टहनियाँ सूखती हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune and destroy infected twigs in dry weather, before the rainy season.", "बरसात से पहले, सूखे मौसम में संक्रमित टहनियाँ काटकर नष्ट करें।"],
        ["Manage the citrus leaf miner, whose feeding wounds let bacteria in.", "सिट्रस लीफ माइनर पर नियंत्रण रखें, जिसके घाव जीवाणुओं को अंदर जाने देते हैं।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant only canker free nursery stock.", "केवल कैंकर मुक्त नर्सरी पौधे लगाएँ।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauCitrus, SRC.eppo("XANTCI", "Xanthomonas citri pv. citri"), SRC.wiki("Citrus_canker", "Citrus canker")],
  },
  {
    id: "citrus-greening",
    crop: "citrus",
    name: "Citrus greening (Huanglongbing)",
    hindiName: "सिट्रस ग्रीनिंग (हरितिमा रोग)",
    scientificName: "Candidatus Liberibacter asiaticus",
    category: "BACTERIAL",
    parts: ["LEAF", "FRUIT", "BRANCH"],
    description: [
      "A serious, incurable bacterial disease that causes blotchy yellow leaves, small lopsided fruit and slow decline of citrus trees.",
      "गंभीर और लाइलाज जीवाणु रोग जिसमें पत्तियों पर असमान पीलापन, छोटे टेढ़े फल और नींबू वर्गीय पेड़ों का धीरे-धीरे कमज़ोर होना होता है।",
    ],
    causes: [
      "Bacteria live in the tree's food conducting tissue. They are spread by the Asian citrus psyllid and through infected bud wood.",
      "जीवाणु पेड़ के भोजन वाहक ऊतक में रहते हैं। ये एशियाई सिट्रस सिला कीट और संक्रमित कलम से फैलते हैं।",
    ],
    symptoms: [
      ["Blotchy, uneven yellowing of leaves that differs on the two halves of the leaf.", "पत्तियों पर धब्बेदार, असमान पीलापन जो पत्ती के दोनों हिस्सों में अलग-अलग दिखता है।"],
      ["Small, lopsided fruit that stays partly green and tastes bitter.", "छोटे, टेढ़े फल जो आंशिक रूप से हरे रहते हैं और कड़वे होते हैं।"],
      ["Twig dieback and gradual decline of the tree.", "टहनियों का सूखना और पेड़ का धीरे-धीरे कमज़ोर होना।"],
    ],
    manage: {
      CULTURAL: [
        ["There is no cure. After an expert confirms the disease, remove infected trees to protect the rest of the orchard.", "इसका कोई इलाज नहीं है। विशेषज्ञ द्वारा पुष्टि के बाद, बाकी बगीचे को बचाने के लिए संक्रमित पेड़ हटा दें।"],
        ["Monitor and manage citrus psyllid populations, especially on new flushes.", "सिट्रस सिला कीटों की निगरानी और नियंत्रण करें, विशेषकर नई कोंपलों पर।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant only certified disease free nursery plants.", "केवल प्रमाणित रोग मुक्त नर्सरी पौधे लगाएँ।"]],
      EXPERT: [
        ["Always get greening confirmed by a laboratory or plant pathologist before removing trees; nutrient deficiencies can look similar.", "पेड़ हटाने से पहले ग्रीनिंग की पुष्टि हमेशा प्रयोगशाला या पौध रोग विशेषज्ञ से करवाएँ; पोषक तत्वों की कमी भी ऐसी ही दिख सकती है।"],
      ],
    },
    sources: [SRC.tnauCitrus, SRC.eppo("LIBEAS", "'Candidatus Liberibacter asiaticus'"), SRC.wiki("Citrus_greening_disease", "Citrus greening disease")],
  },

  // ───────────────────────────── GUAVA ────────────────────────────
  {
    id: "guava-anthracnose",
    crop: "guava",
    name: "Guava anthracnose",
    hindiName: "अमरूद का श्यामवर्ण (एन्थ्रेक्नोज)",
    scientificName: "Colletotrichum gloeosporioides (teleomorph Glomerella cingulata)",
    category: "FUNGAL",
    parts: ["FRUIT", "BRANCH", "LEAF"],
    description: [
      "A fungal disease that causes dark sunken spots and rot on fruit and dieback of twigs, mostly in the rainy season crop.",
      "फफूंद रोग जिसमें फलों पर गहरे धँसे धब्बे और सड़न तथा टहनियों का ऊपर से सूखना होता है, ज़्यादातर बरसाती फसल में।",
    ],
    causes: [
      "Warm, humid and wet weather. The fungus survives on dead twigs and infected fruit and spreads by rain splash.",
      "गर्म, नम और गीला मौसम। फफूंद सूखी टहनियों और संक्रमित फलों पर जीवित रहती है और बारिश की छींटों से फैलती है।",
    ],
    symptoms: [
      ["Small dark spots on fruit that enlarge into sunken, rotting patches.", "फलों पर छोटे काले धब्बे जो बढ़कर धँसे, सड़ते भाग बन जाते हैं।"],
      ["Twigs dry back from the tip (dieback).", "टहनियाँ सिरे से नीचे की ओर सूखती हैं।"],
      ["Brown spots on leaves.", "पत्तियों पर भूरे धब्बे।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune out dried twigs and remove infected fruit from the tree and ground.", "सूखी टहनियाँ काटें और पेड़ तथा ज़मीन से संक्रमित फल हटा दें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Keep the canopy open and orchard clean, especially before the rains.", "छत्र खुला और बगीचा साफ़ रखें, विशेषकर बरसात से पहले।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauGuava, SRC.eppo("GLOMCI", "Glomerella cingulata")],
  },
  {
    id: "guava-fruit-fly",
    crop: "guava",
    name: "Fruit fly",
    hindiName: "अमरूद की फल मक्खी",
    scientificName: "Bactrocera spp. (including B. dorsalis)",
    category: "PEST",
    parts: ["FRUIT"],
    description: [
      "Fruit flies lay eggs under the skin of ripening fruit. The maggots feed inside, causing rot and fruit drop, especially in the rainy season crop.",
      "फल मक्खियाँ पकते फलों के छिलके के नीचे अंडे देती हैं। अंदर पलने वाले कीड़े (मैगट) फल को सड़ाते और गिराते हैं, विशेषकर बरसाती फसल में।",
    ],
    causes: [
      "Adult flies are most active in warm, humid months. Fallen, infested fruit left on the ground produces the next generation in the soil.",
      "वयस्क मक्खियाँ गर्म, नम महीनों में सबसे सक्रिय होती हैं। ज़मीन पर पड़े संक्रमित फलों से अगली पीढ़ी मिट्टी में तैयार होती है।",
    ],
    symptoms: [
      ["Tiny puncture marks on the fruit skin.", "फल के छिलके पर छोटे छेद के निशान।"],
      ["Soft, water soaked, rotting patches around the punctures.", "छेदों के आसपास नरम, पानी भरे, सड़ते भाग।"],
      ["Maggots inside the fruit and early fruit drop.", "फल के अंदर कीड़े और फलों का जल्दी गिरना।"],
    ],
    manage: {
      CULTURAL: [
        ["Collect all fallen and infested fruit regularly and destroy or bury it deep.", "गिरे और संक्रमित फल नियमित रूप से इकट्ठा करके नष्ट करें या गहरा दबा दें।"],
        ["Hoe or turn the soil under trees to expose the resting stages.", "पेड़ों के नीचे की मिट्टी की गुड़ाई करें ताकि कीट की सुप्त अवस्थाएँ बाहर आ जाएँ।"],
        ["Harvest fruit at the right maturity without delay.", "सही परिपक्वता पर बिना देरी फल तोड़ें।"],
      ],
      BIOLOGICAL: [
        ["Male lure traps (methyl eugenol based) are widely used to monitor and reduce fruit fly numbers. Get traps through your horticulture office or KVK.", "मिथाइल यूजीनॉल आधारित नर आकर्षक ट्रैप फल मक्खी की निगरानी और संख्या घटाने के लिए व्यापक रूप से उपयोग होते हैं। ये ट्रैप उद्यान कार्यालय या KVK से प्राप्त करें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Practise area wide orchard sanitation with neighbouring growers; flies move between orchards.", "पड़ोसी बागवानों के साथ मिलकर पूरे क्षेत्र में बगीचे की सफ़ाई रखें; मक्खियाँ एक बगीचे से दूसरे में जाती हैं।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("DACUDO", "Bactrocera dorsalis"), SRC.wiki("Bactrocera_dorsalis", "Bactrocera dorsalis (oriental fruit fly)")],
  },

  // ───────────────────────────── POMEGRANATE ──────────────────────
  {
    id: "pomegranate-bacterial-blight",
    crop: "pomegranate",
    name: "Bacterial blight (oily spot)",
    hindiName: "अनार का जीवाणु झुलसा (तेलिया रोग)",
    scientificName: "Xanthomonas citri pv. punicae (syn. X. axonopodis pv. punicae)",
    category: "BACTERIAL",
    parts: ["LEAF", "FRUIT", "STEM", "BRANCH"],
    description: [
      "A serious bacterial disease of pomegranate that produces oily looking spots on leaves and fruit, cracks fruit and girdles branches.",
      "अनार का गंभीर जीवाणु रोग जो पत्तियों और फलों पर तैलीय धब्बे बनाता है, फलों को फाड़ता है और शाखाओं को घेरकर सुखा देता है।",
    ],
    causes: [
      "Bacteria spread through infected cuttings and plants, rain splash, pruning tools and workers. Warm, humid, rainy weather favours outbreaks.",
      "जीवाणु संक्रमित कलमों और पौधों, बारिश की छींटों, छँटाई के औज़ारों और मज़दूरों से फैलते हैं। गर्म, नम, बरसाती मौसम में प्रकोप बढ़ता है।",
    ],
    symptoms: [
      ["Small water soaked spots on leaves that turn dark brown with a yellow halo.", "पत्तियों पर छोटे पानी भरे धब्बे जो पीले घेरे के साथ गहरे भूरे हो जाते हैं।"],
      ["Dark, oily looking spots on fruit that later crack open.", "फलों पर गहरे, तैलीय दिखने वाले धब्बे जो बाद में फट जाते हैं।"],
      ["Dark lesions around stems and nodes; branches may break at these points.", "तनों और गाँठों के चारों ओर गहरे घाव; शाखाएँ इन जगहों से टूट सकती हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune out and destroy all infected shoots, leaves and fruit.", "सभी संक्रमित टहनियाँ, पत्तियाँ और फल काटकर नष्ट करें।"],
        ["Disinfect pruning tools between plants.", "हर पौधे के बाद छँटाई के औज़ार कीटाणुरहित करें।"],
        ["Where the disease is severe, experts often advise shifting the fruiting season away from the monsoon. Discuss this with your horticulture officer.", "जहाँ रोग गंभीर हो, विशेषज्ञ अक्सर फलन का मौसम मानसून से हटाने की सलाह देते हैं। इस पर अपने उद्यान अधिकारी से चर्चा करें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Use only disease free planting material from a reliable nursery.", "केवल भरोसेमंद नर्सरी से रोग मुक्त पौध सामग्री लें।"]],
      EXPERT: [COMMON.expertSpread, COMMON.expertConfirm],
    },
    sources: [SRC.eppo("XANTPU", "Xanthomonas citri pv. punicae")],
  },

  // ───────────────────────────── WALNUT ───────────────────────────
  {
    id: "walnut-blight",
    crop: "walnut",
    name: "Walnut blight",
    hindiName: "अखरोट का जीवाणु झुलसा",
    scientificName: "Xanthomonas arboricola pv. juglandis",
    category: "BACTERIAL",
    parts: ["FRUIT", "LEAF", "STEM"],
    description: [
      "A bacterial disease that blackens young nuts, leaves and shoots. Infected nuts often drop early or have spoiled kernels.",
      "जीवाणु रोग जो छोटे अखरोट, पत्तियों और टहनियों को काला कर देता है। संक्रमित अखरोट अक्सर जल्दी गिर जाते हैं या उनकी गिरी खराब हो जाती है।",
    ],
    causes: [
      "Bacteria survive in buds and catkins and spread by rain during flowering and early nut development.",
      "जीवाणु कलियों और नर फूलों (कैटकिन) में जीवित रहते हैं और फूल आने तथा अखरोट बनने की शुरुआत में बारिश से फैलते हैं।",
    ],
    symptoms: [
      ["Small dark spots on leaves and catkins.", "पत्तियों और नर फूलों पर छोटे काले धब्बे।"],
      ["Black, sunken spots on the green husk that may spread into the shell and kernel.", "हरे छिलके पर काले, धँसे धब्बे जो खोल और गिरी तक फैल सकते हैं।"],
      ["Early drop of young nuts; black lesions on green shoots.", "छोटे अखरोटों का जल्दी गिरना; हरी टहनियों पर काले घाव।"],
    ],
    manage: {
      CULTURAL: [["Prune out dead and blighted shoots, and avoid sprinklers that wet the canopy.", "सूखी और झुलसी टहनियाँ काटें, और छत्र को गीला करने वाले फव्वारों से बचें।"]],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Protection matters most from bud break through nut set when rain is frequent.", "कलियाँ खुलने से लेकर अखरोट बनने तक, जब बारिश बार-बार हो, बचाव सबसे महत्वपूर्ण है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.ucipmWalnutBlight, SRC.eppo("XANTJU", "Xanthomonas arboricola pv. juglandis"), SRC.wiki("Xanthomonas_arboricola", "Xanthomonas arboricola")],
  },
  {
    id: "walnut-anthracnose",
    crop: "walnut",
    name: "Walnut anthracnose",
    hindiName: "अखरोट का एन्थ्रेक्नोज",
    scientificName: "Ophiognomonia leptostyla (syn. Gnomonia leptostyla)",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT"],
    description: [
      "A fungal leaf spot disease that causes early leaf fall and poor kernel filling in wet years.",
      "फफूंद जनित पत्ती धब्बा रोग जो गीले वर्षों में जल्दी पतझड़ और गिरी के कम भराव का कारण बनता है।",
    ],
    causes: [
      "The fungus overwinters in fallen leaves; spring and summer rains spread spores to new leaves and husks.",
      "फफूंद गिरी पत्तियों में सर्दी बिताती है; बसंत और गर्मी की बारिश बीजाणुओं को नई पत्तियों और छिलकों तक पहुँचाती है।",
    ],
    symptoms: [
      ["Dark brown to black irregular spots on leaflets.", "पत्रकों पर गहरे भूरे से काले अनियमित धब्बे।"],
      ["Leaflets yellow and fall early.", "पत्रक पीले होकर जल्दी गिर जाते हैं।"],
      ["Sunken dark spots on the green husk.", "हरे छिलके पर धँसे काले धब्बे।"],
    ],
    manage: {
      CULTURAL: [["Collect and destroy fallen leaves in autumn and winter.", "शरद और सर्दियों में गिरी पत्तियाँ इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Prune to improve air flow through the canopy.", "छत्र में हवा का आवागमन बढ़ाने के लिए छँटाई करें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("GNOMLE", "Ophiognomonia leptostyla"), SRC.wiki("Gnomonia_leptostyla", "Gnomonia leptostyla")],
  },

  // ───────────────────────────── GRAPES ───────────────────────────
  {
    id: "grape-downy-mildew",
    crop: "grapes",
    name: "Downy mildew",
    hindiName: "अंगूर की मृदुरोमिल आसिता (डाउनी मिल्ड्यू)",
    scientificName: "Plasmopara viticola",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "One of the most destructive grapevine diseases in wet weather, attacking leaves, shoots and young bunches.",
      "गीले मौसम में अंगूर के सबसे विनाशकारी रोगों में से एक, जो पत्तियों, टहनियों और छोटे गुच्छों पर हमला करता है।",
    ],
    causes: [
      "A water mould that needs free water on leaves. Warm, rainy and humid weather leads to fast spread.",
      "जल फफूंद जिसे पत्तियों पर पानी की ज़रूरत होती है। गर्म, बरसाती और नम मौसम में यह तेज़ी से फैलता है।",
    ],
    symptoms: [
      ["Yellow, oily looking spots on the upper leaf surface.", "पत्ती की ऊपरी सतह पर पीले, तैलीय दिखने वाले धब्बे।"],
      ["White, downy growth on the underside of the spots.", "धब्बों के नीचे की सतह पर सफ़ेद, रोएँदार परत।"],
      ["Young bunches and berries turn brown, shrivel and drop.", "छोटे गुच्छे और दाने भूरे होकर सिकुड़ते और गिरते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Remove infected leaves and shoots and keep the canopy thin for quick drying.", "संक्रमित पत्तियाँ और टहनियाँ हटाएँ और छत्र को पतला रखें ताकि जल्दी सूखे।"],
        ["Ensure good drainage and avoid wetting foliage during irrigation.", "अच्छी जल निकासी रखें और सिंचाई में पत्तियों को गीला करने से बचें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Protection is most needed after pruning and during rainy spells.", "छँटाई के बाद और बारिश के दौर में बचाव की सबसे अधिक ज़रूरत होती है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauGrapes, SRC.eppo("PLASVI", "Plasmopara viticola"), SRC.wiki("Plasmopara_viticola", "Plasmopara viticola")],
  },
  {
    id: "grape-powdery-mildew",
    crop: "grapes",
    name: "Powdery mildew",
    hindiName: "अंगूर की चूर्णिल आसिता (पाउडरी मिल्ड्यू)",
    scientificName: "Erysiphe necator",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "A fungal disease that covers leaves, shoots and berries with white powder. Infected berries may crack and rot.",
      "फफूंद रोग जो पत्तियों, टहनियों और दानों को सफ़ेद चूर्ण से ढक देता है। संक्रमित दाने फट और सड़ सकते हैं।",
    ],
    causes: [
      "Unlike downy mildew, it spreads in dry, warm weather with moderate humidity and shade. Rain is not needed.",
      "मृदुरोमिल आसिता के विपरीत, यह सूखे, गर्म मौसम में मध्यम नमी और छाया में फैलता है। बारिश की ज़रूरत नहीं होती।",
    ],
    symptoms: [
      ["White to grey powdery patches on both sides of leaves.", "पत्तियों की दोनों सतहों पर सफ़ेद से धूसर चूर्ण जैसे धब्बे।"],
      ["Powdery coating on young berries; berries crack, russet and may split.", "छोटे दानों पर चूर्ण की परत; दाने खुरदुरे होकर फट सकते हैं।"],
      ["Dark, web like marks on shoots.", "टहनियों पर गहरे, जाले जैसे निशान।"],
    ],
    manage: {
      CULTURAL: [["Thin the canopy to improve light and air flow around the bunches.", "गुच्छों के आसपास रोशनी और हवा बढ़ाने के लिए छत्र को पतला करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Start monitoring early in the season, before bunches form.", "मौसम की शुरुआत में, गुच्छे बनने से पहले ही निगरानी शुरू करें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauGrapes, SRC.eppo("UNCINE", "Erysiphe necator")],
  },

  // ───────────────────────────── OLIVE ────────────────────────────
  {
    id: "olive-peacock-spot",
    crop: "olive",
    name: "Olive peacock spot",
    hindiName: "जैतून का मोरपंखी धब्बा रोग",
    scientificName: "Venturia oleaginea (syn. Spilocaea oleaginea)",
    category: "FUNGAL",
    parts: ["LEAF"],
    description: [
      "A common leaf disease of olive that forms round, dark spots resembling the eye on a peacock feather, causing heavy leaf fall.",
      "जैतून का आम पत्ती रोग जो मोर पंख की आँख जैसे गोल, गहरे धब्बे बनाता है और भारी पतझड़ का कारण बनता है।",
    ],
    causes: [
      "Cool, wet weather in autumn, winter and spring. Spores spread by rain splash from infected leaves still on the tree.",
      "शरद, सर्दी और बसंत का ठंडा, गीला मौसम। बीजाणु पेड़ पर लगी संक्रमित पत्तियों से बारिश की छींटों द्वारा फैलते हैं।",
    ],
    symptoms: [
      ["Sooty, dark, round spots on the upper leaf surface, often with a yellow ring.", "पत्ती की ऊपरी सतह पर कालिख जैसे, गहरे, गोल धब्बे, अक्सर पीले घेरे के साथ।"],
      ["Infected leaves yellow and fall, leaving bare shoots.", "संक्रमित पत्तियाँ पीली होकर गिर जाती हैं और टहनियाँ नंगी रह जाती हैं।"],
      ["Reduced flowering and yield on weakened trees.", "कमज़ोर पेड़ों पर फूल और उपज में कमी।"],
    ],
    manage: {
      CULTURAL: [["Prune to open the canopy and improve air movement.", "छत्र खोलने और हवा का आवागमन बढ़ाने के लिए छँटाई करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Protection before the main rainy periods is more effective than treatment after symptoms appear.", "मुख्य बरसाती दौर से पहले बचाव, लक्षण आने के बाद के उपचार से अधिक प्रभावी है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("CYCLOL", "Venturia oleaginea"), SRC.wiki("Venturia_oleaginea", "Venturia oleaginea")],
  },
];
