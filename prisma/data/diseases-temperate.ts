import { COMMON, type DiseaseSeed } from "./disease-types";
import { SRC } from "./sources";

export const temperateDiseases: DiseaseSeed[] = [
  // ───────────────────────────── APPLE ─────────────────────────────
  {
    id: "apple-scab",
    crop: "apple",
    name: "Apple scab",
    hindiName: "सेब का स्कैब (पपड़ी रोग)",
    scientificName: "Venturia inaequalis",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT"],
    description: [
      "One of the most damaging fungal diseases of apple worldwide. It spots leaves and fruit, lowers fruit quality and can cause early leaf fall in wet seasons.",
      "दुनिया भर में सेब के सबसे नुकसानदायक फफूंद रोगों में से एक। यह पत्तियों और फलों पर धब्बे बनाता है, फल की गुणवत्ता घटाता है और बरसाती मौसम में पत्तियाँ समय से पहले गिरा सकता है।",
    ],
    causes: [
      "The fungus survives winter in fallen infected leaves. In spring, rain releases its spores, which infect young leaves and fruit when they stay wet for several hours in mild weather.",
      "यह फफूंद सर्दियों में गिरी हुई रोगग्रस्त पत्तियों में जीवित रहती है। बसंत में बारिश से इसके बीजाणु निकलते हैं, जो हल्के मौसम में कई घंटे गीली रहने वाली नई पत्तियों और फलों को संक्रमित करते हैं।",
    ],
    symptoms: [
      ["Olive green, velvety spots on the leaves that later turn dark brown or black.", "पत्तियों पर जैतूनी हरे, मखमली धब्बे, जो बाद में गहरे भूरे या काले हो जाते हैं।"],
      ["Dark, scabby, corky spots on the fruit skin.", "फल के छिलके पर गहरे, पपड़ीदार और खुरदुरे धब्बे।"],
      ["Badly affected fruit becomes misshapen and may crack.", "अधिक प्रभावित फल टेढ़े-मेढ़े हो जाते हैं और फट सकते हैं।"],
      ["Heavy infection leads to yellowing and early leaf fall.", "भारी संक्रमण में पत्तियाँ पीली होकर जल्दी गिर जाती हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Collect fallen leaves in autumn and winter and destroy or deeply bury them to cut down next season's spores.", "शरद और सर्दियों में गिरी हुई पत्तियाँ इकट्ठा करके नष्ट करें या गहरा दबा दें, ताकि अगले मौसम के बीजाणु कम हों।"],
        ["Prune to keep the canopy open so leaves and fruit dry quickly after rain.", "छँटाई करके पेड़ का छत्र खुला रखें, ताकि बारिश के बाद पत्तियाँ और फल जल्दी सूखें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Begin protection from the green tip stage, before infection starts, as the official schedule advises.", "आधिकारिक शेड्यूल के अनुसार, संक्रमण शुरू होने से पहले ग्रीन टिप अवस्था से ही बचाव शुरू करें।"],
        ["Where suitable for your area, consider scab resistant varieties when planting new orchards.", "नया बगीचा लगाते समय, यदि आपके क्षेत्र के लिए उपयुक्त हो, तो स्कैब प्रतिरोधी किस्मों पर विचार करें।"],
      ],
      EXPERT: [COMMON.expertSpread, COMMON.expertConfirm],
    },
    sources: [SRC.rhsScab, SRC.umnAppleScab, SRC.eppo("VENTIN", "Venturia inaequalis"), SRC.hpSpraySchedule],
  },
  {
    id: "apple-marssonina-blotch",
    crop: "apple",
    name: "Marssonina blotch (premature leaf fall)",
    hindiName: "मार्सोनिना धब्बा (समय पूर्व पतझड़)",
    scientificName: "Diplocarpon coronariae (syn. Marssonina coronaria)",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT"],
    description: [
      "A major foliage disease of apple in Himachal Pradesh that causes leaves to drop well before autumn, weakening trees and reducing fruit size and quality.",
      "हिमाचल प्रदेश में सेब का प्रमुख पत्ती रोग, जिसमें पत्तियाँ शरद ऋतु से काफ़ी पहले गिर जाती हैं। इससे पेड़ कमज़ोर होते हैं और फल का आकार व गुणवत्ता घटती है।",
    ],
    causes: [
      "The fungus overwinters in fallen leaves. Frequent rain and humid, moderately warm weather during the monsoon favour rapid spread.",
      "यह फफूंद गिरी हुई पत्तियों में सर्दियाँ बिताती है। मानसून के दौरान बार-बार बारिश और नम, हल्की गर्म हवा इसके तेज़ फैलाव में मदद करती है।",
    ],
    symptoms: [
      ["Dark green to brown circular patches on the upper side of mature leaves, usually from midsummer.", "आमतौर पर गर्मियों के बीच से, परिपक्व पत्तियों की ऊपरी सतह पर गहरे हरे से भूरे गोल धब्बे।"],
      ["Tiny black dots (fungal fruiting bodies) appear on the patches.", "धब्बों पर छोटे काले बिंदु (फफूंद की फलन संरचनाएँ) दिखते हैं।"],
      ["Leaf tissue around the patches turns yellow while patches stay green or brown.", "धब्बों के आसपास पत्ती पीली पड़ जाती है जबकि धब्बे हरे या भूरे रहते हैं।"],
      ["Heavy, early leaf fall, often by August, leaving fruit exposed on bare branches.", "भारी और जल्दी पतझड़, अक्सर अगस्त तक, जिससे फल नंगी टहनियों पर लटके रह जाते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Rake up and destroy fallen leaves after leaf fall and during winter.", "पतझड़ के बाद और सर्दियों में गिरी पत्तियाँ इकट्ठा करके नष्ट करें।"],
        ["Prune for good air movement and keep the orchard floor free of weeds.", "हवा के अच्छे आवागमन के लिए छँटाई करें और बगीचे की ज़मीन को खरपतवार मुक्त रखें।"],
        ["Maintain balanced nutrition so trees hold their leaves longer.", "संतुलित पोषण दें ताकि पेड़ अपनी पत्तियाँ लंबे समय तक बनाए रखें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Protective sprays work best before symptoms appear. Follow the timing given in the state schedule for the rainy season.", "बचाव वाले छिड़काव लक्षण आने से पहले सबसे अच्छा काम करते हैं। बरसात के मौसम के लिए राज्य शेड्यूल में दिए समय का पालन करें।"],
        ["Repeat protection if heavy rain washes off a spray soon after application, as the schedule advises.", "शेड्यूल के अनुसार, यदि छिड़काव के तुरंत बाद भारी बारिश हो जाए तो बचाव दोबारा करें।"],
      ],
      EXPERT: [
        ["Contact your horticulture officer or KVK as soon as early leaf fall starts in your area. Local advisories are issued during outbreaks.", "अपने क्षेत्र में जल्दी पतझड़ शुरू होते ही उद्यान अधिकारी या KVK से संपर्क करें। प्रकोप के समय स्थानीय सलाह जारी की जाती है।"],
        COMMON.expertConfirm,
      ],
    },
    sources: [
      SRC.nauniFoliarDrive,
      SRC.eppo("DIPCML", "Diplocarpon coronariae"),
      SRC.wiki("Diplocarpon_coronariae", "Diplocarpon coronariae"),
      SRC.hpSpraySchedule,
    ],
  },
  {
    id: "apple-alternaria-leaf-blotch",
    crop: "apple",
    name: "Alternaria leaf blotch",
    hindiName: "अल्टरनेरिया पत्ती धब्बा",
    scientificName: "Alternaria mali",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT"],
    description: [
      "A leaf spot disease that, together with Marssonina blotch, contributes to premature leaf fall in Himachal apple orchards.",
      "पत्ती धब्बा रोग जो मार्सोनिना धब्बे के साथ मिलकर हिमाचल के सेब बगीचों में समय से पहले पतझड़ का कारण बनता है।",
    ],
    causes: [
      "Warm, humid summer weather with frequent rain favours infection. Trees stressed by mites or poor nutrition are more affected.",
      "गर्म, नम गर्मियों का मौसम और बार-बार बारिश संक्रमण बढ़ाते हैं। माइट या कमज़ोर पोषण से तनावग्रस्त पेड़ अधिक प्रभावित होते हैं।",
    ],
    symptoms: [
      ["Small, round, brown spots on leaves, often with a darker purple border.", "पत्तियों पर छोटे, गोल, भूरे धब्बे, अक्सर गहरे बैंगनी किनारे के साथ।"],
      ["Spots enlarge and merge into irregular blotches.", "धब्बे बढ़कर आपस में मिल जाते हैं और अनियमित आकार ले लेते हैं।"],
      ["Affected leaves yellow and fall early.", "प्रभावित पत्तियाँ पीली होकर जल्दी गिर जाती हैं।"],
      ["Small dark spots may form on fruit.", "फलों पर छोटे काले धब्बे बन सकते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Collect and destroy fallen leaves.", "गिरी हुई पत्तियाँ इकट्ठा करके नष्ट करें।"],
        ["Keep mites under check and avoid stressing trees through poor nutrition or water shortage.", "माइट को नियंत्रण में रखें और कमज़ोर पोषण या पानी की कमी से पेड़ों पर तनाव न आने दें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Follow the state schedule's protective timings during the rainy months.", "बरसात के महीनों में राज्य शेड्यूल के बचाव वाले समय का पालन करें।"],
        ["Prune for an open canopy that dries quickly.", "छत्र को खुला रखने के लिए छँटाई करें ताकि वह जल्दी सूखे।"],
      ],
      EXPERT: [COMMON.expertSpread, COMMON.expertConfirm],
    },
    sources: [SRC.nauniFoliarDrive, SRC.eppo("ALTEMA", "Alternaria mali"), SRC.wiki("Alternaria_mali", "Alternaria mali"), SRC.hpSpraySchedule],
  },
  {
    id: "apple-powdery-mildew",
    crop: "apple",
    name: "Apple powdery mildew",
    hindiName: "सेब की चूर्णिल आसिता (पाउडरी मिल्ड्यू)",
    scientificName: "Podosphaera leucotricha",
    category: "FUNGAL",
    parts: ["LEAF", "STEM", "FRUIT"],
    description: [
      "A fungal disease that covers young leaves, shoots and blossoms with white powder, stunting growth. It is common in nurseries and young orchards.",
      "फफूंद रोग जो नई पत्तियों, टहनियों और फूलों को सफ़ेद चूर्ण से ढक देता है और बढ़वार रोकता है। यह नर्सरी और नए बगीचों में आम है।",
    ],
    causes: [
      "The fungus survives winter inside infected buds. Warm days with humid nights favour it, and unlike most fungi it does not need rain.",
      "यह फफूंद संक्रमित कलियों के अंदर सर्दी बिताती है। गर्म दिन और नम रातें इसके लिए अनुकूल हैं, और अधिकांश फफूंदों के विपरीत इसे बारिश की ज़रूरत नहीं होती।",
    ],
    symptoms: [
      ["White to grey powdery patches on young leaves and shoot tips.", "नई पत्तियों और टहनियों के सिरों पर सफ़ेद से धूसर चूर्ण जैसे धब्बे।"],
      ["Leaves become narrow, folded, brittle and may fall.", "पत्तियाँ पतली, मुड़ी हुई और भुरभुरी हो जाती हैं और गिर सकती हैं।"],
      ["Infected shoots are stunted and look silvery grey.", "संक्रमित टहनियाँ बौनी और चाँदी जैसी धूसर दिखती हैं।"],
      ["A fine net-like russet on fruit skin.", "फल के छिलके पर बारीक जाली जैसा खुरदुरापन।"],
    ],
    manage: {
      CULTURAL: [
        ["Cut out and destroy white, infected shoots during winter pruning and again in spring as soon as they appear.", "सर्दियों की छँटाई में और बसंत में दिखते ही सफ़ेद, संक्रमित टहनियाँ काटकर नष्ट करें।"],
        ["Avoid excess nitrogen, which produces soft growth that is easily infected.", "अधिक नाइट्रोजन से बचें, क्योंकि इससे नरम बढ़वार होती है जो जल्दी संक्रमित होती है।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Use healthy, mildew free nursery plants.", "स्वस्थ, रोग मुक्त नर्सरी पौधे ही लगाएँ।"],
        ["Water young trees well in dry spells; stressed trees suffer more.", "सूखे समय में नए पेड़ों को अच्छी तरह पानी दें; तनावग्रस्त पेड़ ज़्यादा प्रभावित होते हैं।"],
      ],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.rhsApplePowderyMildew, SRC.eppo("PODOLE", "Podosphaera leucotricha"), SRC.tnauApple],
  },
  {
    id: "apple-collar-rot",
    crop: "apple",
    name: "Collar rot",
    hindiName: "कॉलर रॉट (तना आधार सड़न)",
    scientificName: "Phytophthora cactorum",
    category: "FUNGAL",
    parts: ["STEM", "ROOT"],
    description: [
      "A soil borne disease that rots the bark at the base of the trunk. If the rot circles the trunk, the tree slowly declines and dies.",
      "मिट्टी से फैलने वाला रोग जो तने के आधार की छाल को सड़ा देता है। यदि सड़न तने को चारों ओर से घेर ले तो पेड़ धीरे-धीरे सूखकर मर जाता है।",
    ],
    causes: [
      "A water mould (Phytophthora) that lives in soil and attacks the collar region when soil stays waterlogged. Wounds near the base and soil heaped against the trunk increase the risk.",
      "मिट्टी में रहने वाला जल फफूंद (फाइटोफ्थोरा), जो मिट्टी में लगातार पानी भरा रहने पर तने के आधार पर हमला करता है। आधार के पास घाव और तने से सटी मिट्टी का ढेर जोखिम बढ़ाते हैं।",
    ],
    symptoms: [
      ["Bark at the trunk base becomes dark, soft and wet; the wood below shows reddish brown discolouration.", "तने के आधार की छाल गहरी, नरम और गीली हो जाती है; नीचे की लकड़ी लाल-भूरी दिखती है।"],
      ["Leaves turn yellow or reddish purple early in autumn.", "शरद ऋतु में पत्तियाँ जल्दी पीली या लाल-बैंगनी हो जाती हैं।"],
      ["Poor shoot growth, small fruit and gradual decline of the tree.", "टहनियों की कम बढ़वार, छोटे फल और पेड़ का धीरे-धीरे कमज़ोर होना।"],
    ],
    manage: {
      CULTURAL: [
        ["Improve drainage so water never stands around the trunk.", "जल निकासी सुधारें ताकि तने के आसपास पानी कभी न रुके।"],
        ["Remove soil heaped against the trunk and avoid injuring the base with tools.", "तने से सटी मिट्टी हटाएँ और औज़ारों से आधार को चोट न पहुँचाएँ।"],
        ["Affected bark may need to be scraped and treated. Have an expert confirm the problem and guide the treatment.", "प्रभावित छाल को खुरचकर उपचार की ज़रूरत हो सकती है। विशेषज्ञ से पुष्टि करवाकर उनके मार्गदर्शन में उपचार करें।"],
      ],
      BIOLOGICAL: [
        ["Bio-agents such as Trichoderma based formulations are promoted by Indian horticulture institutes for soil borne diseases. Ask your local horticulture officer whether they suit your orchard.", "मिट्टी जनित रोगों के लिए भारतीय उद्यान संस्थान ट्राइकोडर्मा आधारित जैव उत्पादों को बढ़ावा देते हैं। अपने बगीचे के लिए इनकी उपयुक्तता के बारे में स्थानीय उद्यान अधिकारी से पूछें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Plant on well drained sites and keep the graft union well above soil level.", "अच्छी जल निकासी वाली जगह पर पौधे लगाएँ और कलम का जोड़ मिट्टी से ऊपर रखें।"],
        ["Avoid flood irrigation directly around the trunk.", "तने के ठीक आसपास बाढ़ सिंचाई से बचें।"],
      ],
      EXPERT: [
        ["Consult an expert early. A tree girdled by collar rot usually cannot be saved, so early action matters.", "जल्दी विशेषज्ञ से सलाह लें। कॉलर रॉट से चारों ओर घिरा पेड़ आमतौर पर बचाया नहीं जा सकता, इसलिए समय पर कदम ज़रूरी है।"],
      ],
    },
    sources: [SRC.eppo("PHYTCC", "Phytophthora cactorum"), SRC.wiki("Phytophthora_cactorum", "Phytophthora cactorum"), SRC.hpSpraySchedule],
  },
  {
    id: "apple-woolly-aphid",
    crop: "apple",
    name: "Woolly apple aphid",
    hindiName: "सेब का ऊनी माहू (वूली एफिड)",
    scientificName: "Eriosoma lanigerum",
    category: "PEST",
    parts: ["STEM", "BRANCH", "ROOT"],
    description: [
      "A sap sucking insect that lives in colonies covered with white, cotton like wax on branches and roots, forming galls and weakening trees.",
      "रस चूसने वाला कीट जो टहनियों और जड़ों पर सफ़ेद, रुई जैसे मोम से ढकी बस्तियों में रहता है, गाँठें बनाता है और पेड़ों को कमज़ोर करता है।",
    ],
    causes: [
      "Colonies settle on pruning cuts, wounds, cracks and water shoots, and also on roots below ground. Infested nursery plants spread the pest to new orchards.",
      "इसकी बस्तियाँ छँटाई के कटे भाग, घाव, दरारों और पानी वाली टहनियों पर, तथा ज़मीन के नीचे जड़ों पर भी बसती हैं। संक्रमित नर्सरी पौधे इसे नए बगीचों तक पहुँचाते हैं।",
    ],
    symptoms: [
      ["White cottony masses on twigs, branches and pruning wounds.", "टहनियों, शाखाओं और छँटाई के घावों पर सफ़ेद रुई जैसे गुच्छे।"],
      ["Knotty swellings (galls) on branches and roots.", "शाखाओं और जड़ों पर गाँठदार सूजन।"],
      ["Sticky honeydew and black sooty mould on leaves and fruit.", "पत्तियों और फलों पर चिपचिपा मधुरस और काली कज्जली फफूंद।"],
      ["Weak growth, especially in young and nursery plants.", "विशेषकर नए और नर्सरी पौधों में कमज़ोर बढ़वार।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune out heavily infested water shoots and suckers.", "अधिक प्रभावित पानी वाली टहनियाँ और जड़ से निकले फुटाव काट दें।"],
        ["Inspect roots of nursery plants before planting and reject infested ones.", "रोपाई से पहले नर्सरी पौधों की जड़ें जाँचें और संक्रमित पौधे न लगाएँ।"],
      ],
      BIOLOGICAL: [
        ["The tiny parasitic wasp Aphelinus mali is a well known natural enemy. Conserve it by avoiding unnecessary broad spectrum insecticide sprays.", "छोटा परजीवी ततैया एफेलिनस माली इसका जाना-माना प्राकृतिक शत्रु है। बेवजह व्यापक असर वाले कीटनाशकों के छिड़काव से बचकर इसे बचाएँ।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Use rootstocks with known woolly aphid resistance, such as the MM (Malling Merton) series, where suitable.", "जहाँ उपयुक्त हो, ऊनी माहू के प्रति प्रतिरोधी मूलवृंत, जैसे MM (मॉलिंग मर्टन) श्रृंखला, का उपयोग करें।"],
      ],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("ERISLA", "Eriosoma lanigerum"), SRC.wiki("Eriosoma_lanigerum", "Eriosoma lanigerum (woolly apple aphid)")],
  },
  {
    id: "apple-san-jose-scale",
    crop: "apple",
    name: "San Jose scale",
    hindiName: "सैन जोस स्केल (शल्क कीट)",
    scientificName: "Comstockaspis perniciosa (syn. Quadraspidiotus perniciosus)",
    category: "PEST",
    parts: ["BRANCH", "STEM", "FRUIT"],
    description: [
      "A tiny armoured scale insect that sucks sap from bark, twigs and fruit. Large populations weaken branches and can kill them.",
      "छोटा कवचधारी शल्क कीट जो छाल, टहनियों और फलों से रस चूसता है। अधिक संख्या में यह शाखाओं को कमज़ोर करके सुखा सकता है।",
    ],
    causes: [
      "The pest spreads mainly on infested planting material and by crawlers carried by wind, birds and workers. Several generations develop each year.",
      "यह कीट मुख्य रूप से संक्रमित पौध सामग्री से और हवा, पक्षियों व मज़दूरों द्वारा ले जाए गए शिशु कीटों से फैलता है। हर वर्ष इसकी कई पीढ़ियाँ बनती हैं।",
    ],
    symptoms: [
      ["Tiny, round, grey scales crowded on bark, giving it a rough, ashy look.", "छाल पर भीड़ में चिपके छोटे, गोल, धूसर शल्क, जिससे छाल खुरदुरी और राख जैसी दिखती है।"],
      ["Small red or purple spots with a light centre on fruit and young twigs.", "फलों और नई टहनियों पर हल्के केंद्र वाले छोटे लाल या बैंगनी धब्बे।"],
      ["Weak growth and dieback of twigs and branches.", "टहनियों और शाखाओं की कमज़ोर बढ़वार और ऊपर से सूखना।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune and burn heavily infested twigs and branches.", "अधिक प्रभावित टहनियाँ और शाखाएँ काटकर जला दें।"],
        ["Keep trees vigorous with balanced nutrition and irrigation.", "संतुलित पोषण और सिंचाई से पेड़ों को स्वस्थ रखें।"],
      ],
      BIOLOGICAL: [
        ["Lady beetles and parasitic wasps attack scales. Avoid needless sprays that kill them.", "लेडी बीटल और परजीवी ततैये शल्क कीटों पर हमला करते हैं। अनावश्यक छिड़काव से बचें जो इन्हें मारते हैं।"],
      ],
      CHEMICAL: [
        ["Dormant season treatment is part of the official apple schedule. Use only what it lists for your area and stage.", "सुप्त अवस्था का उपचार सेब के आधिकारिक शेड्यूल का हिस्सा है। अपने क्षेत्र और अवस्था के लिए उसमें सूचीबद्ध उपचार ही अपनाएँ।"],
      ],
      PREVENTION: [
        ["Buy planting material only from certified nurseries and inspect bark before planting.", "पौध सामग्री केवल प्रमाणित नर्सरी से खरीदें और रोपाई से पहले छाल की जाँच करें।"],
      ],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("QUADPE", "Comstockaspis perniciosa"), SRC.wiki("San_Jose_scale", "San Jose scale"), SRC.hpSpraySchedule],
  },

  // ───────────────────────────── PEAR ─────────────────────────────
  {
    id: "pear-scab",
    crop: "pear",
    name: "Pear scab",
    hindiName: "नाशपाती का स्कैब",
    scientificName: "Venturia pyrina",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "STEM"],
    description: [
      "A fungal disease closely related to apple scab that spots leaves, fruit and young shoots of pear.",
      "सेब के स्कैब से मिलता-जुलता फफूंद रोग, जो नाशपाती की पत्तियों, फलों और नई टहनियों पर धब्बे बनाता है।",
    ],
    causes: [
      "The fungus overwinters on fallen leaves and in small lesions on twigs. Wet spring weather spreads the spores.",
      "यह फफूंद गिरी पत्तियों पर और टहनियों के छोटे घावों में सर्दी बिताती है। बसंत का गीला मौसम बीजाणुओं को फैलाता है।",
    ],
    symptoms: [
      ["Olive black, velvety spots on leaves.", "पत्तियों पर जैतूनी काले, मखमली धब्बे।"],
      ["Dark, corky spots on fruit; fruit may crack and become misshapen.", "फलों पर गहरे, खुरदुरे धब्बे; फल फट और टेढ़े हो सकते हैं।"],
      ["Blister like scabby lesions on young twigs.", "नई टहनियों पर फफोले जैसे पपड़ीदार घाव।"],
    ],
    manage: {
      CULTURAL: [
        ["Collect and destroy fallen leaves.", "गिरी पत्तियाँ इकट्ठा करके नष्ट करें।"],
        ["Prune out scabby twigs during winter pruning.", "सर्दियों की छँटाई में पपड़ीदार टहनियाँ काट दें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Prune for an open canopy that dries quickly after rain.", "खुला छत्र रखने के लिए छँटाई करें ताकि बारिश के बाद जल्दी सूखे।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.rhsScab, SRC.eppo("VENTPI", "Venturia pyrina"), SRC.wiki("Venturia_pyrina", "Venturia pyrina")],
  },

  // ───────────────────────────── PEACH ────────────────────────────
  {
    id: "peach-leaf-curl",
    crop: "peach",
    name: "Peach leaf curl",
    hindiName: "आड़ू का पत्ती मरोड़ रोग",
    scientificName: "Taphrina deformans",
    category: "FUNGAL",
    parts: ["LEAF", "STEM", "FRUIT"],
    description: [
      "A spring disease that makes new peach leaves thick, puckered and reddish. Repeated attacks weaken trees and lower yield.",
      "बसंत का रोग जिसमें आड़ू की नई पत्तियाँ मोटी, सिकुड़ी और लाल हो जाती हैं। बार-बार हमले से पेड़ कमज़ोर होते हैं और उपज घटती है।",
    ],
    causes: [
      "Spores on the bark and buds infect leaves as buds swell and open in cool, wet weather in late winter and early spring. Once symptoms show, it is too late to control that season's infection.",
      "छाल और कलियों पर मौजूद बीजाणु देर सर्दी और बसंत की शुरुआत में ठंडे, गीले मौसम में कलियों के फूलने और खुलने के समय पत्तियों को संक्रमित करते हैं। लक्षण दिखने पर उस मौसम का संक्रमण रोकना संभव नहीं रहता।",
    ],
    symptoms: [
      ["New leaves become thick, curled and puckered, with red or purple colour.", "नई पत्तियाँ मोटी, मुड़ी और सिकुड़ी हो जाती हैं और उनका रंग लाल या बैंगनी हो जाता है।"],
      ["Later a whitish powdery layer forms on the curled leaves before they fall.", "बाद में मुड़ी पत्तियों पर सफ़ेद चूर्ण जैसी परत बनती है, फिर वे गिर जाती हैं।"],
      ["Affected shoots may be swollen and stunted; a few fruits may show raised, reddish areas.", "प्रभावित टहनियाँ फूली और बौनी हो सकती हैं; कुछ फलों पर उभरे लाल भाग दिख सकते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Pick off and destroy curled leaves early, before the white spore layer forms.", "सफ़ेद बीजाणु परत बनने से पहले ही मुड़ी पत्तियाँ तोड़कर नष्ट करें।"],
        ["Support badly affected trees with irrigation and balanced feeding so they produce healthy new leaves.", "अधिक प्रभावित पेड़ों को सिंचाई और संतुलित खाद देकर सहारा दें ताकि वे नई स्वस्थ पत्तियाँ निकालें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [
        ["Timing is everything: protection must be in place at leaf fall or before buds swell in late winter, as per the official schedule.", "समय सबसे महत्वपूर्ण है: आधिकारिक शेड्यूल के अनुसार बचाव पतझड़ के समय या देर सर्दी में कलियाँ फूलने से पहले होना चाहिए।"],
      ],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.rhsPeachLeafCurl, SRC.ucipmPeachLeafCurl, SRC.eppo("TAPHDE", "Taphrina deformans")],
  },
  {
    id: "peach-brown-rot",
    crop: "peach",
    name: "Brown rot of peach",
    hindiName: "आड़ू का भूरा सड़न रोग",
    scientificName: "Monilinia fructicola and M. laxa",
    category: "FUNGAL",
    parts: ["FRUIT", "BRANCH", "OTHER"],
    description: [
      "A fungal rot of blossoms and fruit in stone fruits. It can destroy ripening fruit on the tree and after harvest.",
      "गुठलीदार फलों के फूलों और फलों का फफूंद जनित सड़न रोग। यह पेड़ पर पकते फलों और तुड़ाई के बाद भी फलों को नष्ट कर सकता है।",
    ],
    causes: [
      "The fungus survives in shrivelled 'mummy' fruits and twig cankers. Spores spread by wind, rain and insects and enter mainly through injuries on fruit.",
      "यह फफूंद सूखे सिकुड़े 'ममी' फलों और टहनियों के घावों में जीवित रहती है। बीजाणु हवा, बारिश और कीटों से फैलते हैं और मुख्य रूप से फलों की चोटों से अंदर जाते हैं।",
    ],
    symptoms: [
      ["Blossoms turn brown, wilt and may stick to the twig.", "फूल भूरे होकर मुरझा जाते हैं और टहनी से चिपके रह सकते हैं।"],
      ["A soft brown rot spreads fast across the fruit, with buff or grey tufts of spores, often in rings.", "फल पर तेज़ी से फैलने वाली नरम भूरी सड़न, जिस पर अक्सर छल्लों में हल्के भूरे या धूसर बीजाणु गुच्छे होते हैं।"],
      ["Rotted fruit dries into hard 'mummies' that may stay on the tree.", "सड़े फल सूखकर सख़्त 'ममी' बन जाते हैं जो पेड़ पर लटके रह सकते हैं।"],
      ["Sunken cankers, sometimes with gum, on twigs.", "टहनियों पर धँसे हुए घाव, कभी-कभी गोंद के साथ।"],
    ],
    manage: {
      CULTURAL: [
        ["Remove and destroy mummified fruit and cankered twigs from the tree and ground.", "पेड़ और ज़मीन से ममी बने फल और घाव वाली टहनियाँ हटाकर नष्ट करें।"],
        ["Thin fruit so that fruits do not touch each other.", "फलों का विरलन करें ताकि फल एक-दूसरे को न छुएँ।"],
        ["Handle fruit gently at harvest and cool it quickly.", "तुड़ाई में फलों को सावधानी से संभालें और जल्दी ठंडा करें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Control insects and birds that wound fruit, since wounds let the fungus in.", "फलों को घायल करने वाले कीटों और पक्षियों पर नियंत्रण रखें, क्योंकि घावों से फफूंद अंदर जाती है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.rhsBrownRot, SRC.eppo("MONIFC", "Monilinia fructicola"), SRC.wiki("Monilinia_fructicola", "Monilinia fructicola")],
  },

  // ───────────────────────────── PLUM ─────────────────────────────
  {
    id: "plum-brown-rot",
    crop: "plum",
    name: "Brown rot and blossom wilt of plum",
    hindiName: "आलूबुखारे का भूरा सड़न और फूल झुलसा",
    scientificName: "Monilinia laxa",
    category: "FUNGAL",
    parts: ["FRUIT", "BRANCH", "OTHER"],
    description: [
      "A fungal disease that wilts blossoms and spur leaves in spring and rots fruit as it ripens.",
      "फफूंद रोग जो बसंत में फूलों और छोटी टहनियों की पत्तियों को मुरझा देता है और पकते समय फलों को सड़ा देता है।",
    ],
    causes: [
      "Spores from mummified fruit and twig cankers spread in wet weather during flowering. Fruit is infected mainly through wounds.",
      "ममी फलों और टहनी के घावों से बीजाणु फूल आने के समय गीले मौसम में फैलते हैं। फल मुख्य रूप से घावों से संक्रमित होते हैं।",
    ],
    symptoms: [
      ["Flowers and nearby leaves wilt and turn brown but stay attached.", "फूल और पास की पत्तियाँ मुरझाकर भूरी हो जाती हैं लेकिन टहनी से जुड़ी रहती हैं।"],
      ["Soft brown rot on fruit with grey spore cushions.", "फल पर धूसर बीजाणु गद्दियों के साथ नरम भूरी सड़न।"],
      ["Shrivelled mummies hanging on the tree through winter.", "सर्दियों भर पेड़ पर लटके सिकुड़े ममी फल।"],
    ],
    manage: {
      CULTURAL: [
        ["Cut out wilted spurs and blossoms with some healthy wood and destroy them.", "मुरझाई छोटी टहनियाँ और फूल थोड़ी स्वस्थ लकड़ी सहित काटकर नष्ट करें।"],
        ["Remove all mummified fruit during winter.", "सर्दियों में सारे ममी फल हटा दें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Avoid wounding fruit and keep the canopy open.", "फलों को चोट से बचाएँ और छत्र खुला रखें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.rhsBrownRot, SRC.eppo("MONILA", "Monilinia laxa"), SRC.wiki("Monilinia_laxa", "Monilinia laxa")],
  },

  // ───────────────────────────── APRICOT ──────────────────────────
  {
    id: "apricot-shot-hole",
    crop: "apricot",
    name: "Shot hole",
    hindiName: "खुबानी का छर्रा छेद रोग (शॉट होल)",
    scientificName: "Wilsonomyces carpophilus (syn. Stigmina carpophila)",
    category: "FUNGAL",
    parts: ["LEAF", "FRUIT", "BRANCH"],
    description: [
      "A fungal disease of stone fruits in which leaf spots drop out, leaving small round holes as if hit by shotgun pellets.",
      "गुठलीदार फलों का फफूंद रोग जिसमें पत्तियों के धब्बे झड़कर छोटे गोल छेद छोड़ देते हैं, मानो छर्रे लगे हों।",
    ],
    causes: [
      "The fungus survives in infected buds and twig lesions. Rain and long periods of wet leaves spread it, especially in spring and autumn.",
      "यह फफूंद संक्रमित कलियों और टहनी के घावों में जीवित रहती है। बारिश और लंबे समय तक गीली पत्तियाँ, विशेषकर बसंत और शरद में, इसे फैलाती हैं।",
    ],
    symptoms: [
      ["Small purple to reddish spots on leaves that turn brown in the centre.", "पत्तियों पर छोटे बैंगनी से लाल धब्बे, जिनका केंद्र भूरा हो जाता है।"],
      ["The dead centres fall out, leaving round holes.", "मृत केंद्र झड़ जाते हैं और गोल छेद रह जाते हैं।"],
      ["Rough, scabby spots on fruit.", "फलों पर खुरदुरे, पपड़ीदार धब्बे।"],
      ["Dead buds and small cankers on twigs, sometimes with gum.", "मृत कलियाँ और टहनियों पर छोटे घाव, कभी-कभी गोंद के साथ।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune out and destroy infected twigs and dead buds.", "संक्रमित टहनियाँ और मृत कलियाँ काटकर नष्ट करें।"],
        ["Avoid sprinkler irrigation that wets the leaves.", "पत्तियों को गीला करने वाली फव्वारा सिंचाई से बचें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Protection is usually most useful around leaf fall and before spring rains, as per the local schedule.", "स्थानीय शेड्यूल के अनुसार बचाव आमतौर पर पतझड़ के समय और बसंत की बारिश से पहले सबसे उपयोगी होता है।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("STIGCA", "Wilsonomyces carpophilus"), SRC.wiki("Stigmina_carpophila", "Stigmina carpophila (shot hole disease)")],
  },

  // ───────────────────────────── CHERRY ───────────────────────────
  {
    id: "cherry-leaf-spot",
    crop: "cherry",
    name: "Cherry leaf spot",
    hindiName: "चेरी का पत्ती धब्बा रोग",
    scientificName: "Blumeriella jaapii",
    category: "FUNGAL",
    parts: ["LEAF"],
    description: [
      "A fungal disease that causes leaves to yellow and drop in summer. Repeated early leaf loss weakens buds and reduces winter hardiness.",
      "फफूंद रोग जिसमें गर्मियों में पत्तियाँ पीली होकर गिर जाती हैं। बार-बार जल्दी पत्ती झड़ने से कलियाँ कमज़ोर होती हैं और सर्दी सहने की क्षमता घटती है।",
    ],
    causes: [
      "The fungus overwinters in fallen leaves. Spring and summer rains spread spores to new leaves.",
      "यह फफूंद गिरी पत्तियों में सर्दी बिताती है। बसंत और गर्मी की बारिश बीजाणुओं को नई पत्तियों तक पहुँचाती है।",
    ],
    symptoms: [
      ["Small purple spots on the upper leaf surface.", "पत्ती की ऊपरी सतह पर छोटे बैंगनी धब्बे।"],
      ["White to pink spore masses under the spots in wet weather.", "गीले मौसम में धब्बों के नीचे सफ़ेद से गुलाबी बीजाणु गुच्छे।"],
      ["Leaves turn yellow and drop early in summer.", "गर्मियों में पत्तियाँ पीली होकर जल्दी गिर जाती हैं।"],
    ],
    manage: {
      CULTURAL: [["Rake up and destroy fallen leaves before spring.", "बसंत से पहले गिरी पत्तियाँ इकट्ठा करके नष्ट करें।"]],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Prune to improve air movement through the tree.", "पेड़ में हवा का आवागमन बढ़ाने के लिए छँटाई करें।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.eppo("BLUMJA", "Blumeriella jaapii"), SRC.wiki("Cherry_leaf_spot", "Cherry leaf spot")],
  },
  {
    id: "cherry-bacterial-canker",
    crop: "cherry",
    name: "Bacterial canker",
    hindiName: "चेरी का जीवाणु कैंकर",
    scientificName: "Pseudomonas syringae",
    category: "BACTERIAL",
    parts: ["BRANCH", "STEM", "LEAF"],
    description: [
      "A bacterial disease of cherry and other stone fruits that causes gummy cankers on branches, dieback and leaf holes.",
      "चेरी और अन्य गुठलीदार फलों का जीवाणु रोग, जिसमें शाखाओं पर गोंद वाले घाव, शाखाओं का सूखना और पत्तियों में छेद होते हैं।",
    ],
    causes: [
      "Bacteria enter through pruning cuts, wounds and leaf scars, mostly in cool, wet weather in autumn and winter.",
      "जीवाणु छँटाई के कटे भाग, घावों और पत्ती के निशानों से, अधिकतर शरद और सर्दियों के ठंडे, गीले मौसम में अंदर जाते हैं।",
    ],
    symptoms: [
      ["Sunken, dark cankers on branches or trunk, often oozing amber gum.", "शाखाओं या तने पर धँसे, गहरे घाव, जिनसे अक्सर भूरा-पीला गोंद निकलता है।"],
      ["Branches beyond a canker wilt and die in spring or summer.", "घाव से आगे की शाखाएँ बसंत या गर्मियों में मुरझाकर सूख जाती हैं।"],
      ["Small brown leaf spots that drop out to leave holes.", "पत्तियों पर छोटे भूरे धब्बे जो झड़कर छेद छोड़ देते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Prune cherries in dry summer weather rather than in wet autumn or winter, and cut out cankered wood well below the canker.", "चेरी की छँटाई गीले शरद या सर्दी के बजाय सूखे गर्मी के मौसम में करें, और घाव वाली लकड़ी को घाव से काफ़ी नीचे से काटें।"],
        ["Clean pruning tools between trees.", "हर पेड़ के बाद छँटाई के औज़ार साफ़ करें।"],
      ],
      CHEMICAL: [COMMON.chemicalHP],
      PREVENTION: [["Use healthy planting material and avoid injuring bark.", "स्वस्थ पौध सामग्री लगाएँ और छाल को चोट से बचाएँ।"]],
      EXPERT: [COMMON.expertSpread, COMMON.expertConfirm],
    },
    sources: [SRC.rhsBacterialCanker, SRC.eppo("PSDMSY", "Pseudomonas syringae pv. syringae")],
  },

  // ───────────────────────────── STRAWBERRY ───────────────────────
  {
    id: "strawberry-grey-mould",
    crop: "strawberry",
    name: "Grey mould",
    hindiName: "स्ट्रॉबेरी का धूसर फफूंद (ग्रे मोल्ड)",
    scientificName: "Botrytis cinerea",
    category: "FUNGAL",
    parts: ["FRUIT", "OTHER"],
    description: [
      "The most common fruit rot of strawberry. It spreads quickly in damp weather and can spoil fruit in the field and after picking.",
      "स्ट्रॉबेरी का सबसे आम फल सड़न रोग। यह नम मौसम में तेज़ी से फैलता है और खेत में तथा तुड़ाई के बाद भी फलों को खराब कर सकता है।",
    ],
    causes: [
      "A very common fungus that thrives in cool, humid conditions, dense plantings and on fruit touching wet soil or old plant debris.",
      "बहुत आम फफूंद जो ठंडी, नम परिस्थितियों, घनी रोपाई और गीली मिट्टी या पुराने पौध अवशेषों को छूते फलों पर पनपती है।",
    ],
    symptoms: [
      ["Soft, light brown rot on berries, often starting near the stem end.", "फलों पर नरम, हल्की भूरी सड़न, अक्सर डंठल के पास से शुरू।"],
      ["A fuzzy grey layer of spores covers the rotting fruit.", "सड़ते फल पर बीजाणुओं की रोएँदार धूसर परत।"],
      ["Flowers may turn brown and die.", "फूल भूरे होकर सूख सकते हैं।"],
    ],
    manage: {
      CULTURAL: [
        ["Use straw or plastic mulch so fruit does not touch the soil.", "पुआल या प्लास्टिक मल्च बिछाएँ ताकि फल मिट्टी को न छुएँ।"],
        ["Pick ripe fruit often and remove rotten fruit from the field.", "पके फल बार-बार तोड़ें और सड़े फल खेत से हटा दें।"],
        ["Give enough spacing and avoid overhead irrigation.", "पर्याप्त दूरी रखें और ऊपर से सिंचाई करने से बचें।"],
      ],
      CHEMICAL: [COMMON.chemicalLocal],
      PREVENTION: [["Avoid excess nitrogen that produces dense, slow drying foliage.", "अधिक नाइट्रोजन से बचें, जिससे घनी और देर से सूखने वाली पत्तियाँ बनती हैं।"]],
      EXPERT: [COMMON.expertSpread],
    },
    sources: [SRC.rhsGreyMould, SRC.eppo("BOTRCI", "Botrytis cinerea"), SRC.wiki("Botrytis_cinerea", "Botrytis cinerea")],
  },
];
