import type { DiseaseCategory, ManagementType, PlantPart } from "@prisma/client";
import type { SourceSeed } from "./sources";

/** [English, Hindi] */
export type Bi = readonly [string, string];

export type DiseaseSeed = {
  id: string;
  crop: string; // crop slug
  name: string;
  hindiName: string;
  scientificName: string;
  category: DiseaseCategory;
  parts: PlantPart[];
  description: Bi;
  causes: Bi;
  symptoms: Bi[];
  manage: Partial<Record<ManagementType, Bi[]>>;
  sources: SourceSeed[];
};

/** Shared, deliberately non-prescriptive guidance reused across records. */
export const COMMON = {
  chemicalHP: [
    "If protective sprays are needed, follow the current spray schedule issued by the HP Department of Horticulture and Dr. YS Parmar University of Horticulture and Forestry, Nauni. Use only products, doses and timings listed there for this crop and growth stage, and read the product label.",
    "यदि बचाव के लिए छिड़काव ज़रूरी हो, तो हिमाचल प्रदेश उद्यान विभाग और डॉ. यशवंत सिंह परमार औद्यानिकी एवं वानिकी विश्वविद्यालय, नौणी द्वारा जारी वर्तमान स्प्रे शेड्यूल का ही पालन करें। केवल वही दवा, मात्रा और समय अपनाएँ जो इस फसल और अवस्था के लिए सूचीबद्ध हैं, और दवा का लेबल अवश्य पढ़ें।",
  ] as Bi,
  chemicalLocal: [
    "Chemical control, if needed, must follow the crop specific recommendation of your state horticulture department or agricultural university. This app does not suggest products or doses.",
    "रासायनिक नियंत्रण की ज़रूरत हो तो केवल अपने राज्य उद्यान विभाग या कृषि विश्वविद्यालय की फसल विशेष सिफ़ारिश का पालन करें। यह ऐप किसी दवा या मात्रा की सलाह नहीं देता।",
  ] as Bi,
  expertSpread: [
    "Contact your nearest horticulture development officer, Krishi Vigyan Kendra (KVK) or plant clinic if symptoms are spreading quickly or appear on many trees.",
    "यदि लक्षण तेज़ी से फैल रहे हों या कई पेड़ों पर दिखें, तो नज़दीकी उद्यान विकास अधिकारी, कृषि विज्ञान केंद्र (KVK) या पौध चिकित्सालय से संपर्क करें।",
  ] as Bi,
  expertConfirm: [
    "Take a fresh sample of affected leaves or fruit in a paper bag to an expert to confirm the diagnosis before spending on sprays.",
    "छिड़काव पर खर्च करने से पहले, प्रभावित पत्तियों या फलों का ताज़ा नमूना काग़ज़ के थैले में ले जाकर विशेषज्ञ से रोग की पुष्टि करवाएँ।",
  ] as Bi,
};
