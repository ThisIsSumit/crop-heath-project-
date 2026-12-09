import { COMMON, type Bi, type DiseaseSeed } from "./disease-types";
import { SRC } from "./sources";

/**
 * Records for the remaining fruit crops of Himachal Pradesh. Each record is a
 * plain-language summary of the sources listed with it. Doses and spray
 * schedules are deliberately left out.
 */

const NO_CURE_VIRUS: Bi = [
  "There is no chemical cure for a virus disease in the plant. Do not spend on sprays to cure infected plants; protection depends on clean planting material and early removal of infected plants.",
  "पौधे में विषाणु (वायरस) रोग का कोई रासायनिक इलाज नहीं है। संक्रमित पौधों को ठीक करने के लिए छिड़काव पर खर्च न करें; बचाव साफ़ रोपण सामग्री और संक्रमित पौधों को जल्दी हटाने पर निर्भर है।",
];

const CLEAN_TOOLS: Bi = [
  "Disinfect pruning tools between trees and burn or bury the cut material away from the orchard.",
  "हर पेड़ के बाद छँटाई के औज़ार कीटाणुरहित करें और काटी गई सामग्री को बाग़ से दूर जलाएँ या गाड़ दें।",
];

export const moreFruitDiseases: DiseaseSeed[] = [
  // ───────────────────────────── KIWI ─────────────────────────────
  {
    id: "kiwi-bacterial-canker",
    crop: "kiwi",
    name: "Kiwifruit bacterial canker (Psa)",
    hindiName: "कीवी का जीवाणु कैंकर (Psa)",
    scientificName: "Pseudomonas syringae pv. actinidiae",
    category: "BACTERIAL",
    parts: ["LEAF", "STEM", "BRANCH", "OTHER"],
    description: [
      "A serious bacterial disease of kiwifruit vines. It causes leaf spots, oozing cankers on canes and trunk, and browning of flower buds, and can kill vines.",
      "कीवी की बेलों का गंभीर जीवाणु रोग। इससे पत्तियों पर धब्बे, बेल और तने पर रिसते कैंकर और फूल की कलियों का भूरा होना होता है, और बेलें मर भी सकती हैं।",
    ],
    causes: [
      "A bacterium that enters through wounds, leaf scars and natural openings. It spreads with rain, wind, pruning tools and infected planting material, and is favoured by cool, wet weather.",
      "एक जीवाणु जो घाव, पत्ती गिरने के निशान और प्राकृतिक छिद्रों से प्रवेश करता है। यह बारिश, हवा, छँटाई के औज़ारों और संक्रमित पौध से फैलता है, और ठंडे, गीले मौसम में बढ़ता है।",
    ],
    symptoms: [
      ["Small dark brown, angular spots on leaves, often with a yellow halo.", "पत्तियों पर छोटे गहरे भूरे, कोणीय धब्बे, अक्सर पीले घेरे के साथ।"],
      ["Reddish brown or whitish ooze from cracks and cankers on canes and the trunk, mostly in spring.", "बेलों और तने की दरारों व कैंकर से लाल भूरा या सफ़ेद सा रिसाव, ज़्यादातर बसंत में।"],
      ["Flower buds turn brown and fail to open; shoots wilt and die back.", "फूल की कलियाँ भूरी होकर नहीं खिलतीं; टहनियाँ मुरझाकर ऊपर से सूखती हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune out infected canes well below the visible symptoms in dry weather.", "सूखे मौसम में संक्रमित बेलों को दिखाई देने वाले लक्षणों से काफ़ी नीचे से काटें।"],
        CLEAN_TOOLS,
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant only certified, disease free nursery plants and avoid unnecessary wounds to vines.", "केवल प्रमाणित, रोगमुक्त नर्सरी पौधे लगाएँ और बेलों पर अनावश्यक घाव से बचें।"]],
      EXPERT: [COMMON.expertConfirm, COMMON.expertSpread],
    },
    sources: [SRC.eppo("PSDMAK", "Pseudomonas syringae pv. actinidiae"), SRC.wiki("Pseudomonas_syringae_pv._actinidiae", "Pseudomonas syringae")],
  },

  // ───────────────────────────── LITCHI ───────────────────────────
  {
    id: "litchi-erinose-mite",
    crop: "litchi",
    name: "Litchi erinose mite",
    hindiName: "लीची का माइट (लीची की मकड़ी)",
    scientificName: "Aceria litchii",
    category: "PEST",
    parts: ["LEAF", "FRUIT", "OTHER"],
    description: [
      "A microscopic mite that makes litchi leaves thick, wrinkled and distorted, with a brown velvet like growth underneath. Heavy attack damages flowers and fruit set.",
      "एक सूक्ष्म माइट जो लीची की पत्तियों को मोटा, झुर्रीदार और टेढ़ा कर देता है, और नीचे की ओर भूरी मखमली परत बना देता है। अधिक प्रकोप से फूल और फल लगना प्रभावित होता है।",
    ],
    causes: [
      "Mites move from old infested leaves to each new flush of leaves and flowers. They spread on infested nursery plants and air layers (gooties) taken from infested trees, and with wind and bees.",
      "माइट पुरानी ग्रसित पत्तियों से हर नई पत्ती और फूल की बढ़वार पर चले जाते हैं। ये ग्रसित नर्सरी पौधों और ग्रसित पेड़ों से बनाई गई गूटी से, तथा हवा और मधुमक्खियों से फैलते हैं।",
    ],
    symptoms: [
      ["Hairy, blister like swellings on the upper side of leaves.", "पत्तियों की ऊपरी सतह पर रोएँदार, फफोले जैसे उभार।"],
      ["Brown to reddish brown felt like growth on the underside of leaves.", "पत्तियों की निचली सतह पर भूरी से लाल भूरी मखमल जैसी परत।"],
      ["Leaves thicken, wrinkle and curl; flowers may be destroyed and little fruit sets.", "पत्तियाँ मोटी, झुर्रीदार और मुड़ी हुई; फूल नष्ट हो सकते हैं और बहुत कम फल लगते हैं।"],
    ],
    manage: {
      CULTURAL: [["Prune off as much infested foliage as possible and destroy it.", "जितनी हो सके ग्रसित पत्तियाँ और टहनियाँ काटकर नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [
        ["Use only clean, mite free planting material, and do not take air layers from infested trees.", "केवल साफ़, माइट रहित पौध लगाएँ और ग्रसित पेड़ों से गूटी न बनाएँ।"],
        ["Check each new flush of leaves; control works best when started as soon as new growth appears.", "हर नई बढ़वार की जाँच करें; नियंत्रण नई बढ़वार दिखते ही शुरू करने पर सबसे अच्छा काम करता है।"],
      ],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.qldLycheeErinoseMite],
  },

  // ───────────────────────── ORANGE / KINNOW ──────────────────────
  {
    id: "orange-phytophthora-gummosis",
    crop: "orange",
    name: "Citrus gummosis (Phytophthora foot rot)",
    hindiName: "नींबू वर्गीय फलों का गोंद रोग (गमोसिस)",
    scientificName: "Phytophthora spp., including Phytophthora citrophthora",
    category: "FUNGAL",
    parts: ["STEM", "ROOT", "BRANCH"],
    description: [
      "A soil borne water mould disease that rots the bark at the base of the trunk. Gum oozes from cracks and the tree slowly declines as the trunk is girdled.",
      "मिट्टी से फैलने वाला जल फफूंद रोग जो तने के निचले हिस्से की छाल को सड़ा देता है। दरारों से गोंद निकलता है और तना घिरने से पेड़ धीरे धीरे कमज़ोर होता जाता है।",
    ],
    causes: [
      "The pathogen is present in most citrus soils and is splashed onto the trunk by water. Wet soil, poor drainage, irrigation water touching the trunk and a low bud union favour infection.",
      "यह रोगजनक ज़्यादातर बाग़ों की मिट्टी में मौजूद होता है और पानी की छींटों से तने तक पहुँचता है। गीली मिट्टी, ख़राब जल निकासी, सिंचाई के पानी का तने को छूना और नीचे बना कलम जोड़ संक्रमण बढ़ाते हैं।",
    ],
    symptoms: [
      ["Gum or sap oozing from small cracks in the bark near the base of the trunk.", "तने के निचले हिस्से में छाल की छोटी दरारों से गोंद या रस निकलना।"],
      ["The affected bark turns dark, dries, cracks and peels off; the lesion spreads around the trunk.", "प्रभावित छाल गहरी होकर सूखती, फटती और उतर जाती है; घाव तने के चारों ओर फैलता है।"],
      ["Leaves turn pale yellow, the canopy thins and twigs die back as the tree declines.", "पेड़ कमज़ोर होने पर पत्तियाँ पीली पड़ती हैं, छत्र विरल होता है और टहनियाँ सूखने लगती हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Improve drainage and keep irrigation water away from the trunk, for example with a double ring basin.", "जल निकासी सुधारें और सिंचाई का पानी तने से दूर रखें, जैसे दोहरी थाला (डबल रिंग) विधि से।"],
        ["Early lesions can be cleaned by removing the diseased bark with a margin of healthy bark and letting the area dry. Ask an expert to show you how.", "शुरुआती घाव में रोगग्रस्त छाल को आसपास की थोड़ी स्वस्थ छाल के साथ हटाकर सूखने दिया जा सकता है। इसकी विधि विशेषज्ञ से सीखें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant with the bud union well above the soil and use rootstocks recommended for your area.", "कलम जोड़ को मिट्टी से काफ़ी ऊपर रखकर पौधा लगाएँ और अपने क्षेत्र के लिए अनुशंसित मूलवृंत का उपयोग करें।"]],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.ucipmCitrusGummosis, SRC.tnauCitrus, SRC.eppo("PHYTCO", "Phytophthora citrophthora")],
  },
  {
    id: "orange-citrus-tristeza",
    crop: "orange",
    name: "Citrus tristeza (decline)",
    hindiName: "नींबू वर्गीय फलों का ट्रिस्टेज़ा (क्षय रोग)",
    scientificName: "Citrus tristeza virus (CTV)",
    category: "VIRAL",
    parts: ["LEAF", "STEM", "ROOT", "FRUIT"],
    description: [
      "A virus disease that causes decline of citrus trees, especially on susceptible rootstocks. Some strains cause pitting of the wood under the bark.",
      "विषाणु रोग जो नींबू वर्गीय पेड़ों में क्षय (डिक्लाइन) करता है, ख़ासकर संवेदनशील मूलवृंत पर। कुछ प्रकार छाल के नीचे की लकड़ी में गड्ढे भी बनाते हैं।",
    ],
    causes: [
      "Spread through budding and grafting with infected budwood, and by aphids feeding on citrus.",
      "संक्रमित कलम से बडिंग और ग्राफ़्टिंग के ज़रिये, और नींबू वर्गीय पौधों पर रस चूसने वाले माहू (एफिड) से फैलता है।",
    ],
    symptoms: [
      ["Light green or yellowish foliage, poor new growth and some leaf drop.", "हल्की हरी या पीली पत्तियाँ, कमज़ोर नई बढ़वार और कुछ पत्तियों का झड़ना।"],
      ["A heavy crop of small fruit on a declining tree.", "कमज़ोर होते पेड़ पर छोटे आकार के बहुत सारे फल।"],
      ["Feeder roots die back; with some strains, pits or grooves appear in the wood under the bark.", "बारीक जड़ें सूखने लगती हैं; कुछ प्रकारों में छाल के नीचे लकड़ी पर गड्ढे या धारियाँ दिखती हैं।"],
    ],
    manage: {
      CULTURAL: [["Remove badly declining trees and replace them with healthy plants on tolerant rootstock.", "बहुत कमज़ोर पेड़ हटाएँ और सहनशील मूलवृंत पर बने स्वस्थ पौधे लगाएँ।"]],
      CHEMICAL: [NO_CURE_VIRUS],
      PREVENTION: [["Buy plants only from certified nurseries and use virus free budwood when grafting or top working.", "केवल प्रमाणित नर्सरी से पौधे ख़रीदें और ग्राफ़्टिंग में विषाणुमुक्त कलम ही लगाएँ।"]],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.ucipmCitrusTristeza, SRC.tnauCitrus, SRC.eppo("CTV000", "Citrus tristeza virus"), SRC.wiki("Citrus_tristeza_virus", "Citrus tristeza virus")],
  },

  // ───────────────────────────── GALGAL ───────────────────────────
  {
    id: "galgal-citrus-scab",
    crop: "galgal",
    name: "Citrus scab",
    hindiName: "नींबू वर्गीय फलों की स्कैब (खुरंड)",
    scientificName: "Elsinoë fawcettii",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "A fungal disease that forms raised, corky, wart like scabs on young leaves, twigs and fruit of lemons and other acid citrus.",
      "फफूंद रोग जो नींबू और दूसरे खट्टे नींबू वर्गीय फलों की नई पत्तियों, टहनियों और फलों पर उभरे, कॉर्क जैसे, मस्से नुमा खुरंड बनाता है।",
    ],
    causes: [
      "Only young, tender tissue is infected. Rain and long wet periods during new growth and early fruit development spread the fungus by water splash.",
      "केवल नए, कोमल भाग संक्रमित होते हैं। नई बढ़वार और फल बनने के शुरुआती समय में बारिश और लंबे गीले मौसम में फफूंद पानी की छींटों से फैलती है।",
    ],
    symptoms: [
      ["Small raised, corky spots on young leaves that become wart like; leaves may pucker and distort.", "नई पत्तियों पर छोटे उभरे, कॉर्क जैसे धब्बे जो मस्से जैसे बन जाते हैं; पत्तियाँ सिकुड़ और टेढ़ी हो सकती हैं।"],
      ["Rough, raised scabs on fruit skin, buff to grey in colour; the pulp is not affected.", "फल के छिलके पर खुरदरे, उभरे, हल्के भूरे से स्लेटी खुरंड; गूदे पर असर नहीं होता।"],
    ],
    manage: {
      CULTURAL: [["Prune out scabby twigs and keep the canopy open so leaves dry quickly.", "खुरंड वाली टहनियाँ काटें और छत्र खुला रखें ताकि पत्तियाँ जल्दी सूखें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Avoid overhead watering and watch new flushes closely during wet weather.", "ऊपर से पानी देने से बचें और गीले मौसम में नई बढ़वार पर कड़ी नज़र रखें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauCitrus, SRC.eppo("ELSIFA", "Elsinoë fawcettii"), SRC.wiki("Elsino%C3%AB_fawcettii", "Elsinoë fawcettii")],
  },
  {
    id: "galgal-citrus-leaf-miner",
    crop: "galgal",
    name: "Citrus leaf miner",
    hindiName: "नींबू का पत्ती सुरंगक (लीफ़ माइनर)",
    scientificName: "Phyllocnistis citrella",
    category: "PEST",
    parts: ["LEAF"],
    description: [
      "The larva of a tiny moth that tunnels inside young citrus leaves, leaving silvery winding trails and curled leaves. It is most harmful to nursery plants and young trees.",
      "एक छोटे पतंगे की सुंडी जो नई पत्तियों के अंदर सुरंग बनाती है, जिससे चाँदी जैसी टेढ़ी मेढ़ी लकीरें और मुड़ी पत्तियाँ दिखती हैं। यह नर्सरी पौधों और छोटे पेड़ों को सबसे ज़्यादा नुकसान करती है।",
    ],
    causes: [
      "Moths lay eggs on newly emerged leaves (new flush). Damage is highest when trees put out new growth in the warmer months.",
      "पतंगे नई निकली पत्तियों पर अंडे देते हैं। गर्म महीनों में जब पेड़ों पर नई बढ़वार आती है, तब नुकसान सबसे अधिक होता है।",
    ],
    symptoms: [
      ["Silvery, winding tunnels (mines) on young leaves, with a thin dark line of droppings in the middle.", "नई पत्तियों पर चाँदी जैसी टेढ़ी मेढ़ी सुरंगें, जिनके बीच में मल की पतली काली लकीर होती है।"],
      ["Mined leaves curl and look distorted; the leaf edge may be rolled over the pupa.", "सुरंग वाली पत्तियाँ मुड़ी और बेढंगी दिखती हैं; पत्ती का किनारा प्यूपा के ऊपर लिपटा हो सकता है।"],
    ],
    manage: {
      CULTURAL: [["On young plants, pick off and destroy heavily mined shoots. Light damage on mature trees usually does not need treatment.", "छोटे पौधों पर अधिक सुरंग वाली टहनियाँ तोड़कर नष्ट करें। बड़े पेड़ों पर हल्के नुकसान में आमतौर पर उपचार की ज़रूरत नहीं होती।"]],
      BIOLOGICAL: [["Small parasitic wasps and other natural enemies attack the larvae; avoid unnecessary broad spectrum sprays that kill them.", "छोटे परजीवी ततैये और दूसरे मित्र कीट सुंडियों पर हमला करते हैं; अनावश्यक व्यापक असर वाले छिड़काव से बचें जो इन्हें मार देते हैं।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Avoid irregular watering and fertiliser that cause repeated, scattered flushes of new growth.", "अनियमित सिंचाई और खाद से बचें, जिससे बार बार बिखरी हुई नई बढ़वार आती है।"]],
    },
    sources: [SRC.ucipmCitrusLeafminer, SRC.eppo("PHYNCI", "Phyllocnistis citrella"), SRC.wiki("Phyllocnistis_citrella", "Phyllocnistis citrella")],
  },

  // ─────────────────────────── GRAPEFRUIT ─────────────────────────
  {
    id: "grapefruit-citrus-leaf-miner",
    crop: "grapefruit",
    name: "Citrus leaf miner",
    hindiName: "नींबू का पत्ती सुरंगक (लीफ़ माइनर)",
    scientificName: "Phyllocnistis citrella",
    category: "PEST",
    parts: ["LEAF"],
    description: [
      "The larva of a tiny moth that tunnels inside young leaves of grapefruit and other citrus, leaving silvery winding trails and curled leaves.",
      "एक छोटे पतंगे की सुंडी जो चकोतरा और दूसरे नींबू वर्गीय पौधों की नई पत्तियों के अंदर सुरंग बनाती है, जिससे चाँदी जैसी टेढ़ी मेढ़ी लकीरें और मुड़ी पत्तियाँ दिखती हैं।",
    ],
    causes: [
      "Moths lay eggs on newly emerged leaves. Damage is highest on young trees during flushes of new growth.",
      "पतंगे नई निकली पत्तियों पर अंडे देते हैं। नई बढ़वार के समय छोटे पेड़ों पर नुकसान सबसे अधिक होता है।",
    ],
    symptoms: [
      ["Silvery, winding tunnels on young leaves with a thin dark line of droppings in the middle.", "नई पत्तियों पर चाँदी जैसी टेढ़ी मेढ़ी सुरंगें, जिनके बीच में मल की पतली काली लकीर होती है।"],
      ["Curled, distorted young leaves.", "मुड़ी और बेढंगी नई पत्तियाँ।"],
    ],
    manage: {
      CULTURAL: [["On young plants, remove and destroy heavily mined shoots.", "छोटे पौधों पर अधिक सुरंग वाली टहनियाँ हटाकर नष्ट करें।"]],
      BIOLOGICAL: [["Protect natural enemies by avoiding unnecessary broad spectrum sprays.", "अनावश्यक व्यापक असर वाले छिड़काव से बचकर मित्र कीटों को बचाएँ।"]],
      CHEMICAL: [COMMON.chemicalLocal],
    },
    sources: [SRC.ucipmCitrusLeafminer, SRC.eppo("PHYNCI", "Phyllocnistis citrella")],
  },

  // ───────────────────────────── AMLA ─────────────────────────────
  {
    id: "amla-rust",
    crop: "amla",
    name: "Aonla rust",
    hindiName: "आंवले का रतुआ (रस्ट)",
    scientificName: "Ravenelia emblicae",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT"],
    description: [
      "A rust disease that forms dark pustules on fruit, often in rings, and brownish pustules on leaves. Affected fruit loses market value.",
      "रतुआ रोग जो फलों पर गहरे रंग के दाने, अक्सर छल्ले के रूप में, और पत्तियों पर भूरे दाने बनाता है। प्रभावित फलों का बाज़ार मूल्य घट जाता है।",
    ],
    causes: [
      "A rust fungus. Conditions after the monsoon, around September, favour the disease.",
      "एक रतुआ फफूंद। बरसात के बाद, लगभग सितंबर का मौसम रोग के लिए अनुकूल होता है।",
    ],
    symptoms: [
      ["A few black pustules on fruit that later form a ring; pustules join and cover large areas.", "फलों पर कुछ काले दाने जो बाद में छल्ला बनाते हैं; दाने मिलकर बड़े हिस्से को ढक लेते हैं।"],
      ["Pinkish brown pustules on leaves, in groups or scattered.", "पत्तियों पर गुलाबी भूरे दाने, गुच्छों में या बिखरे हुए।"],
    ],
    manage: {
      CULTURAL: [["Collect and destroy fallen infected leaves and fruit.", "गिरी हुई संक्रमित पत्तियाँ और फल इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Watch trees closely after the monsoon and ask about less susceptible varieties when planting.", "बरसात के बाद पेड़ों पर कड़ी नज़र रखें और नए पौधे लगाते समय कम संवेदनशील किस्मों के बारे में पूछें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.vikaspediaAmla, SRC.icarAonlaRust],
  },

  // ───────────────────────────── ALMOND ───────────────────────────
  {
    id: "almond-shot-hole",
    crop: "almond",
    name: "Almond shot hole",
    hindiName: "बादाम का छर्रा रोग (शॉट होल)",
    scientificName: "Wilsonomyces carpophilus (syn. Stigmina carpophila)",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "BRANCH"],
    description: [
      "A fungal disease of stone fruits and almond. Leaf spots drop out and leave small round holes, as if the leaf were hit by shot.",
      "गुठलीदार फलों और बादाम का फफूंद रोग। पत्तियों के धब्बे गिरकर छोटे गोल छेद छोड़ देते हैं, जैसे पत्ती पर छर्रे लगे हों।",
    ],
    causes: [
      "The fungus survives in infected buds and twig lesions and spreads by rain splash during wet weather.",
      "फफूंद संक्रमित कलियों और टहनियों के घावों में जीवित रहती है और गीले मौसम में बारिश की छींटों से फैलती है।",
    ],
    symptoms: [
      ["Small reddish to purplish spots on leaves that turn brown; the centres fall out, leaving holes.", "पत्तियों पर छोटे लाल से बैंगनी धब्बे जो भूरे हो जाते हैं; बीच का हिस्सा गिरकर छेद बन जाता है।"],
      ["Spots on young fruit or hulls, sometimes with gum.", "छोटे फलों या छिलकों पर धब्बे, कभी कभी गोंद के साथ।"],
      ["Dark lesions on buds and twigs.", "कलियों और टहनियों पर गहरे घाव।"],
    ],
    manage: {
      CULTURAL: [["Prune out infected twigs and collect fallen leaves.", "संक्रमित टहनियाँ काटें और गिरी पत्तियाँ इकट्ठा करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Avoid wetting the foliage when irrigating and keep the canopy open.", "सिंचाई में पत्तियों को गीला करने से बचें और छत्र खुला रखें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("STIGCA", "Wilsonomyces carpophilus"), SRC.wiki("Stigmina_carpophila", "Stigmina carpophila")],
  },

  // ───────────────────────────── LOQUAT ───────────────────────────
  {
    id: "loquat-scab",
    crop: "loquat",
    name: "Loquat scab",
    hindiName: "लुकाट की स्कैब (खुरंड)",
    scientificName: "Fusicladium eriobotryae (syn. Spilocaea eriobotryae)",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "OTHER"],
    description: [
      "A fungal disease that causes dark, velvety spots on leaves and scabby spots on fruit, which may crack and drop.",
      "फफूंद रोग जिससे पत्तियों पर गहरे, मखमली धब्बे और फलों पर खुरंड जैसे धब्बे बनते हैं; फल फट कर गिर सकते हैं।",
    ],
    causes: [
      "The fungus survives in fallen debris. Mild, moist weather favours spore release and repeated infection.",
      "फफूंद गिरे हुए पौध अवशेषों में जीवित रहती है। हल्का और नम मौसम बीजाणु निकलने और बार बार संक्रमण के लिए अनुकूल है।",
    ],
    symptoms: [
      ["Olive green to black, round, scabby or velvety spots on leaves; leaves may yellow or redden and drop early.", "पत्तियों पर जैतूनी हरे से काले, गोल, खुरंड या मखमल जैसे धब्बे; पत्तियाँ पीली या लाल होकर जल्दी गिर सकती हैं।"],
      ["Scabby, often sunken spots on fruit, which may crack, shrivel and drop.", "फलों पर खुरंड जैसे, अक्सर धँसे धब्बे; फल फट, सिकुड़ और गिर सकते हैं।"],
      ["In severe cases, shoots die back.", "गंभीर स्थिति में टहनियाँ ऊपर से सूखने लगती हैं।"],
    ],
    manage: {
      CULTURAL: [["Rake up and destroy fallen leaves and fruit, and prune out affected shoots.", "गिरी हुई पत्तियाँ और फल इकट्ठा करके नष्ट करें और प्रभावित टहनियाँ काटें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Keep the canopy open for good air movement.", "हवा के अच्छे आवागमन के लिए छत्र खुला रखें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.vikaspediaLoquat, SRC.eppo("SPILER", "Spilocaea eriobotryae")],
  },

  // ───────────────────────────── PECAN ────────────────────────────
  {
    id: "pecan-scab",
    crop: "pecan",
    name: "Pecan scab",
    hindiName: "पेकन की स्कैब (खुरंड)",
    scientificName: "Venturia effusa",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "The most damaging disease of pecan in humid regions. It causes dark lesions on leaves, twigs and nut shucks, leading to small or dropped nuts.",
      "नम क्षेत्रों में पेकन का सबसे नुकसानदायक रोग। इससे पत्तियों, टहनियों और गिरी के छिलकों पर गहरे घाव होते हैं, जिससे गिरी छोटी रह जाती है या गिर जाती है।",
    ],
    causes: [
      "Infection starts in early spring and repeats through summer. Wind and rain spread the fungus, and wet, humid weather favours it.",
      "संक्रमण बसंत की शुरुआत में होता है और गर्मियों तक दोहराता रहता है। हवा और बारिश से फफूंद फैलती है, और गीला, नम मौसम इसके लिए अनुकूल है।",
    ],
    symptoms: [
      ["Olive brown to black spots on young leaves and leaf stalks.", "नई पत्तियों और डंठलों पर जैतूनी भूरे से काले धब्बे।"],
      ["Black spots on nut shucks that merge until the shuck turns black.", "गिरी के छिलके पर काले धब्बे जो मिलकर पूरा छिलका काला कर देते हैं।"],
      ["Badly affected nuts stay small or drop early.", "अधिक प्रभावित गिरियाँ छोटी रह जाती हैं या जल्दी गिर जाती हैं।"],
    ],
    manage: {
      CULTURAL: [["Remove fallen leaves, shucks and infected twigs to reduce the fungus carried over to the next season.", "अगले मौसम तक फफूंद बचने से रोकने के लिए गिरी पत्तियाँ, छिलके और संक्रमित टहनियाँ हटाएँ।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Keep trees well spaced and pruned so the canopy dries quickly after rain.", "पेड़ों में उचित दूरी और छँटाई रखें ताकि बारिश के बाद छत्र जल्दी सूखे।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("CLADCA", "Venturia effusa"), SRC.wiki("Pecan_scab", "Pecan scab")],
  },

  // ──────────────────────────── HAZELNUT ──────────────────────────
  {
    id: "hazelnut-big-bud-mite",
    crop: "hazelnut",
    name: "Hazelnut big bud mite",
    hindiName: "हेज़लनट का बड़ी कली माइट",
    scientificName: "Phytoptus avellanae",
    category: "PEST",
    parts: ["OTHER"],
    description: [
      "A microscopic gall mite that lives inside hazel buds and makes them swell into large, round 'big buds' that fail to grow normally.",
      "एक सूक्ष्म गाँठ (गॉल) माइट जो हेज़ल की कलियों के अंदर रहता है और उन्हें बड़ी, गोल 'मोटी कलियों' में बदल देता है, जो सामान्य रूप से नहीं बढ़तीं।",
    ],
    causes: [
      "Mites feed and multiply inside the buds. They move to new buds and spread on infested planting material.",
      "माइट कलियों के अंदर रस चूसते और बढ़ते हैं। ये नई कलियों में चले जाते हैं और ग्रसित पौध से फैलते हैं।",
    ],
    symptoms: [
      ["Buds swollen to an abnormal, round shape, up to about a centimetre across, most visible in winter.", "कलियाँ असामान्य रूप से गोल और लगभग एक सेंटीमीटर तक फूली हुई, जो सर्दियों में सबसे साफ़ दिखती हैं।"],
      ["Swollen buds fail to open properly and dry out, reducing the crop.", "फूली कलियाँ ठीक से नहीं खुलतीं और सूख जाती हैं, जिससे उपज घटती है।"],
    ],
    manage: {
      CULTURAL: [["On small plants, pick off and destroy swollen buds in winter.", "छोटे पौधों पर सर्दियों में फूली हुई कलियाँ तोड़कर नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant only clean, mite free plants.", "केवल साफ़, माइट रहित पौधे लगाएँ।"]],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.eppo("ERPHAV", "Phytoptus avellanae"), SRC.wiki("Phytoptus_avellanae", "Phytoptus avellanae")],
  },

  // ───────────────────────────── PAPAYA ───────────────────────────
  {
    id: "papaya-ringspot",
    crop: "papaya",
    name: "Papaya ring spot",
    hindiName: "पपीते का वलय चित्ती रोग (रिंग स्पॉट)",
    scientificName: "Papaya ringspot virus (PRSV)",
    category: "VIRAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "The most serious virus disease of papaya. Leaves become mottled and deformed, plants are stunted and fruit shows ring shaped spots.",
      "पपीते का सबसे गंभीर विषाणु रोग। पत्तियाँ चितकबरी और विकृत हो जाती हैं, पौधे बौने रह जाते हैं और फलों पर छल्लेदार धब्बे बनते हैं।",
    ],
    causes: [
      "Spread by aphids feeding on papaya. The virus also infects cucurbits such as pumpkin and gourds. It is not spread through seed.",
      "पपीते पर रस चूसने वाले माहू (एफिड) से फैलता है। यह विषाणु कद्दू और लौकी जैसी कद्दूवर्गीय फसलों को भी संक्रमित करता है। यह बीज से नहीं फैलता।",
    ],
    symptoms: [
      ["Mosaic mottling, vein clearing and dark green blisters on leaves.", "पत्तियों पर चितकबरापन, नसों का साफ़ दिखना और गहरे हरे फफोले।"],
      ["Leaves become narrow and distorted, like shoe strings, and plants are stunted.", "पत्तियाँ पतली और विकृत, धागे जैसी हो जाती हैं और पौधे बौने रह जाते हैं।"],
      ["Circular, ring shaped spots on fruit; plants infected early may bear no fruit.", "फलों पर गोल, छल्लेदार धब्बे; जल्दी संक्रमित पौधों पर फल नहीं लगते।"],
    ],
    manage: {
      CULTURAL: [
        ["Remove and destroy infected plants as soon as symptoms are seen.", "लक्षण दिखते ही संक्रमित पौधे उखाड़कर नष्ट करें।"],
        ["Do not grow cucurbits around the papaya field.", "पपीते के खेत के आसपास कद्दूवर्गीय फसलें न उगाएँ।"],
      ],
      CHEMICAL: [NO_CURE_VIRUS],
      PREVENTION: [
        ["Raise seedlings under insect proof net and plant only disease free seedlings.", "पौध कीटरोधी जाली के अंदर तैयार करें और केवल रोगमुक्त पौध लगाएँ।"],
        ["TNAU suggests raising a barrier crop of maize or sorghum around the field before planting papaya.", "TNAU पपीता लगाने से पहले खेत के चारों ओर मक्का या ज्वार की अवरोधक फसल उगाने का सुझाव देता है।"],
      ],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.tnauPapaya, SRC.eppo("PRSV00", "Papaya ringspot virus"), SRC.wiki("Papaya_ringspot_virus", "Papaya ringspot virus")],
  },
  {
    id: "papaya-foot-rot",
    crop: "papaya",
    name: "Papaya stem and foot rot",
    hindiName: "पपीते का तना एवं पाद गलन",
    scientificName: "Pythium aphanidermatum",
    category: "FUNGAL",
    parts: ["STEM", "ROOT", "LEAF"],
    description: [
      "A soil borne disease that rots the stem at ground level. The plant wilts and eventually falls over and dies.",
      "मिट्टी से फैलने वाला रोग जो ज़मीन की सतह पर तने को सड़ा देता है। पौधा मुरझाकर अंत में गिर जाता है और मर जाता है।",
    ],
    causes: [
      "A water mould in the soil. Waterlogging and water standing around the stem during the rains favour it.",
      "मिट्टी में रहने वाली जल फफूंद। बरसात में जलभराव और तने के आसपास पानी रुकना इसके लिए अनुकूल है।",
    ],
    symptoms: [
      ["Water soaked patches on the stem at ground level that enlarge and girdle the stem.", "ज़मीन की सतह पर तने पर पानी सोखे जैसे धब्बे जो बढ़कर तने को घेर लेते हैं।"],
      ["The affected area turns brown or black and rots.", "प्रभावित भाग भूरा या काला होकर सड़ जाता है।"],
      ["Top leaves turn yellow and droop; the whole plant topples over and dies.", "ऊपर की पत्तियाँ पीली होकर लटक जाती हैं; पूरा पौधा गिरकर मर जाता है।"],
    ],
    manage: {
      CULTURAL: [
        ["Provide good drainage and do not let water stand around the stem.", "अच्छी जल निकासी रखें और तने के आसपास पानी न रुकने दें।"],
        ["Remove and destroy fallen plants, and do not replant papaya in the same spot straight away.", "गिरे हुए पौधे हटाकर नष्ट करें और उसी जगह तुरंत दोबारा पपीता न लगाएँ।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant on raised beds or mounds in heavy soil.", "भारी मिट्टी में ऊँची क्यारियों या मेड़ों पर पौधे लगाएँ।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauPapaya, SRC.eppo("PYTHAP", "Pythium aphanidermatum")],
  },

  // ───────────────────────────── BANANA ───────────────────────────
  {
    id: "banana-panama-wilt",
    crop: "banana",
    name: "Panama wilt (Fusarium wilt)",
    hindiName: "केले का पनामा उकठा रोग",
    scientificName: "Fusarium oxysporum f. sp. cubense",
    category: "FUNGAL",
    parts: ["LEAF", "STEM", "ROOT"],
    description: [
      "A soil borne fungal wilt that blocks the water conducting vessels of the banana plant. Leaves yellow and collapse and the pseudostem splits.",
      "मिट्टी से फैलने वाला फफूंद उकठा रोग जो केले के पौधे की पानी ले जाने वाली नलियों को बंद कर देता है। पत्तियाँ पीली होकर लटक जाती हैं और आभासी तना फट जाता है।",
    ],
    causes: [
      "The fungus lives in soil and enters through the roots. It spreads with infected suckers, soil on tools and vehicles, and irrigation water.",
      "फफूंद मिट्टी में रहती है और जड़ों से प्रवेश करती है। यह संक्रमित पुत्तियों (सकर), औज़ारों और वाहनों पर लगी मिट्टी तथा सिंचाई के पानी से फैलती है।",
    ],
    symptoms: [
      ["Lower leaves wilt and turn yellow, starting at the margins, then bright yellow with dead edges.", "निचली पत्तियाँ किनारों से मुरझाकर पीली होती हैं, फिर चमकीली पीली होकर किनारे सूख जाते हैं।"],
      ["Splitting at the base of the pseudostem.", "आभासी तने के निचले हिस्से का फटना।"],
      ["A cut through the corm or pseudostem shows reddish brown to dark discolouration of the vessels.", "कंद या आभासी तना काटने पर नलियों में लाल भूरा से गहरा रंग दिखता है।"],
    ],
    manage: {
      CULTURAL: [["Remove and destroy infected plants and crop residue after harvest.", "संक्रमित पौधे और तुड़ाई के बाद के अवशेष हटाकर नष्ट करें।"]],
      BIOLOGICAL: [["TNAU lists soil application of the beneficial bacterium Bacillus subtilis with farmyard manure. Ask your KVK about a suitable product and method.", "TNAU गोबर की खाद के साथ लाभकारी जीवाणु बैसिलस सबटिलिस को मिट्टी में डालने का उल्लेख करता है। उपयुक्त उत्पाद और विधि के लिए अपने KVK से पूछें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Plant healthy suckers from disease free fields and clean soil off tools moving between fields.", "रोगमुक्त खेतों की स्वस्थ पुत्तियाँ लगाएँ और एक खेत से दूसरे में जाते समय औज़ारों की मिट्टी साफ़ करें।"]],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.tnauBanana, SRC.eppo("FUSACB", "Fusarium oxysporum f. sp. cubense"), SRC.wiki("Panama_disease", "Panama disease")],
  },
  {
    id: "banana-bunchy-top",
    crop: "banana",
    name: "Banana bunchy top",
    hindiName: "केले का शीर्ष गुच्छ रोग (बंची टॉप)",
    scientificName: "Banana bunchy top virus (BBTV)",
    category: "VIRAL",
    parts: ["LEAF", "FRUIT", "OTHER"],
    description: [
      "A destructive virus disease. New leaves stay short and narrow and crowd together at the top of the plant, which rarely bears a proper bunch.",
      "विनाशकारी विषाणु रोग। नई पत्तियाँ छोटी और पतली रहकर पौधे के शीर्ष पर गुच्छे में इकट्ठी हो जाती हैं, और पौधे पर शायद ही ठीक घौद लगती है।",
    ],
    causes: [
      "Spread by infected suckers and by the banana aphid.",
      "संक्रमित पुत्तियों (सकर) और केले के माहू (एफिड) से फैलता है।",
    ],
    symptoms: [
      ["Dark green streaks along the veins on the lower part of the leaf midrib and leaf stalk.", "पत्ती की मध्य शिरा के निचले हिस्से और डंठल पर नसों के साथ गहरी हरी धारियाँ।"],
      ["Leaves appear bunched at the top of the plant.", "पत्तियाँ पौधे के शीर्ष पर गुच्छे जैसी दिखती हैं।"],
      ["Infected plants usually do not fruit; any bunch is small with twisted fingers.", "संक्रमित पौधों पर आमतौर पर फल नहीं लगते; घौद लगे तो छोटी और मुड़ी हुई फलियों वाली होती है।"],
    ],
    manage: {
      CULTURAL: [["Uproot and destroy infected plants with their suckers, and keep the field clean and weed free so new cases are seen early.", "संक्रमित पौधों को पुत्तियों सहित उखाड़कर नष्ट करें और खेत को साफ़ व खरपतवार रहित रखें ताकि नए मामले जल्दी दिखें।"]],
      CHEMICAL: [NO_CURE_VIRUS],
      PREVENTION: [["Use only virus free planting material.", "केवल विषाणुमुक्त रोपण सामग्री का उपयोग करें।"]],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.tnauBanana, SRC.eppo("BBTV00", "Banana bunchy top virus"), SRC.wiki("Banana_bunchy_top_virus", "Banana bunchy top virus")],
  },

  // ──────────────────────────── JACKFRUIT ─────────────────────────
  {
    id: "jackfruit-fruit-rot",
    crop: "jackfruit",
    name: "Jackfruit fruit rot",
    hindiName: "कटहल का फल सड़न रोग",
    scientificName: "Rhizopus artocarpi",
    category: "FUNGAL",
    parts: ["FRUIT", "OTHER"],
    description: [
      "A soft rot of young fruits and male flower spikes. Many affected fruits fall early, and only a small share may reach maturity.",
      "छोटे फलों और नर फूलों की नरम सड़न। कई प्रभावित फल जल्दी गिर जाते हैं और बहुत कम फल ही पक पाते हैं।",
    ],
    causes: [
      "A fungus that attacks young fruit and male inflorescences; mature fruit is usually not attacked.",
      "एक फफूंद जो छोटे फलों और नर पुष्पक्रम पर हमला करती है; पके फल आमतौर पर प्रभावित नहीं होते।",
    ],
    symptoms: [
      ["A greyish mould growth on young fruit that becomes dense and black.", "छोटे फलों पर स्लेटी फफूंद की परत जो घनी होकर काली हो जाती है।"],
      ["Soft rot that spreads until the whole fruit or flower spike rots and falls.", "नरम सड़न जो बढ़ते बढ़ते पूरे फल या फूल को सड़ाकर गिरा देती है।"],
    ],
    manage: {
      CULTURAL: [["Collect and destroy rotting fruits and fallen flower spikes.", "सड़े फल और गिरे हुए फूल इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Keep the area under the tree clean, as the fungus builds up on rotting material.", "पेड़ के नीचे की जगह साफ़ रखें, क्योंकि फफूंद सड़ते अवशेषों पर बढ़ती है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauJackfruit],
  },

  // ───────────────────────────── BER ──────────────────────────────
  {
    id: "ber-powdery-mildew",
    crop: "ber",
    name: "Ber powdery mildew",
    hindiName: "बेर का चूर्णिल आसिता (खर्रा रोग)",
    scientificName: "Oidium erysiphoides f. sp. zizyphi",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT"],
    description: [
      "A fungal disease that covers young leaves and fruit with white powder. Affected fruit drops early or becomes corky, cracked and unmarketable.",
      "फफूंद रोग जो नई पत्तियों और फलों को सफ़ेद चूर्ण से ढक देता है। प्रभावित फल जल्दी गिर जाते हैं या कॉर्क जैसे, फटे और बिकने लायक नहीं रहते।",
    ],
    causes: [
      "A powdery mildew fungus that attacks developing leaves and young fruit; spores spread through the air.",
      "चूर्णिल आसिता फफूंद जो बढ़ती पत्तियों और छोटे फलों पर हमला करती है; बीजाणु हवा से फैलते हैं।",
    ],
    symptoms: [
      ["White powdery growth on young leaves, which shrink and fall.", "नई पत्तियों पर सफ़ेद चूर्ण, जिससे वे सिकुड़कर गिर जाती हैं।"],
      ["Small white powdery patches on young fruit that merge and turn brown to dark brown.", "छोटे फलों पर सफ़ेद चूर्ण के धब्बे जो मिलकर भूरे से गहरे भूरे हो जाते हैं।"],
      ["Young fruit drops or becomes corky, cracked and misshapen; mature fruit looks rusty.", "छोटे फल गिर जाते हैं या कॉर्क जैसे, फटे और बेढंगे हो जाते हैं; पके फल जंग लगे से दिखते हैं।"],
    ],
    manage: {
      CULTURAL: [["Remove badly affected shoots and fallen leaves.", "अधिक प्रभावित टहनियाँ और गिरी पत्तियाँ हटाएँ।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Watch closely when fruits are pea sized; protection works best when started early.", "फल मटर के दाने जितने होने पर कड़ी नज़र रखें; बचाव जल्दी शुरू करने पर सबसे अच्छा काम करता है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauBer],
  },
  {
    id: "ber-fruit-fly",
    crop: "ber",
    name: "Ber fruit fly",
    hindiName: "बेर की फल मक्खी",
    scientificName: "Carpomya vesuviana",
    category: "PEST",
    parts: ["FRUIT"],
    description: [
      "A fruit fly whose maggots feed inside ber fruit, making it rot and drop. It is a major pest of jujube.",
      "फल मक्खी जिसकी सुंडियाँ (मैगट) बेर के फल के अंदर खाती हैं, जिससे फल सड़कर गिर जाता है। यह बेर का प्रमुख कीट है।",
    ],
    causes: [
      "Female flies lay eggs under the skin of developing fruit. The maggots feed on the pulp and then drop to the soil to pupate.",
      "मादा मक्खी बढ़ते फलों के छिलके के नीचे अंडे देती है। सुंडियाँ गूदा खाकर मिट्टी में गिरती हैं और वहाँ प्यूपा बनती हैं।",
    ],
    symptoms: [
      ["Small puncture marks on the fruit skin.", "फल के छिलके पर छोटे छेद के निशान।"],
      ["Soft, discoloured patches with maggots feeding inside.", "नरम, बदरंग धब्बे जिनके अंदर सुंडियाँ खाती मिलती हैं।"],
      ["Infested fruit rots and drops early.", "ग्रसित फल सड़कर जल्दी गिर जाते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Collect fallen and infested fruit regularly and destroy it, for example by burying it deep.", "गिरे और ग्रसित फल नियमित रूप से इकट्ठा करके नष्ट करें, जैसे गहरा गाड़कर।"],
        ["Dig or hoe the soil under the trees to expose pupae.", "प्यूपा को बाहर लाने के लिए पेड़ों के नीचे की मिट्टी की खुदाई या गुड़ाई करें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("CARYVE", "Carpomya vesuviana")],
  },

  // ───────────────────────────── FIG ──────────────────────────────
  {
    id: "fig-rust",
    crop: "fig",
    name: "Fig rust",
    hindiName: "अंजीर का रतुआ (रस्ट)",
    scientificName: "Physopella fici (syn. Cerotelium fici)",
    category: "FUNGAL",
    parts: ["LEAF"],
    description: [
      "A rust disease of fig leaves. Yellow brown spots spread until leaves die and fall, and a tree can lose its leaves within two or three weeks.",
      "अंजीर की पत्तियों का रतुआ रोग। पीले भूरे धब्बे बढ़ते जाते हैं जब तक पत्तियाँ सूखकर गिर न जाएँ; पेड़ दो तीन हफ़्तों में पत्ती रहित हो सकता है।",
    ],
    causes: [
      "A rust fungus spread by airborne spores. It usually becomes a problem as the fruit nears maturity.",
      "हवा से फैलने वाले बीजाणुओं वाली रतुआ फफूंद। यह आमतौर पर फल पकने के समय समस्या बनती है।",
    ],
    symptoms: [
      ["Small, angular, yellow green flecks on leaves that turn yellowish brown with a reddish margin.", "पत्तियों पर छोटे, कोणीय, पीले हरे धब्बे जो लाल किनारे के साथ पीले भूरे हो जाते हैं।"],
      ["Small blisters on the underside of the leaf that release brown spores.", "पत्ती की निचली सतह पर छोटे फफोले जिनसे भूरे बीजाणु निकलते हैं।"],
      ["Leaves yellow, die from the margins and drop.", "पत्तियाँ पीली होकर किनारों से सूखती हैं और गिर जाती हैं।"],
    ],
    manage: {
      CULTURAL: [["Rake up and destroy fallen leaves.", "गिरी पत्तियाँ इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Prune for an open canopy and avoid wetting leaves when irrigating.", "छत्र खुला रखने के लिए छँटाई करें और सिंचाई में पत्तियाँ गीली न करें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauFig],
  },

  // ───────────────────────────── SAPOTA ───────────────────────────
  {
    id: "sapota-leaf-spot",
    crop: "sapota",
    name: "Sapota leaf spot",
    hindiName: "चीकू का पत्ती धब्बा रोग",
    scientificName: "Phaeophleospora indica",
    category: "FUNGAL",
    parts: ["LEAF"],
    description: [
      "A fungal disease that causes many small reddish brown spots with whitish centres on sapota leaves.",
      "फफूंद रोग जिससे चीकू की पत्तियों पर सफ़ेद बीच वाले बहुत से छोटे लाल भूरे धब्बे बनते हैं।",
    ],
    causes: [
      "A leaf spotting fungus that spreads in humid weather.",
      "पत्तियों पर धब्बे बनाने वाली फफूंद जो नम मौसम में फैलती है।",
    ],
    symptoms: [
      ["Numerous small, pinkish to reddish brown spots on leaves.", "पत्तियों पर बहुत से छोटे, गुलाबी से लाल भूरे धब्बे।"],
      ["The spots have whitish centres.", "धब्बों का बीच का हिस्सा सफ़ेद सा होता है।"],
    ],
    manage: {
      CULTURAL: [["Collect and destroy fallen spotted leaves.", "धब्बेदार गिरी पत्तियाँ इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.tnauSapota],
  },

  // ───────────────────────────── BAEL ─────────────────────────────
  {
    id: "bael-alternaria-blight",
    crop: "bael",
    name: "Bael Alternaria leaf blight",
    hindiName: "बेल का आल्टरनेरिया पत्ती झुलसा",
    scientificName: "Alternaria alternata",
    category: "FUNGAL",
    parts: ["LEAF"],
    description: [
      "A fungal leaf blight of bael. Brown spots spread along the leaf margins and leaves dry and collapse. Varieties differ widely in how badly they are affected.",
      "बेल का फफूंद जनित पत्ती झुलसा। भूरे धब्बे पत्ती के किनारों पर फैलते हैं और पत्तियाँ सूखकर गिर जाती हैं। किस्मों में रोग की तीव्रता काफ़ी अलग अलग होती है।",
    ],
    causes: [
      "High humidity, above about 85 percent, with moderate to warm temperatures favour the fungus.",
      "लगभग 85 प्रतिशत से अधिक नमी और मध्यम से गर्म तापमान फफूंद के लिए अनुकूल हैं।",
    ],
    symptoms: [
      ["Light brown to dark brown spots of varying size on leaves, often starting at the margins.", "पत्तियों पर अलग अलग आकार के हल्के भूरे से गहरे भूरे धब्बे, अक्सर किनारों से शुरू होकर।"],
      ["Spots join into blighted patches with yellowing around them.", "धब्बे मिलकर झुलसे हुए हिस्से बनाते हैं, जिनके चारों ओर पीलापन होता है।"],
      ["Badly affected leaves dry and collapse.", "अधिक प्रभावित पत्तियाँ सूखकर गिर जाती हैं।"],
    ],
    manage: {
      CULTURAL: [["Collect and destroy blighted leaves.", "झुलसी पत्तियाँ इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["When planting, ask your horticulture office about bael varieties that show less blight.", "पौधे लगाते समय अपने उद्यान कार्यालय से कम झुलसा दिखाने वाली बेल की किस्मों के बारे में पूछें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.baelAlternariaBlight, SRC.eppo("ALTEAL", "Alternaria alternata")],
  },

  // ───────────────────────────── JAMUN ────────────────────────────
  {
    id: "jamun-leaf-blight",
    crop: "jamun",
    name: "Jamun leaf blight",
    hindiName: "जामुन का पत्ती झुलसा",
    scientificName: "Pestalotiopsis sp.",
    category: "FUNGAL",
    parts: ["LEAF"],
    description: [
      "A fungal leaf blight recorded on jamun seedlings in Indian nurseries. Leaves develop blighted, dried patches.",
      "भारतीय नर्सरियों में जामुन की पौध पर दर्ज फफूंद जनित पत्ती झुलसा। पत्तियों पर झुलसे, सूखे हिस्से बन जाते हैं।",
    ],
    causes: [
      "A Pestalotiopsis fungus, recorded as the main cause of the disease on naturally infected nursery seedlings.",
      "पेस्टालोटिओप्सिस फफूंद, जो प्राकृतिक रूप से संक्रमित नर्सरी पौध में रोग का मुख्य कारण पाई गई।",
    ],
    symptoms: [
      ["Brown, dried, blighted areas on leaves of seedlings and young plants.", "पौध और छोटे पौधों की पत्तियों पर भूरे, सूखे, झुलसे हिस्से।"],
      ["Blighting spreads over the leaf, and affected leaves dry up.", "झुलसा पत्ती पर फैलता है और प्रभावित पत्तियाँ सूख जाती हैं।"],
    ],
    manage: {
      CULTURAL: [["Remove and destroy blighted leaves and badly affected seedlings in the nursery.", "नर्सरी में झुलसी पत्तियाँ और अधिक प्रभावित पौध हटाकर नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Do not overcrowd nursery seedlings, so leaves dry quickly.", "नर्सरी में पौध बहुत घनी न रखें ताकि पत्तियाँ जल्दी सूखें।"]],
      EXPERT: [COMMON.expertConfirm],
    },
    sources: [SRC.jamunLeafBlight],
  },
];
