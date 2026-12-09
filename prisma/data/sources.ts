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
  eppo: (code: string, name: string) =>
    s(`${name} (${code}): pest datasheet`, `https://gd.eppo.int/taxon/${code}`, "EPPO Global Database"),
  wiki: (page: string, title: string) => s(title, `https://en.wikipedia.org/wiki/${page}`, "Wikipedia"),
};
