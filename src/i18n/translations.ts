import type {
  EvangelismMetrics,
  MissionaryCategory,
  NavSection,
  QuarterKey,
  UserRole,
} from '../types/mission';
import type { AppLanguage } from './LanguageContext';

export function t(lang: AppLanguage, am: string, en: string): string {
  return lang === 'en' ? en : am;
}

export const CATEGORY_LABELS_BY_LANG: Record<
  AppLanguage,
  Record<MissionaryCategory, string>
> = {
  am: {
    international: 'ዓለም አቀፋዊ ሚሽነሪ',
    national: 'አገር አቀፋዊ ሚሽነሪ',
    regional: 'ክልላዊ ሚሽነሪ',
    local: 'አከባቢያዊ ሚሽነሪ',
  },
  en: {
    international: 'International Missionary',
    national: 'National Missionary',
    regional: 'Regional Missionary',
    local: 'Local Missionary',
  },
};

export const CATEGORY_DESCRIPTIONS_BY_LANG: Record<
  AppLanguage,
  Record<MissionaryCategory, string>
> = {
  am: {
    international: 'ከኢትዮጵያ ውጭ በተለያዩ ሀገራት የተላኩ ሚሽነሪዎች',
    national: 'በኢትዮጵያ ውስጥ ከቀጠናው ውጭ በተለያዩ ክልሎች የተላኩ ሚሽነሪዎች',
    regional: 'በደቡብ ምዕራብ እና አጎራባች ክልሎች የሚያገለግሉ ሚሽነሪዎች',
    local: 'በአካባቢው ዞኖች እና ወረዳዎች የተመደቡ ሚሽነሪዎች',
  },
  en: {
    international: 'Missionaries sent outside Ethiopia to international mission fields',
    national: 'Missionaries sent across Ethiopia outside the Southwest Zone',
    regional: 'Missionaries serving within Southwest and neighboring regions',
    local: 'Missionaries deployed across local zones and woredas',
  },
};

export const ACTIVITY_LABELS_BY_LANG: Record<
  AppLanguage,
  Record<keyof EvangelismMetrics, string>
> = {
  am: {
    witnessed: 'ወንጌል የተመሰከረላቸው',
    saved: 'የዳኑ ሰዎች',
    restored: 'በንስሐ የተመለሱ',
    baptized: 'የተጠመቁ ሰዎች',
    discipleship: 'የደቀመዝሙርነት ትምህርት የተማሩ',
  },
  en: {
    witnessed: 'Gospel Witnessed',
    saved: 'Saved',
    restored: 'Restored in Repentance',
    baptized: 'Baptized',
    discipleship: 'Completed Discipleship',
  },
};

export const QUARTER_LABELS_BY_LANG: Record<
  AppLanguage,
  Record<QuarterKey, string>
> = {
  am: {
    Q1: '1ኛ ሩብ ዓመት',
    Q2: '2ኛ ሩብ ዓመት',
    Q3: '3ኛ ሩብ ዓመት',
    Q4: '4ኛ ሩብ ዓመት',
  },
  en: {
    Q1: '1st Quarter (Q1)',
    Q2: '2nd Quarter (Q2)',
    Q3: '3rd Quarter (Q3)',
    Q4: '4th Quarter (Q4)',
  },
};

export const SECTION_LABELS_BY_LANG: Record<
  AppLanguage,
  Record<NavSection, string>
> = {
  am: {
    overview: 'አጠቃላይ ዳሽቦርድ',
    zone: 'የደቡብ ምዕራብ ቀጠና',
    fellowships: 'የሕብረቶች ገጽ',
    gospel: 'የወንጌል አገልግሎት',
    spiritual: 'የመንፈሳዊ ዘርፍ',
    admin: 'የአስተዳደር ገጽ',
    missionaries: 'የሚሽነሪዎች ፕሮፋይል',
    superadmin: 'ሁሉ ተቆጣጣሪ አድሚን',
  },
  en: {
    overview: 'Overview Dashboard',
    zone: 'Southwest Zone',
    fellowships: 'Fellowships',
    gospel: 'Gospel Ministry',
    spiritual: 'Spiritual Sector',
    admin: 'Administration',
    missionaries: 'Missionary Profiles',
    superadmin: 'Super Admin',
  },
};

export const SECTION_SHORT_LABELS_BY_LANG: Record<
  AppLanguage,
  Record<NavSection, string>
> = {
  am: {
    overview: 'ዳሽቦርድ',
    zone: 'ቀጠና',
    fellowships: 'ሕብረቶች',
    gospel: 'ወንጌል',
    spiritual: 'መንፈሳዊ',
    admin: 'አስተዳደር',
    missionaries: 'ሚሽነሪዎች',
    superadmin: 'አድሚን',
  },
  en: {
    overview: 'Dashboard',
    zone: 'Zone',
    fellowships: 'Fellowships',
    gospel: 'Gospel',
    spiritual: 'Spiritual',
    admin: 'Admin',
    missionaries: 'Missionaries',
    superadmin: 'SuperAdmin',
  },
};

export const ROLE_LABELS_BY_LANG: Record<AppLanguage, Record<UserRole, string>> = {
  am: {
    super_admin: 'ሁሉ ተቆጣጣሪ አድሚን',
    coordinator: 'የሕብረት / ክፍል አስተባባሪ',
    reporter: 'የሪፖርት አስገቢ',
  },
  en: {
    super_admin: 'Super Admin',
    coordinator: 'Fellowship / Dept Coordinator',
    reporter: 'Report Entry User',
  },
};

// Dictionary for built-in Ethiopian Church / Fellowship / Missionary names & phrases
const DATA_EN_MAP: Record<string, string> = {
  // Department & Coordinator
  'ደቡብ ምዕራብ ቀጠና ቃለ ሕይወት ቤተክርስቲያን ሚሽን ክፍል':
    'Southwest Zone Kale Heywet Church Mission Department',
  'መጋቢ ደስታ ደኤ': "Pastor Desta De'e",
  'መጋቢ ደስታ ደኤ (የዋና አድሚን)': "Pastor Desta De'e (Super Admin)",
  'ከ2019 በፊት': 'Before 2019',
  'በአገልግሎት ላይ': 'Active in Service',
  'ዋና አጥቢያ': 'Main Local Church',

  // 16 Fellowships
  'አርባንጭና አከባቢዋ': 'Arba Minch & Surroundings',
  'ምዕራብ አባያ': 'Mirab Abaya',
  'ቦሮዳ': 'Boroda',
  'ሾጮራ': 'Shochora',
  'ዳራማሎ': 'Daramalo',
  'ድግዶ': 'Digdo',
  'ኤዞ': 'Ezo',
  'ጋሞ': 'Gamo',
  'ቦንኬ': 'Bonke',
  'ስርባ አንኮ': 'Sirba Anko',
  'ካንባ ሀኒቃ': 'Kamba Hanika',
  'ጋርዳ ማርታ': 'Garda Marta',
  'ቦኮ ባልታ': 'Boko Balta',
  'ታምፒ': 'Tampi',
  'ሸሌ': 'Shele',
  'አሌ': 'Ale',

  // Zones & Areas
  'አርባ ምንጭ ዙሪያ': 'Arba Minch Area',
  'ምዕራብ አባያ ወረዳ': 'Mirab Abaya Woreda',
  'ቦሮዳ ወረዳ': 'Boroda Woreda',
  'ሾጮራ አከባቢ': 'Shochora Area',
  'ዳራማሎ ወረዳ': 'Daramalo Woreda',
  'ድግዶ አከባቢ': 'Digdo Area',
  'ኤዞ አከባቢ': 'Ezo Area',
  'ጋሞ አከባቢ': 'Gamo Area',
  'ቦንኬ ወረዳ': 'Bonke Woreda',
  'ስርባ አንኮ አከባቢ': 'Sirba Anko Area',
  'ካንባ ወረዳ': 'Kamba Woreda',
  'ጋርዳ ማርታ ወረዳ': 'Garda Marta Woreda',
  'ቦኮ ባልታ አከባቢ': 'Boko Balta Area',
  'ታምፒ አከባቢ': 'Tampi Area',
  'ሸሌ አከባቢ': 'Shele Area',
  'አሌ ወረዳ': 'Ale Woreda',

  // Fellowship Coordinators
  'የአርባንጭና አከባቢዋ አስተባባሪ': 'Arba Minch & Surroundings Coordinator',
  'የምዕራብ አባያ አስተባባሪ': 'Mirab Abaya Coordinator',
  'የቦሮዳ አስተባባሪ': 'Boroda Coordinator',
  'የሾጮራ አስተባባሪ': 'Shochora Coordinator',
  'የዳራማሎ አስተባባሪ': 'Daramalo Coordinator',
  'የድግዶ አስተባባሪ': 'Digdo Coordinator',
  'የኤዞ አስተባባሪ': 'Ezo Coordinator',
  'የጋሞ አስተባባሪ': 'Gamo Coordinator',
  'የቦንኬ አስተባባሪ': 'Bonke Coordinator',
  'የስርባ አንኮ አስተባባሪ': 'Sirba Anko Coordinator',
  'የካንባ ሀኒቃ አስተባባሪ': 'Kamba Hanika Coordinator',
  'የጋርዳ ማርታ አስተባባሪ': 'Garda Marta Coordinator',
  'የቦኮ ባልታ አስተባባሪ': 'Boko Balta Coordinator',
  'የታምፒ አስተባባሪ': 'Tampi Coordinator',
  'የሸሌ አስተባባሪ': 'Shele Coordinator',
  'የአሌ አስተባባሪ': 'Ale Coordinator',

  // Local Churches
  'አርባ ምንጭ መካነ ሕይወት አጥቢያ': 'Arba Minch Mekane Heywet Local Church',
  'ሰቻ ቃለ ሕይወት አጥቢያ': 'Secha Kale Heywet Local Church',
  'ሲቀላ ቃለ ሕይወት አጥቢያ': 'Sikela Kale Heywet Local Church',
  'ጫኖ ሚሌ ቃለ ሕይወት አጥቢያ': 'Chano Mile Kale Heywet Local Church',
  'ብርብር ከተማ ቃለ ሕይወት ቤተክርስቲያን አጥቢያ': 'Birbir Town Kale Heywet Local Church',
  'ብርብር ቃለ ሕይወት አጥቢያ': 'Birbir Kale Heywet Local Church',
  'ብርብር ቃለ ሕይወት ቤተ ክርስቲያን (የወንጌል አገልግሎት)':
    'Birbir Kale Heywet Church (Gospel Ministry)',
  'ፎፋ ቃለ ሕይወት አጥቢያ': 'Fofa Kale Heywet Local Church',
  'ዋጨፎ ቃለ ሕይወት አጥቢያ': 'Wachefo Kale Heywet Local Church',
  'ዛፋ ቃለ ሕይወት አጥቢያ': 'Zafa Kale Heywet Local Church',
  'ዱጋ ቃለ ሕይወት አጥቢያ': 'Duga Kale Heywet Local Church',
  'ሾንቶ ቃለ ሕይወት አጥቢያ': 'Shonto Kale Heywet Local Church',
  'ሾጮራ ቃለ ሕይወት አጥቢያ': 'Shochora Kale Heywet Local Church',
  'ላንቴ ቃለ ሕይወት አጥቢያ': 'Lante Kale Heywet Local Church',
  'ቁልፎ ቃለ ሕይወት አጥቢያ': 'Kulfo Kale Heywet Local Church',
  'ዋጫ ዳራማሎ ቃለ ሕይወት አጥቢያ': 'Wacha Daramalo Kale Heywet Local Church',
  'ዳራማሎ ማዕከል አጥቢያ': 'Daramalo Center Local Church',
  'መና ቃለ ሕይወት አጥቢያ': 'Mena Kale Heywet Local Church',
  'ድግዶ ቃለ ሕይወት አጥቢያ': 'Digdo Kale Heywet Local Church',
  'ዶርዜ ድግዶ አጥቢያ': 'Dorze Digdo Local Church',
  'ኤዞ ቃለ ሕይወት አጥቢያ': 'Ezo Kale Heywet Local Church',
  'ጨንቻ ኤዞ አጥቢያ': 'Chencha Ezo Local Church',
  'ዞሌ ቃለ ሕይወት አጥቢያ': 'Zole Kale Heywet Local Church',
  'ጋሞ ማዕከል ቃለ ሕይወት አጥቢያ': 'Gamo Center Kale Heywet Local Church',
  'ዲታ ቃለ ሕይወት አጥቢያ': 'Dita Kale Heywet Local Church',
  'ዛዳ ቃለ ሕይወት አጥቢያ': 'Zada Kale Heywet Local Church',
  'ገረሴ ቃለ ሕይወት አጥቢያ': 'Gerese Kale Heywet Local Church',
  'ቦንኬ ቃለ ሕይወት አጥቢያ': 'Bonke Kale Heywet Local Church',
  'ጎርዶ ቃለ ሕይወት አጥቢያ': 'Gordo Kale Heywet Local Church',
  'ስርባ ቃለ ሕይወት አጥቢያ': 'Sirba Kale Heywet Local Church',
  'አንኮ ቃለ ሕይወት አጥቢያ': 'Anko Kale Heywet Local Church',
  'ካንባ ቃለ ሕይወት አጥቢያ': 'Kamba Kale Heywet Local Church',
  'ሀኒቃ ቃለ ሕይወት አጥቢያ': 'Hanika Kale Heywet Local Church',
  'በልጣ ቃለ ሕይወት አጥቢያ': 'Belta Kale Heywet Local Church',
  'ጋርዳ ቃለ ሕይወት አጥቢያ': 'Garda Kale Heywet Local Church',
  'ማርታ ቃለ ሕይወት አጥቢያ': 'Marta Kale Heywet Local Church',
  'ቦኮ ቃለ ሕይወት አጥቢያ': 'Boko Kale Heywet Local Church',
  'ባልታ ቃለ ሕይወት አጥቢያ': 'Balta Kale Heywet Local Church',
  'ታምፒ ቃለ ሕይወት አጥቢያ': 'Tampi Kale Heywet Local Church',
  'ታምፒ ገነት አጥቢያ': 'Tampi Genet Local Church',
  'ሸሌ ቃለ ሕይወት አጥቢያ': 'Shele Kale Heywet Local Church',
  'ሸሌ ኤላ ቃለ ሕይወት አጥቢያ': 'Shele Ela Kale Heywet Local Church',
  'ቆላንጎ ቃለ ሕይወት አጥቢያ': 'Kolango Kale Heywet Local Church',
  'አሌ ቃለ ሕይወት አጥቢያ': 'Ale Kale Heywet Local Church',
  'ገዋዳ ቃለ ሕይወት አጥቢያ': 'Gewada Kale Heywet Local Church',

  // Missionaries
  'ወንድም ካሌብ ገብረማርያም': 'Bro. Kaleb Gebremariam',
  'እህት ትዕግስት አየለ': 'Sis. Tigist Ayele',
  'ወንድም በረከት ሹመት': 'Bro. Bereket Shumet',
  'እህት መቅደስ ታደሰ': 'Sis. Mekdes Tadesse',
  'ወንድም ዳንኤል ቦጋለ': 'Bro. Daniel Bogale',
  'ወንድም ኢሳያስ ጎበና': 'Bro. Isayas Gobena',
  'ወንድም ተስፋዬ ጫላ': 'Bro. Tesfaye Chala',
  'እህት ሰላምነሽ ወልዴ': 'Sis. Selamnesh Wolde',
  'ወንድም ማርቆስ ሃብቴ': 'Bro. Markos Habte',
  'እህት ሃና አበራ': 'Sis. Hana Abera',
  'ወንጌላዊ ደስታ ጉጋላ': 'Evang. Desta Gugala',
  'ወንጌላዊ ውቤቱ መለሴ': 'Evang. Wubetu Melesse',
  'ወንጌላዊ አትንኩት አወቀ': 'Evang. Atnikut Aweke',
  'ወንጌላዊ ብርሃኑ ጳውሎስ': 'Evang. Birhanu Paulos',
  'ወንጌላዊ ልኬ ጌዙ': 'Evang. Like Gezu',
  'ወንጌላዊ ደምሴ ሎሪሶ': 'Evang. Demissie Loriso',
  'ወንጌላዊ አሸናፊ ማዶሌ': 'Evang. Ashenafi Madole',
  'ወንጌላዊ ሉቃስ ሳይኞ': 'Evang. Lukas Sayigno',
  'ወንጌላዊ ዘመኑ ባዘዘው': 'Evang. Zemenu Bazezew',
  'ወንጌላዊ አምሳሉ': 'Evang. Amsalu',

  // Field Locations
  'ደቡብ ሱዳን (ቦር)': 'South Sudan (Bor)',
  'ኬንያ (ቱርካና)': 'Kenya (Turkana)',
  'አፋር (አሳይታ)': 'Afar (Asayita)',
  'ቤንሻንጉል ጉሙዝ (አሶሳ)': 'Benishangul Gumuz (Assosa)',
  'ደቡብ ኦሞ (ሐመር)': 'South Omo (Hamer)',
  'ደቡብ ኦሞ (ኛንጋቶም)': 'South Omo (Nyangatom)',
  'ቦሮዳ ቆላማ አካባቢ': 'Boroda Lowland Area',
  'አሌ ገጠራማ ቀበሌዎች': 'Ale Rural Kebeles',
  'ዳራማሎ ምዕራብ': 'Daramalo West',
  'ባስኬቶ ልዩ ወረዳ': 'Basketo Special Woreda',
  'ቤንሻንጉል': 'Benishangul',
  'አማራ': 'Amhara',
  'ጂንካ ዩኒቨርሲቲ': 'Jinka University',
  'አርባምንጭ ዩኒቨርሲቲ': 'Arba Minch University',
  'ኦሮሚያ': 'Oromia',
  'ደጋ ዶነ': 'Dega Done',

  // Missionary Notes
  'በዓለም አቀፋዊ ተልዕኮ የተሰማራ እና በአርባ ምንጭ አጥቢያ ሙሉ ድጋፍ የሚደረግለት':
    'Serving in international mission with full support from Arba Minch local church',
  'ከተፈለገው በታች ክፍያ በመኖሩ ከቀጠናው ተጨማሪ ድጋፍ ይደረግላታል':
    'Receives zone supplement due to underpaid local church support',
  'በአገር አቀፋዊ ተልዕኮ መደበኛ ደመወዙ በወቅቱ ይከፈላል':
    'National mission worker receiving timely regular salary',
  'ላኪው አጥቢያ አቅም ስላነሰው ከተፈለገው በታች ይከፍላል':
    'Sending church pays below required amount due to limited capacity',
  'በክልላዊ የወንጌል ስርጭት የተመደበ': 'Assigned to regional evangelism outreach',
  'በአገልግሎት ቦታው የኑሮ ውድነት ምክንያት ደመወዙ ከተፈለገው በታች ነው':
    'Salary is below standard due to high cost of living in field location',
  'በአከባቢያዊ የተከላ ጣቢያ ሥራ ላይ ይገኛል':
    'Serving at a local church planting station',
  'የአጥቢያው ወርሃዊ ክፍያ ከተፈለገው በታች በመሆኑ ክትትል ያስፈልጋል':
    'Needs follow-up because monthly church support is below required level',
  'በዋጫ ዳራማሎ አጥቢያ ሙሉ ድጋፍ የሚደረግለት':
    'Fully supported by Wacha Daramalo local church',
  'በሴቶችና ቤተሰብ ደቀመዝሙርነት አገልግሎት ላይ ያለች':
    'Serving in women and family discipleship ministry',

  // Planting Stations
  'ቦር ማዕከል የተከላ ጣቢያ': 'Bor Center Planting Station',
  'ሎኪቻር የተከላ ጣቢያ': 'Lokichar Planting Station',
  'አሳይታ ሰሜን ተከላ ጣቢያ': 'Asayita North Planting Station',
  'ሐመር ዲመካ ተከላ ጣቢያ': 'Hamer Dimeka Planting Station',
  'ኛንጋቶም ተከላ ጣቢያ': 'Nyangatom Planting Station',
  'ቦሮዳ ቆላ ተከላ ጣቢያ': 'Boroda Lowland Planting Station',
  'ዳራማሎ ምዕራብ ተከላ ጣቢያ': 'Daramalo West Planting Station',
  'አሌ ገጠር ተከላ ጣቢያ': 'Ale Rural Planting Station',
  'በወንድም ካሌብ ተጀምሮ በ2019 ራሱን የቻለ አጥቢያ ሆኗል':
    'Started by Bro. Kaleb and matured into an independent church in 2019',
  'ራሱን የቻለ አጥቢያ ቤተክርስቲያን ሆኖ ተመስርቷል':
    'Established as an independent local church',
  'የደቀመዝሙርነት ክፍል በመካሄድ ላይ ይገኛል':
    'Ongoing discipleship classes currently running',
  'በተከታታይ የወንጌል ስራ አጥቢያ ሆኗል':
    'Matured into a church through continuous gospel outreach',
  'አዲስ የተጀመረ ንቁ የተከላ ጣቢያ': 'Newly started active planting station',
  'በዛፋ ቃለ ሕይወት ድጋፍ አጥቢያ ሆኗል':
    'Became a local church with Zafa Kale Heywet support',
  'ሳምንታዊ የጸሎትና የቃል ጥናት በመካሄድ ላይ':
    'Weekly prayer and scripture study ongoing',
  'በ45 ቤተሰቦች መካከል አገልግሎት ተጀምሯል':
    'Ministry started among 45 families',
};

export function txData(value: string | undefined, lang: AppLanguage): string {
  if (!value) return '';
  if (lang === 'am') return value;
  return DATA_EN_MAP[value] ?? value;
}
