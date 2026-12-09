/**
 * Reference sources. Every URL here was checked to resolve to the named page
 * before it was added. Content in diseases.ts is a plain-language summary of
 * widely documented information from these sources — it is not an official
 * recommendation.
 */
export type SourceSeed = { title: string; url: string; organization: string };

const s = (title: string, url: string, organization: string): SourceSeed => ({ title, url, organization });

export const SRC = {
  hpSpraySchedule: s(
    "Spray schedules for fruit crops (eUdyan portal)",
    "https://eudyan.hp.gov.in/Department/Portal/sprayschedule.aspx",
    "Department of Horticulture, Government of Himachal Pradesh",
  ),
  nauniFoliarDrive: s(
    "Nauni varsity resumes awareness drive on foliage diseases in apple",
    "https://www.tribuneindia.com/news/himachal/nauni-varsity-resumes-awareness-drive-on-foliage-diseases-in-apple/",
    "The Tribune (report on Dr. YS Parmar University of Horticulture and Forestry)",
  ),
  tnauApple: s(
    "Crop protection: diseases of apple",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_apple.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauMango: s(
    "Crop protection: diseases of mango",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_mango.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauCitrus: s(
    "Crop protection: diseases of citrus",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_citrus.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauGuava: s(
    "Crop protection: diseases of guava",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_guava.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauGrapes: s(
    "Crop protection: diseases of grapes",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_grapes.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  rhsScab: s("Apple and pear scab", "https://www.rhs.org.uk/disease/apple-and-pear-scab", "Royal Horticultural Society (RHS)"),
  rhsPeachLeafCurl: s("Peach leaf curl", "https://www.rhs.org.uk/disease/peach-leaf-curl", "Royal Horticultural Society (RHS)"),
  rhsBrownRot: s("Brown rot", "https://www.rhs.org.uk/disease/brown-rot", "Royal Horticultural Society (RHS)"),
  rhsApplePowderyMildew: s(
    "Apple powdery mildew",
    "https://www.rhs.org.uk/disease/apple-powdery-mildew",
    "Royal Horticultural Society (RHS)",
  ),
  rhsGreyMould: s("Grey mould", "https://www.rhs.org.uk/disease/grey-mould", "Royal Horticultural Society (RHS)"),
  rhsBacterialCanker: s("Bacterial canker", "https://www.rhs.org.uk/disease/bacterial-canker", "Royal Horticultural Society (RHS)"),
  umnAppleScab: s(
    "Apple scab of apples and crabapples",
    "https://extension.umn.edu/plant-diseases/apple-scab",
    "University of Minnesota Extension",
  ),
  ucipmPeachLeafCurl: s(
    "Peach leaf curl: pest management guidelines",
    "https://ipm.ucanr.edu/agriculture/peach/peach-leaf-curl/",
    "UC Statewide IPM Program, University of California",
  ),
  ucipmWalnutBlight: s(
    "Walnut blight: pest management guidelines",
    "https://ipm.ucanr.edu/agriculture/walnut/walnut-blight/",
    "UC Statewide IPM Program, University of California",
  ),
  tnauPapaya: s(
    "Crop protection: diseases of papaya",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_papaya.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauBanana: s(
    "Crop protection: diseases of banana",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_banana.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauSapota: s(
    "Crop protection: diseases of sapota",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_sapota.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauJackfruit: s(
    "Crop protection: diseases of jackfruit",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_jackfruit.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauBer: s(
    "Crop protection: diseases of ber",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_ber.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  tnauFig: s(
    "Crop protection: diseases of fig",
    "https://agritech.tnau.ac.in/crop_protection/crop_prot_crop%20diseases_fruits_fig.html",
    "TNAU Agritech Portal, Tamil Nadu Agricultural University",
  ),
  qldLycheeErinoseMite: s(
    "Lychee erinose mite",
    "https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/biosecurity/plants/insects/horticultural/lychee-erinose-mite",
    "Business Queensland, Queensland Government",
  ),
  vikaspediaLoquat: s(
    "Loquat diseases (IPM strategies for loquat)",
    "https://en.vikaspedia.in/viewcontent/agriculture/crop-production/integrated-pest-managment/ipm-for-fruit-crops/ipm-strategies-for-loquat/loquat-diseases",
    "Vikaspedia, Government of India",
  ),
  vikaspediaAmla: s(
    "Amla diseases (IPM for fruit crops)",
    "https://en.vikaspedia.in/viewcontent/agriculture/crop-production/integrated-pest-managment/ipm-for-fruit-crops/amla/amla-diseases",
    "Vikaspedia, Government of India",
  ),
  icarAonlaRust: s(
    "Aonla rust, its causes, epidemiology and management: a review",
    "https://epubs.icar.org.in/index.php/IJAH/article/view/180399",
    "Indian Journal of Horticulture, ICAR",
  ),
  baelAlternariaBlight: s(
    "Assessment of slow blighting and development of Alternaria blight in different genotypes of bael",
    "https://link.springer.com/article/10.1007/s44372-025-00442-7",
    "Discover Plants (Springer Nature), 2025",
  ),
  jamunLeafBlight: s(
    "Leaf blight of Syzygium cumini and its management in vitro",
    "https://link.springer.com/article/10.1071/DN07049",
    "Australasian Plant Disease Notes (Springer Nature)",
  ),
  ucipmCitrusGummosis: s(
    "Phytophthora gummosis: pest management guidelines for citrus",
    "https://ipm.ucanr.edu/agriculture/citrus/phytophthora-gummosis/",
    "UC Statewide IPM Program, University of California",
  ),
  ucipmCitrusTristeza: s(
    "Tristeza disease complex: pest management guidelines for citrus",
    "https://ipm.ucanr.edu/agriculture/citrus/tristeza-disease-complex/",
    "UC Statewide IPM Program, University of California",
  ),
  ucipmCitrusLeafminer: s(
    "Citrus leafminer: pest management guidelines for citrus",
    "https://ipm.ucanr.edu/agriculture/citrus/citrus-leafminer/",
    "UC Statewide IPM Program, University of California",
  ),
  eppo: (code: string, name: string) =>
    s(`${name} (${code}): pest datasheet`, `https://gd.eppo.int/taxon/${code}`, "EPPO Global Database"),
  wiki: (page: string, title: string) => s(title, `https://en.wikipedia.org/wiki/${page}`, "Wikipedia"),
};
