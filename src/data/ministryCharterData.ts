export interface BilingualText {
  am: string;
  en: string;
}

export interface HistoricalMilestone {
  yearEC: string;
  title: BilingualText;
  summary: BilingualText;
  highlights: BilingualText[];
}

export interface GlobalCountryDeployment {
  rank: number;
  country: BilingualText;
  families: number;
  unitLabel?: BilingualText;
}

export interface DeploymentCategoryBreakdown {
  key: 'local' | 'regional' | 'national' | 'international';
  label: BilingualText;
  scope: BilingualText;
  currentZone: number;
  fiveYearPlan: number;
}

export interface GuidelineItem {
  id: string;
  title: BilingualText;
  detail: BilingualText;
}

export interface OfficialFellowshipDeployment {
  fellowshipId: string;
  officialName: BilingualText;
  designation?: BilingualText;
  local: number;
  regional: number;
  national: number;
  international: number;
  total: number;
  genderBreakdown?: {
    local: { male: number; female: number };
    regional: { male: number; female: number };
    national: { male: number; female: number };
    international: { male: number; female: number };
  };
  sent2016: {
    national: number;
    regional: number;
    local: number;
    total: number;
  };
  note?: BilingualText;
}

export const CHARTER_MOTTO = {
  line1: {
    am: 'ወንጌል ለሁሉም',
    en: 'Gospel for All',
  },
  line2: {
    am: 'ሁሉም ለወንጌል',
    en: 'All for the Gospel',
  },
  scripture: {
    am: '1ኛ ዮሐ 5፡12',
    en: '1 John 5:12',
  },
};

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    yearEC: '1920 ዓ/ም',
    title: {
      am: 'የኢትዮጵያ ቃለ ሕይወት ቤተክርስቲያን ታሪካዊ መነሻ',
      en: 'Historical Founding of Ethiopian Kale Heywet Church',
    },
    summary: {
      am: 'በዶ/ር ቶማስ ላንቤ የሚመራ 11 አባላት ያሉት የሚስዮናውያን ቡድን ወደ ኢትዮጵያ በመግባት መንፈሳዊና ማኅበራዊ አገልግሎት ጀመረ።',
      en: 'A 11-member missionary team led by Dr. Thomas Lambie entered Ethiopia in 1920 E.C. to begin spiritual and social ministry.',
    },
    highlights: [
      {
        am: 'መሪ፦ ዶ/ር ቶማስ ላንቤ (ከ11 የሚስዮናውያን አባላት ጋር)',
        en: 'Leader: Dr. Thomas Lambie (with 11 missionary members)',
      },
    ],
  },
  {
    yearEC: '1929 ዓ/ም',
    title: {
      am: 'የቀደምት ወንጌል ጣቢያዎች መስፋፋት እና የሰማዕታት ጽናት',
      en: 'Early Gospel Stations Expansion & Perseverance During Wartime',
    },
    summary: {
      am: 'በፋሽስት ኢጣሊያ ወረራ ሚስዮናውያን እስከተቋረጡበት 1929 ዓ/ም ድረስ በደቡብ፣ በሰሜን፣ በምዕራብ እና በሰሜን ምዕራብ 15 የወንጌል ስብከት ጣቢያዎች ተከፍተው 92 የወንጌል አገልጋዮች ተሰማርተው ነበር።',
      en: 'Until missionaries were forced to leave during the Italian invasion in 1929 E.C., 15 preaching stations opened across South, North, West, and Northwest Ethiopia with 92 evangelists deployed.',
    },
    highlights: [
      {
        am: 'በወቅቱ በክርስቶስ አምነው የዳኑ ~100 ሲሆኑ የውሃ ጥምቀት የፈጸሙ 53 ነበሩ',
        en: 'Approx. 100 believers saved in Christ and 53 water-baptized at wartime departure',
      },
      {
        am: 'ቀደምት አባቶች በገበያ፣ በለቅሶና ሠርግ፣ በደቦ፣ በባዕድ አምልኮ ስፍራ እና ቤት ለቤት በመመስከር ብዙ ሺዎችን አዳኑ',
        en: 'Early fathers preached in markets, funerals, weddings, community labor (Debo), traditional worship sites, and house-to-house, bringing thousands to faith',
      },
    ],
  },
  {
    yearEC: '1968 ዓ/ም',
    title: {
      am: 'የደቡብ ምዕራብ ቀጠና አገልግሎት ምስረታ',
      en: 'Founding of the Southwest Zone Ministry',
    },
    summary: {
      am: 'ደቡብ ምዕራብ ቀጠና ተመስርቶ በቀጠናው ውስጥ ወንጌል ባልተደረሱ ማኅበረሰቦች ወንጌልን ማድረስ ቀዳሚ አጀንዳ አድርጎ በስፋት ተነሳ።',
      en: 'Established in 1968 E.C. making unreached communities within the zone its primary gospel mandate.',
    },
    highlights: [
      {
        am: 'የተደረሱ ቦታዎች፦ ደቡብ ኦሞ፣ አሌ ወረዳ፣ ገረሴ ኮሻሌ፣ ደራሼ ጉማይዴ፣ ኮንሶ ጋቶና ግዶሌ እና መላው ኢትዮጵያ',
        en: 'Key fields: South Omo, Ale Woreda, Gerese Koshale, Derashe Gumayde, Konso Gato & Gidole, and across Ethiopia',
      },
    ],
  },
  {
    yearEC: '1984 – 1988 ዓ/ም',
    title: {
      am: 'በወንጌል ማኅበርተኛ ተሳትፎ ራስን በማሻሻል የማሳደግ ንቅናቄ',
      en: 'Self-Supporting Gospel Partner Mobilization Movement',
    },
    summary: {
      am: 'በ1984 ዓ/ም በወላይታ ቀጠና የተጀመረው «በወንጌል ማኅበርተኛ ተሳትፎ ራስን በማሻሻል ማሳደግ» ተልዕኮ በ1988 ዓ/ም በኢትዮጵያ ቃ/ሕ/ቤ/ክ ተቀባይነት አግኝቶ ከ1,300 በላይ ብሔራዊ ወንጌላውያን ተልከዋል።',
      en: 'Started in Wolaita Zone in 1984 E.C. and adopted nationally by EKHC in 1988 E.C., mobilizing over 1,300 national evangelists.',
    },
    highlights: [
      {
        am: 'ከቤተሰብ እስከ ጎረቤት፣ ከጎረቤት እስከ አጎራባች ክልል እና አገር አቀፍ የወንጌል መላክ እንቅስቃሴ',
        en: 'Grassroots mobilization from families and neighbors to neighboring regions and the whole nation',
      },
    ],
  },
  {
    yearEC: '1990 ዓ/ም – ዛሬ',
    title: {
      am: 'ዓለም አቀፍ ሚስዮናውያን ተልዕኮ (አፍሪካ፣ እስያ እና መካከለኛው ምስራቅ)',
      en: 'International Missions Outreach (Africa, Asia & Middle East)',
    },
    summary: {
      am: 'ከ1990 ዓ/ም ጀምሮ አገልግሎቱ ከአገር አቀፍ ወደ አፍሪካ፣ እስያ እና መካከለኛው ሩቅ ምስራቅ በመሻገር 36 ሚስዮናውያን (31 በአፍሪካ፣ 6 በእስያ አህጉር) ተሰማርተዋል።',
      en: 'Since 1990 E.C., EKHC expanded internationally across Africa, Asia, and the Middle East with 36 mission deployments (31 in Africa and 6 in Asia).',
    },
    highlights: [
      {
        am: 'በአፍሪካ አህጉር 11 ሀገራት (31 ቤተሰቦችና የልጆች አገልጋዮች) እና በእስያ 4 ሀገራት (6 ቤተሰቦች)',
        en: '11 African nations (31 families & children workers) and 4 Asian nations (6 families)',
      },
    ],
  },
];

export const GLOBAL_MISSION_AFRICA: GlobalCountryDeployment[] = [
  { rank: 1, country: { am: 'ደቡብ ሱዳን', en: 'South Sudan' }, families: 4 },
  { rank: 2, country: { am: 'ሰሜን ሱዳን', en: 'North Sudan' }, families: 1 },
  { rank: 3, country: { am: 'ኬንያ', en: 'Kenya' }, families: 3 },
  { rank: 4, country: { am: 'ሶማሌ', en: 'Somalia' }, families: 1 },
  { rank: 5, country: { am: 'ቻድ', en: 'Chad' }, families: 1 },
  { rank: 6, country: { am: 'ማላዊ', en: 'Malawi' }, families: 1 },
  { rank: 7, country: { am: 'ጊኒ', en: 'Guinea' }, families: 1 },
  { rank: 8, country: { am: 'ማሊ', en: 'Mali' }, families: 1 },
  { rank: 9, country: { am: 'ናይጄሪያ', en: 'Nigeria' }, families: 5 },
  { rank: 10, country: { am: 'ጋና', en: 'Ghana' }, families: 2 },
  {
    rank: 11,
    country: { am: 'ኤርትራ', en: 'Eritrea' },
    families: 11,
    unitLabel: { am: 'የልጆች አገልጋዮች', en: "children's workers" },
  },
];

export const GLOBAL_MISSION_ASIA: GlobalCountryDeployment[] = [
  { rank: 12, country: { am: 'ህንድ', en: 'India' }, families: 2 },
  { rank: 13, country: { am: 'ባንግላዴሽ', en: 'Bangladesh' }, families: 1 },
  { rank: 14, country: { am: 'ቻይና', en: 'China' }, families: 1 },
  { rank: 15, country: { am: 'ፓኪስታን', en: 'Pakistan' }, families: 2 },
];

export const DEPLOYMENT_AND_FIVE_YEAR_PLAN: DeploymentCategoryBreakdown[] = [
  {
    key: 'local',
    label: { am: 'አከባቢያዊ ወንጌላዊ / ሚሽነሪ', en: 'Local Evangelist / Missionary' },
    scope: {
      am: 'በአጎራባች ህብረት የሚላኩ',
      en: 'Sent across neighboring fellowships',
    },
    currentZone: 62,
    fiveYearPlan: 1500,
  },
  {
    key: 'regional',
    label: { am: 'ክልላዊ ወንጌላዊ / ሚሽነሪ', en: 'Regional Evangelist / Missionary' },
    scope: {
      am: 'በቀጠና ውስጥ ባሉት ህብረት የሚላኩ',
      en: 'Sent across fellowships within the zone/region',
    },
    currentZone: 70,
    fiveYearPlan: 2000,
  },
  {
    key: 'national',
    label: { am: 'ብሔራዊ ወንጌላዊ / ሚሽነሪ', en: 'National Evangelist / Missionary' },
    scope: {
      am: 'በዋናው ጽ/ቤት አማካይነት የሚላኩ',
      en: 'Sent nationwide through the EKHC Head Office',
    },
    currentZone: 41,
    fiveYearPlan: 1000,
  },
  {
    key: 'international',
    label: { am: 'ዓለም አቀፋዊ ሚስዮናዊ', en: 'International Missionary' },
    scope: {
      am: 'ከኢትዮጵያ ውጪ የሚላኩ',
      en: 'Sent outside Ethiopia',
    },
    currentZone: 2,
    fiveYearPlan: 17,
  },
];

export const ZONE_DEPLOYMENT_TOTALS = {
  currentActive: 175,
  fiveYearTarget: 4517,
  ekhcNationalEvangelists: 1300,
  ekhcGlobalMissionaries: 36,
};

export const INCOME_GUIDELINES: GuidelineItem[] = [
  {
    id: 'inc-1',
    title: {
      am: '1. የወንጌል ማኅበርተኛ ሳምንታዊና ወርሃዊ ክፍያ',
      en: '1. Weekly & Monthly Gospel Partner Contributions',
    },
    detail: {
      am: 'በእያንዳንዱ አጥቢያ ቤ/ክርስቲያን የወንጌል ማኅበርተኛ በሳምንትና በወር ከሚያደርገው ቋሚ የገንዘብ ተሳትፎ የሚገኝ ገቢ።',
      en: 'Regular weekly and monthly financial contributions from Gospel Ministry partner members in each local church.',
    },
  },
  {
    id: 'inc-2',
    title: {
      am: '2. ከሁሉም ዘርፎች እና የገቢ ማስገኛ ክፍሎች 10% ገቢ',
      en: '2. 10% Allocation from All Church Sectors & Income Units',
    },
    detail: {
      am: 'ከመደበኛ የአስተዳደር ዘርፍ 10%፣ ከሴቶች አገልግሎት 10%፣ ከወጣቶች አገልግሎት 10%፣ ከርህራሄና ህብረት አገልግሎት 10%፣ ከልማት ክፍል 10%፣ ከህፃናት አገልግሎት 10%፣ እንዲሁም ከሁሉም ገቢ ማስገኛ ክፍሎች 10%።',
      en: '10% from Administration, Women’s Ministry, Youth Ministry, Mercy & Fellowship, Development Department, Children’s Ministry, and all income-generating units.',
    },
  },
  {
    id: 'inc-3',
    title: {
      am: '3. ከግለሰቦች እና ከተለያዩ ድርጅቶች የሚገኝ ልዩ ስጦታ',
      en: '3. Donations from Individuals & Partner Organizations',
    },
    detail: {
      am: 'የወንጌልን አገልግሎት ለማስፋፋት ከተለያዩ አጋር ግለሰቦችና ድርጅቶች የሚሰበሰብ የገንዘብ ድጋፍ።',
      en: 'Voluntary donations contributed by individuals and organizations supporting evangelism outreach.',
    },
  },
  {
    id: 'inc-4',
    title: {
      am: '4. በየመዋቅሩ ከሚከበር የወንጌል በዓል 10% ገቢ',
      en: '4. 10% from Gospel Holiday Celebrations Across Structures',
    },
    detail: {
      am: 'በአጥቢያ፣ በህብረትና በቀጠና መዋቅሮች ከሚከበረው የወንጌል በዓል ገቢ 10% ለወንጌል አገልግሎት ተመድቦ ይገባል።',
      en: '10% of offerings collected during Gospel Holiday events across local churches, fellowships, and zone structures.',
    },
  },
  {
    id: 'inc-5',
    title: {
      am: '5. በዓመት አንድ ጊዜ ከሚካሄድ የወንጌል ኮንፈረንስ',
      en: '5. Annual Gospel Conference Offerings',
    },
    detail: {
      am: 'በዓመት አንድ ጊዜ በሚዘጋጀው የወንጌል ኮንፈረንስ ላይ በሚሰበሰብ ስጦታና ቃል ኪዳን የሚገኝ ገቢ።',
      en: 'Offerings and pledges gathered during the annual Gospel Ministry Conference.',
    },
  },
  {
    id: 'inc-6',
    title: {
      am: '6. በወር አንድ ጊዜ የጌታ እራት ሥርዓት ሲፈጸም የሚሰበሰብ',
      en: '6. Monthly Lord’s Supper Collection',
    },
    detail: {
      am: 'በየወሩ የጌታ እራት (ቅዱስ ቁርባን) ሥርዓት በሚፈጸምበት ወቅት ለወንጌል ተልዕኮ የሚሰበሰብ ስጦታ።',
      en: 'Monthly collection designated for Gospel missions during the Lord’s Supper service.',
    },
  },
  {
    id: 'inc-7',
    title: {
      am: '7. ከታላላቅ መንፈሳዊና ዓመታዊ በዓላት 10% ገቢ',
      en: '7. 10% from Major Annual Holidays',
    },
    detail: {
      am: 'ከመስከረም 1፣ ከገና (ልደት) እና ከስቅለት በዓላት ከሚሰበሰበው ገቢ 10% ለወንጌል አገልግሎት ይውላል።',
      en: '10% of offerings collected on Meskerem 1 (New Year), Christmas (Genna), and Good Friday (Siklet).',
    },
  },
];

export const EXPENSE_GUIDELINES: GuidelineItem[] = [
  {
    id: 'exp-1',
    title: {
      am: '1. ለተከላ ጣቢያዎች ልዩ ድጋፍ',
      en: '1. Planting Station Development Support',
    },
    detail: {
      am: 'የቤተክርስቲያን ህንጻ ግንባታና ጥገና፣ የመቃብር ቦታ ግዥ እንዲሁም አገልጋዮችን ለማስተማርና ለመቅጠር የሚውል ወጪ።',
      en: 'Church building construction/support, burial land acquisition, and training/hiring local ministry workers at planting stations.',
    },
  },
  {
    id: 'exp-2',
    title: {
      am: '2. ለወንጌላውያንና ለቤተሰቦቻቸው መደበኛና ልዩ ድጋፍ',
      en: '2. Evangelist & Family Welfare Support',
    },
    detail: {
      am: 'የሥልጠናና ትምህርት ወጪ፣ የአልባሳት፣ የስልክ፣ የሕክምና እና የትራንስፖርት ድጋፎች።',
      en: 'Training, clothing, mobile/phone communication, medical care, and transportation expenses for evangelists and their families.',
    },
  },
  {
    id: 'exp-3',
    title: {
      am: '3. ለወንጌል ሥርጭት ቡድኖችና ዘርፎች ድጋፍ',
      en: '3. Outreach Teams & Sector Support',
    },
    detail: {
      am: 'ለወንጌል ሥርጭት ቡድኖች፣ ለመዘምራን ህብረት እና ለሌሎች አጋር ዘርፎች የወንጌል እንቅስቃሴ የሚውል ድጋፍ።',
      en: 'Support for evangelism outreach teams, choir fellowships, and partner ministry sectors engaged in gospel expansion.',
    },
  },
  {
    id: 'exp-4',
    title: {
      am: '4. ለጽ/ቤት የውስጥ አስተዳደር ወጪዎች',
      en: '4. Internal Administrative Expenses',
    },
    detail: {
      am: 'የወንጌል አገልግሎት ክፍሉን ሥራ ለማስኬድ የሚያስፈልጉ የውስጥ አስተዳደራዊ ወጪዎች።',
      en: 'Operational and internal administrative costs necessary to run the Gospel Ministry department.',
    },
  },
];

export const THEOLOGICAL_FOUNDATION = {
  callingTitle: {
    am: 'የቤተክርስቲያን ጥሪና ዓላማ (ኤፌ 2፡8-10 እና ማቴ 16፡18-19)',
    en: 'The Calling & Mandate of the Church (Eph 2:8-10 & Matt 16:18-19)',
  },
  callingDescription: {
    am: 'ወንጌልን በ1ኛ ቆሮ 9፡23 መሠረት በጽናት ለማስፋፋት ቤተክርስቲያን በጸጋ ለመልካም ሥራ የተጠራችና የመንግሥተ ሰማያት መክፈቻ የተሰጣት የክርስቶስ አካል ናት።',
    en: 'Grounded in 1 Cor 9:23, the Church is saved by grace for good works (Eph 2:8-10) and entrusted with the keys of the Kingdom (Matt 16:18-19).',
  },
  messengerTitle: {
    am: 'የወንጌል መልዕክተኞችና ሚስዮናውያን ሥልጣን (የሐዋ 15፡22)',
    en: 'Evangelist, Believer, Messenger & Missionary Categories (Acts 15:22)',
  },
};

export interface LocalCommitteeRole {
  role: BilingualText;
  count: string;
  responsibility: BilingualText;
}

export const LOCAL_COMMITTEE_STRUCTURE: LocalCommitteeRole[] = [
  {
    role: { am: 'ሰብሳቢ (የሽማግሌ ተወካይ)', en: 'Chairperson (Elder Representative)' },
    count: '1',
    responsibility: {
      am: 'የአጥቢያው ሽማግሌዎች ጉባኤ ተወካይ ሆኖ የአጥቢያውን የወንጌል አገልግሎት ኮሚቴ ይመራል፤ ፈራሚ አባል ነው።',
      en: 'Represents the Church Elders Board, chairs the local Gospel Ministry Committee, and acts as account signatory.',
    },
  },
  {
    role: { am: 'ጸሐፊ (የወንጌላውያን ተወካይ)', en: 'Secretary (Evangelists Representative)' },
    count: '1',
    responsibility: {
      am: 'የወንጌላውያንን ተሳትፎና ሪፖርት ያስተባብራል፣ ቃለ ጉባኤ ይይዛል፤ ፈራሚ አባል ነው።',
      en: 'Represents local evangelists, coordinates field reports and minutes, and acts as account signatory.',
    },
  },
  {
    role: { am: 'ገንዘብ ያዥ (ከሸክም ካላቸው ምዕመናን)', en: 'Treasurer (Burdened Member)' },
    count: '1',
    responsibility: {
      am: 'ገቢና ወጪን በታማኝነት ይይዛል፤ ከሰብሳቢና ጸሐፊ/ሂሳብ ሹም ጋር በ3 ፊርማ የባንክ ሂሳብ ያንቀሳቅሳል።',
      en: 'Safeguards ministry funds and operates the 3-signatory church gospel mission bank account.',
    },
  },
  {
    role: { am: 'ሂሳብ ሹም (ከሸክም ካላቸው ምዕመናን)', en: 'Accountant (Burdened Member)' },
    count: '1',
    responsibility: {
      am: 'ደረሰኞችን፣ የ10% ድርሻዎችን እና ወርሃዊ የወጪ ሂሳብ መዝገቦችን በትክክል ይመዘግባል።',
      en: 'Maintains ledger accuracy, verifies 10% sector allocations, and prepares financial reports.',
    },
  },
  {
    role: {
      am: 'አነቃቂ / አስተባባሪ — ጸሎት፣ ወንጌል ሥርጭትና ስጦታ',
      en: 'Mobilizer — Prayer, Evangelism & Giving',
    },
    count: '1',
    responsibility: {
      am: 'ምዕመናንን በጸሎት፣ በወንጌል ሥርጭት እና በፋይናንስ ስጦታ በቋሚነት ያነሳሳል።',
      en: 'Mobilizes congregation members across prayer, evangelism outreach, and faithful gospel giving.',
    },
  },
];

export const OFFICIAL_FELLOWSHIP_DEPLOYMENTS: Record<string, OfficialFellowshipDeployment> = {
  'fel-mirab-abaya': {
    fellowshipId: 'fel-mirab-abaya',
    officialName: {
      am: 'የምዕራብ ዓባያ አጥቢያዎች ህብረት',
      en: 'Mirab Abaya Local Churches Fellowship',
    },
    local: 10,
    regional: 17,
    national: 26,
    international: 1,
    total: 54,
    genderBreakdown: {
      local: { male: 9, female: 1 },
      regional: { male: 17, female: 0 },
      national: { male: 26, female: 0 },
      international: { male: 1, female: 0 },
    },
    sent2016: {
      national: 3,
      regional: 5,
      local: 6,
      total: 14,
    },
    note: {
      am: 'በጾታ፦ ወንድ 53 (ወይም በሰንጠረዥ ድምር 54) እና ሴት 1 · ጠቅላላ 54 አገልጋዮች (በ2016 ዓ/ም 14 ተልከዋል)።',
      en: 'Official register: 10 Local (9M, 1F), 17 Regional (17M), 26 National (26M), 1 Missionary (1M) = 54 total; 14 sent in 2016 E.C.',
    },
  },
  'fel-arbaminch': {
    fellowshipId: 'fel-arbaminch',
    officialName: {
      am: 'የአርባ ምንጭና አከባቢዋ አጥቢያዎች ህብረት',
      en: 'Arba Minch & Surroundings Fellowship',
    },
    local: 12,
    regional: 20,
    national: 15,
    international: 0,
    total: 47,
    sent2016: {
      national: 3,
      regional: 3,
      local: 2,
      total: 8,
    },
  },
  'fel-daramalo': {
    fellowshipId: 'fel-daramalo',
    officialName: {
      am: 'የዳራ ማሎ አጥቢያዎች ህብረት',
      en: 'Dara Malo Local Churches Fellowship',
    },
    local: 1,
    regional: 8,
    national: 4,
    international: 0,
    total: 13,
    sent2016: {
      national: 4,
      regional: 2,
      local: 0,
      total: 6,
    },
  },
  'fel-gamo': {
    fellowshipId: 'fel-gamo',
    officialName: {
      am: 'የጋሞ አጥቢያዎች ህብረት',
      en: 'Gamo Local Churches Fellowship',
    },
    local: 0,
    regional: 1,
    national: 0,
    international: 0,
    total: 1,
    sent2016: {
      national: 0,
      regional: 0,
      local: 0,
      total: 0,
    },
    note: {
      am: 'በኦፊሴላዊ ድምር 1 ክልላዊ ወንጌላዊ የተመዘገበ።',
      en: 'Official roster lists 1 Regional evangelist (Total: 1).',
    },
  },
  'fel-boroda': {
    fellowshipId: 'fel-boroda',
    officialName: {
      am: 'የቦሮዳ አጥቢያዎች ህብረት',
      en: 'Boroda Local Churches Fellowship',
    },
    local: 1,
    regional: 4,
    national: 1,
    international: 0,
    total: 6,
    sent2016: {
      national: 1,
      regional: 0,
      local: 0,
      total: 1,
    },
    note: {
      am: 'በክልላዊ 4ቱ ላይ «በቀጠና መረጃ የሉም» የሚል ማስታወሻ ተመዝግቧል።',
      en: 'Note on the 4 regional evangelists: "Not yet recorded in Zone registry".',
    },
  },
  'fel-kamba-hanika': {
    fellowshipId: 'fel-kamba-hanika',
    officialName: {
      am: 'የካምባ ሐኒቃ አጥቢያዎች ህብረት',
      en: 'Kamba Hanika Local Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 1,
    international: 0,
    total: 1,
    sent2016: {
      national: 0,
      regional: 0,
      local: 0,
      total: 1,
    },
    note: {
      am: 'በ2016 ዓ/ም የተላኩ ጠቅላላ ድምር 1 ተመዝግቧል።',
      en: 'Recorded 2016 E.C. total sent count: 1.',
    },
  },
  'fel-sirba-anko': {
    fellowshipId: 'fel-sirba-anko',
    officialName: {
      am: 'የሶርባ አንኮ አጥቢያዎች ህብረት',
      en: 'Sirba Anko Local Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 0,
    international: 0,
    total: 0,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-boko-balta': {
    fellowshipId: 'fel-boko-balta',
    officialName: {
      am: 'የቦኮ ባልታ አጥቢያዎች ህብረት',
      en: 'Boko Balta Local Churches Fellowship',
    },
    local: 0,
    regional: 1,
    national: 0,
    international: 0,
    total: 1,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-tampi': {
    fellowshipId: 'fel-tampi',
    officialName: {
      am: 'የታምፒ አጥቢያዎች ህብረት',
      en: 'Tampi Local Churches Fellowship',
    },
    local: 2,
    regional: 0,
    national: 0,
    international: 0,
    total: 2,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-shele': {
    fellowshipId: 'fel-shele',
    officialName: {
      am: 'የሼሌ አጥቢያዎች ህብረት',
      en: 'Shele Local Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 0,
    international: 0,
    total: 0,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-ale': {
    fellowshipId: 'fel-ale',
    officialName: {
      am: 'የአሌ አጥቢያዎች ህብረት',
      en: 'Ale Local Churches Fellowship',
    },
    local: 0,
    regional: 3,
    national: 0,
    international: 0,
    total: 3,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
    note: {
      am: 'ከማርታ ጋርዳ ጋር በሪፖርቱ ላይ ክልላዊ 3 (ድምር 3) ተብሎ ተጠቅሷል።',
      en: 'Listed jointly with Marta Garda in the official summary (Regional: 3, Total: 3).',
    },
  },
  'fel-garda-marta': {
    fellowshipId: 'fel-garda-marta',
    officialName: {
      am: 'የማርታ ጋርዳ አጥቢያዎች ህብረት',
      en: 'Marta Garda Local Churches Fellowship',
    },
    local: 0,
    regional: 3,
    national: 0,
    international: 0,
    total: 3,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
    note: {
      am: 'ከአሌ አጥቢያዎች ህብረት ጋር ክልላዊ 3 (ድምር 3) ተብሎ ተጠቅሷል።',
      en: 'Listed jointly with Ale Fellowship in the official summary (Regional: 3, Total: 3).',
    },
  },
  'fel-bonke': {
    fellowshipId: 'fel-bonke',
    officialName: {
      am: 'የቦንኬ አጥቢያዎች ህብረት',
      en: 'Bonke Local Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 0,
    international: 0,
    total: 0,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-ezo': {
    fellowshipId: 'fel-ezo',
    officialName: {
      am: 'የኤዞ ታዳጊ አጥቢያዎች ህብረት',
      en: 'Ezo Emerging Churches Fellowship',
    },
    designation: {
      am: 'ታዳጊ አጥቢያዎች ህብረት',
      en: 'Emerging Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 0,
    international: 0,
    total: 0,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-digdo': {
    fellowshipId: 'fel-digdo',
    officialName: {
      am: 'የድግዶ ታዳጊ አጥቢያዎች ህብረት',
      en: 'Digdo Emerging Churches Fellowship',
    },
    designation: {
      am: 'ታዳጊ አጥቢያዎች ህብረት',
      en: 'Emerging Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 0,
    international: 0,
    total: 0,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
  'fel-shochora': {
    fellowshipId: 'fel-shochora',
    officialName: {
      am: 'የሾጮራ ታዳጊ አጥቢያዎች ህብረት',
      en: 'Shochora Emerging Churches Fellowship',
    },
    designation: {
      am: 'ታዳጊ አጥቢያዎች ህብረት',
      en: 'Emerging Churches Fellowship',
    },
    local: 0,
    regional: 0,
    national: 0,
    international: 0,
    total: 0,
    sent2016: { national: 0, regional: 0, local: 0, total: 0 },
  },
};
