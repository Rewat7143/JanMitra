import type { ScamResult } from './types';

// ============================================================
// JanMitra AI — Cyber Safety Expert: Scam Detection Engine
// ============================================================
// Analyzes messages, SMS, WhatsApp forwards, emails, and URLs
// to detect potential scams targeting Indian citizens.

interface DetectionRule {
  name: string;
  weight: number;
  patterns: RegExp[];
  indicator: { en: string; hi: string; te: string };
}

const DETECTION_RULES: DetectionRule[] = [
  // 1. OTP / Banking Fraud
  {
    name: 'otp_banking',
    weight: 25,
    patterns: [
      /\bOTP\b/i,
      /\bCVV\b/i,
      /\bATM\s*pin/i,
      /\bbank\s*account/i,
      /\bverify\s*(your)?\s*account/i,
      /\baccount\s*(has\s*been\s*)?(suspended|blocked|frozen|locked|deactivated)/i,
      /\bupdate\s*(your)?\s*KYC/i,
      /\bKYC\s*(verification|update|expired|pending)/i,
      /\bdebit\s*card/i,
      /\bcredit\s*card\s*(number|details)/i,
      /\bnet\s*banking/i,
      /\bmobile\s*banking/i,
      /\bPAN\s*(card)?\s*(number|details|link)/i,
      /\bAadhaar\s*(number|details|link|update)/i,
      /\bunauthori[sz]ed\s*transaction/i,
      /\bsuspicious\s*activity/i,
      /\byour\s*account\s*will\s*be/i,
    ],
    indicator: {
      en: 'Banking/OTP fraud patterns detected — legitimate banks never ask for OTP, CVV, or PIN via messages',
      hi: 'बैंकिंग/OTP धोखाधड़ी के पैटर्न पाए गए — असली बैंक कभी मैसेज से OTP, CVV या PIN नहीं मांगते',
      te: 'బ్యాంకింగ్/OTP మోసం నమూనాలు కనుగొనబడ్డాయి — నిజమైన బ్యాంకులు సందేశాల ద్వారా OTP, CVV లేదా PIN అడగవు',
    },
  },
  // 2. Lottery / Prize Scams
  {
    name: 'lottery_prize',
    weight: 20,
    patterns: [
      /\byou\s*(have\s*)?(won|win)/i,
      /\bcongratulations?\b/i,
      /\blotter(y|ies)\b/i,
      /\blucky\s*winner/i,
      /\bclaim\s*(your)?\s*prize/i,
      /\bselected\s*(as\s*)?(a\s*)?winner/i,
      /\bprize\s*money/i,
      /\bjackpot\b/i,
      /\breward\s*(of|worth)\s*₹/i,
      /\breward\s*(of|worth)\s*Rs\.?\s*\d/i,
      /\bfree\s*gift/i,
      /\bcash\s*prize/i,
      /\bbumper\s*offer/i,
      /\bcrore\s*(rupees)?\s*(prize|won|win)/i,
      /\blakh\s*(rupees)?\s*(prize|won|win)/i,
    ],
    indicator: {
      en: 'Lottery/prize scam language detected — you cannot win a lottery you never entered',
      hi: 'लॉटरी/इनाम धोखाधड़ी भाषा पाई गई — आप वो लॉटरी नहीं जीत सकते जिसमें आपने भाग नहीं लिया',
      te: 'లాటరీ/బహుమతి మోసం భాష కనుగొనబడింది — మీరు పాల్గొనని లాటరీ గెలవడం సాధ్యం కాదు',
    },
  },
  // 3. Urgency / Pressure Language
  {
    name: 'urgency',
    weight: 15,
    patterns: [
      /\bimmediately\b/i,
      /\burgent(ly)?\b/i,
      /\bwithin\s*(24|48|12)\s*hours?\b/i,
      /\blast\s*chance\b/i,
      /\bexpir(ing|ed|es)\s*(today|soon|now)/i,
      /\bact\s*now\b/i,
      /\bdo\s*it\s*now\b/i,
      /\bhurry\b/i,
      /\blimited\s*(time|period|offer)/i,
      /\bdon'?t\s*delay/i,
      /\bbefore\s*it'?s?\s*too\s*late/i,
      /\btime\s*(is\s*)?running\s*out/i,
      /\bfinal\s*(notice|warning|reminder)/i,
      /\bresponse\s*required\s*immediately/i,
      /\bfailing\s*which/i,
    ],
    indicator: {
      en: 'High-pressure urgency tactics detected — scammers create false urgency to prevent you from thinking clearly',
      hi: 'जल्दबाज़ी की रणनीति पाई गई — धोखेबाज़ झूठी जल्दबाज़ी बनाते हैं ताकि आप सोच न सकें',
      te: 'అత్యవసర ఒత్తిడి వ్యూహాలు కనుగొనబడ్డాయి — మోసగాళ్ళు మిమ్మల్ని ఆలోచించకుండా చేయడానికి తప్పుడు అత్యవసరం సృష్టిస్తారు',
    },
  },
  // 4. Money Requests
  {
    name: 'money_request',
    weight: 20,
    patterns: [
      /\bsend\s*money/i,
      /\btransfer\s*(money|amount|funds|₹|Rs)/i,
      /\bpay\s*(now|immediately|today)/i,
      /\bprocessing\s*fee/i,
      /\bregistration\s*fee/i,
      /\badvance\s*payment/i,
      /\bservice\s*charge/i,
      /\btax\s*(payment|fee|charge)/i,
      /\brefundable\s*deposit/i,
      /\btoken\s*(amount|money)/i,
      /[a-zA-Z0-9._-]+@[a-z]{3,}/i, // UPI ID pattern
      /\bUPI\b/i,
      /\bGoogle\s*Pay/i,
      /\bPhonePe/i,
      /\bPaytm/i,
      /\bBHIM\b/i,
      /\bsend\s*₹/i,
      /\bpay\s*₹/i,
      /\bRs\.?\s*\d+.*\s*(transfer|send|pay)/i,
    ],
    indicator: {
      en: 'Money request patterns detected — never send money to unknown people or for claiming prizes',
      hi: 'पैसे मांगने के पैटर्न पाए गए — अज्ञात लोगों को या इनाम के लिए कभी पैसे न भेजें',
      te: 'డబ్బు అభ్యర్థన నమూనాలు కనుగొనబడ్డాయి — తెలియని వ్యక్తులకు లేదా బహుమతుల కోసం ఎప్పుడూ డబ్బు పంపకండి',
    },
  },
  // 5. Suspicious URLs
  {
    name: 'suspicious_url',
    weight: 15,
    patterns: [
      /bit\.ly\//i,
      /tinyurl\.com/i,
      /t\.co\//i,
      /goo\.gl\//i,
      /short\.link/i,
      /rb\.gy\//i,
      /is\.gd\//i,
      /cutt\.ly/i,
      /https?:\/\/[^\s]*gov[^\s]*\.(com|net|org|xyz|top|info|click|online)/i,
      /https?:\/\/[^\s]*sbi[^\s]*\.(com|net|org|xyz|top)/i,
      /https?:\/\/[^\s]*bank[^\s]*\.(xyz|top|info|click|online)/i,
      /https?:\/\/[a-z0-9]+\.[a-z0-9]+\.[a-z0-9]+\.[a-z0-9]+\.[a-z]+/i, // excessive subdomains
      /https?:\/\/\d+\.\d+\.\d+\.\d+/i, // IP address URL
      /click\s*(here|this\s*link|below)/i,
      /https?:\/\/[^\s]*(login|verify|secure|update)[^\s]*\.(xyz|top|info|click)/i,
    ],
    indicator: {
      en: 'Suspicious URL/link detected — shortened or fake URLs are commonly used in phishing attacks',
      hi: 'संदिग्ध URL/लिंक पाया गया — छोटे या नकली URL आमतौर पर फिशिंग हमलों में इस्तेमाल होते हैं',
      te: 'అనుమానాస్పద URL/లింక్ కనుగొనబడింది — చిన్న లేదా నకిలీ URLలు సాధారణంగా ఫిషింగ్ దాడులలో ఉపయోగించబడతాయి',
    },
  },
  // 6. Government / Authority Impersonation
  {
    name: 'impersonation',
    weight: 15,
    patterns: [
      /\bRBI\b/,
      /\bReserve\s*Bank/i,
      /\bIncome\s*Tax\s*(Department|dept|notice|refund)/i,
      /\bIT\s*Department/i,
      /\bSBI\s*(bank)?\s*(notice|alert|security)/i,
      /\bTRAI\b/,
      /\bTelecom\s*(Authority|Regulatory)/i,
      /\bCBI\b/,
      /\bcustoms?\s*(department|notice|clearance)/i,
      /\bcourt\s*(notice|order|summon)/i,
      /\bpolice\s*(complaint|notice|case)/i,
      /\bFIR\s*(filed|registered|number)/i,
      /\bgovernment\s*(officer|official|department)/i,
      /\bminister\s*(office|secretary)/i,
      /\bref(erence)?\s*(no|number|id)\s*[:.]?\s*[A-Z0-9]{6,}/i,
      /\bcase\s*(number|no|id)\s*[:.]?\s*[A-Z0-9]{5,}/i,
      /\blegal\s*(action|notice|proceeding)/i,
      /\barrest\s*warrant/i,
    ],
    indicator: {
      en: 'Government/authority impersonation detected — real government agencies never contact you via SMS or WhatsApp for sensitive matters',
      hi: 'सरकारी प्राधिकरण का रूप धारण पाया गया — असली सरकारी एजेंसियां कभी SMS या WhatsApp से संवेदनशील मामलों में संपर्क नहीं करतीं',
      te: 'ప్రభుత్వ/అధికార వ్యక్తీకరణ కనుగొనబడింది — నిజమైన ప్రభుత్వ సంస్థలు సున్నితమైన విషయాలకు SMS లేదా WhatsApp ద్వారా సంప్రదించవు',
    },
  },
  // 7. Hindi Scam Patterns
  {
    name: 'hindi_patterns',
    weight: 10,
    patterns: [
      /aapka\s*(account|khata)\s*(band|block|suspend)/i,
      /KYC\s*(update|verify)\s*kar(ein|o|en)/i,
      /paisa\s*(bhej|transfer)/i,
      /jaldi\s*(karo|karein|kar\s*do)/i,
      /abhi\s*(turant|fauran)/i,
      /aapne\s*(jeeta|jeet\s*liya)/i,
      /inaam\s*(hasil|prapt|claim)/i,
      /\bOTP\s*(batao|bhejo|do|dijiye)/i,
      /\blink\s*par\s*click\s*kar/i,
      /\bfarzee\b/i,
      /\bnakli\b/i,
      /बैंक.*बंद/,
      /खाता.*ब्लॉक/,
      /अभी.*भेजें/,
      /तुरंत.*करें/,
      /OTP.*बताएं/,
      /इनाम.*जीत/,
      /लॉटरी.*जीत/,
    ],
    indicator: {
      en: 'Hindi language scam patterns detected — common phrases used in scams targeting Hindi speakers',
      hi: 'हिंदी भाषा के स्कैम पैटर्न पाए गए — हिंदी बोलने वालों को निशाना बनाने वाले आम वाक्यांश',
      te: 'హిందీ భాషా మోసం నమూనాలు కనుగొనబడ్డాయి — హిందీ మాట్లాడేవారిని లక్ష్యంగా చేసుకునే సాధారణ పదాలు',
    },
  },
  // 8. Personal Information Requests
  {
    name: 'personal_info',
    weight: 12,
    patterns: [
      /\bshare\s*(your)?\s*(personal|bank|account)\s*(details|information|info)/i,
      /\bprovide\s*(your)?\s*(Aadhaar|PAN|passport|bank)\s*(number|details|card)/i,
      /\benter\s*(your)?\s*(password|pin|OTP|CVV)/i,
      /\bverify\s*(your)?\s*(identity|details|information)/i,
      /\bconfirm\s*(your)?\s*(account|identity|details)/i,
      /\bfill\s*(in|out)?\s*(this|the)?\s*(form|details)/i,
      /\bdate\s*of\s*birth/i,
      /\bmother'?s?\s*maiden\s*name/i,
    ],
    indicator: {
      en: 'Request for personal information detected — never share sensitive details through messages',
      hi: 'व्यक्तिगत जानकारी की मांग पाई गई — मैसेज के ज़रिए कभी संवेदनशील जानकारी साझा न करें',
      te: 'వ్యక్తిగత సమాచార అభ్యర్థన కనుగొనబడింది — సందేశాల ద్వారా సున్నితమైన వివరాలను ఎప్పుడూ పంచుకోకండి',
    },
  },
  // 9. Job / Employment Scams
  {
    name: 'job_scam',
    weight: 10,
    patterns: [
      /\bwork\s*from\s*home\b/i,
      /\bearn\s*₹?\s*\d+.*\s*(daily|per\s*day|per\s*hour)/i,
      /\beasy\s*money/i,
      /\bno\s*(experience|qualification)\s*(needed|required)/i,
      /\bguaranteed\s*(income|salary|job)/i,
      /\bpart\s*time\s*job.*₹/i,
      /\bdata\s*entry\s*job/i,
      /\bonline\s*job.*\d+\s*(lakh|thousand|k)\b/i,
      /\bjoin\s*(our)?\s*(telegram|whatsapp)\s*(group|channel)/i,
    ],
    indicator: {
      en: 'Job/employment scam indicators found — legitimate jobs don\'t promise unrealistic earnings',
      hi: 'नौकरी धोखाधड़ी के संकेत मिले — असली नौकरियां अवास्तविक कमाई का वादा नहीं करतीं',
      te: 'ఉద్యోగ మోసం సూచికలు కనుగొనబడ్డాయి — నిజమైన ఉద్యోగాలు అసాధారణ ఆదాయాన్ని వాగ్దానం చేయవు',
    },
  },
  // 10. Investment / Crypto Scams
  {
    name: 'investment_scam',
    weight: 12,
    patterns: [
      /\bguaranteed\s*returns?\b/i,
      /\bdouble\s*(your)?\s*(money|investment)/i,
      /\b(100|200|300|500)%\s*returns?/i,
      /\bcrypto\s*(investment|trading|opportunity)/i,
      /\bbitcoin\s*(investment|trading|opportunity)/i,
      /\binvest\s*₹?\s*\d+.*\s*get\s*₹?\s*\d+/i,
      /\bMLM\b/i,
      /\bmulti\s*level\s*marketing/i,
      /\bponzi\b/i,
      /\brisk\s*free\s*(investment|returns)/i,
    ],
    indicator: {
      en: 'Investment/financial scam patterns detected — no legitimate investment guarantees fixed high returns',
      hi: 'निवेश/वित्तीय धोखाधड़ी पैटर्न पाए गए — कोई भी वैध निवेश निश्चित उच्च रिटर्न की गारंटी नहीं देता',
      te: 'పెట్టుబడి/ఆర్థిక మోసం నమూనాలు కనుగొనబడ్డాయి — ఏ చట్టబద్ధమైన పెట్టుబడి అధిక రాబడిని హామీ ఇవ్వదు',
    },
  },
];

// Safety recommendations pool
const RECOMMENDATIONS = {
  general: [
    {
      en: 'Do not click on any links in this message',
      hi: 'इस मैसेज में किसी भी लिंक पर क्लिक न करें',
      te: 'ఈ సందేశంలోని ఏ లింక్‌పైనా క్లిక్ చేయకండి',
    },
    {
      en: 'Do not share personal information, OTP, or banking details with anyone',
      hi: 'किसी को भी व्यक्तिगत जानकारी, OTP या बैंकिंग विवरण साझा न करें',
      te: 'ఎవరికీ వ్యక్తిగత సమాచారం, OTP లేదా బ్యాంకింగ్ వివరాలు పంచుకోకండి',
    },
    {
      en: 'Report this message to the Cyber Crime Helpline: 1930',
      hi: 'इस मैसेज की शिकायत साइबर क्राइम हेल्पलाइन: 1930 पर करें',
      te: 'ఈ సందేశాన్ని సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930కు రిపోర్ట్ చేయండి',
    },
    {
      en: 'Block and report the sender immediately',
      hi: 'भेजने वाले को तुरंत ब्लॉक करें और रिपोर्ट करें',
      te: 'పంపినవారిని వెంటనే బ్లాక్ చేసి రిపోర్ట్ చేయండి',
    },
  ],
  banking: [
    {
      en: 'Contact your bank directly using the number on the back of your card — never use numbers from messages',
      hi: 'अपने कार्ड के पीछे के नंबर से सीधे बैंक से संपर्क करें — मैसेज के नंबर का उपयोग न करें',
      te: 'మీ కార్డు వెనుక ఉన్న నంబర్ ద్వారా నేరుగా మీ బ్యాంకును సంప్రదించండి — సందేశాలలోని నంబర్లను ఉపయోగించకండి',
    },
  ],
  url: [
    {
      en: 'Always verify government websites end with .gov.in or .nic.in',
      hi: 'हमेशा सुनिश्चित करें कि सरकारी वेबसाइट .gov.in या .nic.in पर समाप्त हो',
      te: 'ప్రభుత్వ వెబ్‌సైట్లు ఎల్లప్పుడూ .gov.in లేదా .nic.in తో ముగుస్తాయని నిర్ధారించుకోండి',
    },
  ],
  money: [
    {
      en: 'Never pay money upfront to receive a prize, lottery, or government benefit',
      hi: 'इनाम, लॉटरी या सरकारी लाभ पाने के लिए कभी पहले पैसे न दें',
      te: 'బహుమతి, లాటరీ లేదా ప్రభుత్వ ప్రయోజనం పొందడానికి ముందుగా ఎప్పుడూ డబ్బు చెల్లించకండి',
    },
  ],
  safe: [
    {
      en: 'This message appears to be safe, but always stay cautious with unknown senders',
      hi: 'यह मैसेज सुरक्षित लगता है, लेकिन अज्ञात भेजने वालों से हमेशा सावधान रहें',
      te: 'ఈ సందేశం సురక్షితంగా కనిపిస్తోంది, కానీ తెలియని పంపినవారి విషయంలో ఎల్లప్పుడూ జాగ్రత్తగా ఉండండి',
    },
    {
      en: 'If in doubt, verify directly with the organization through their official channels',
      hi: 'संदेह होने पर, संगठन से उनके आधिकारिक चैनलों से सीधे सत्यापित करें',
      te: 'సందేహం ఉంటే, సంస్థ యొక్క అధికారిక ఛానెల్ల ద్వారా నేరుగా ధృవీకరించండి',
    },
  ],
};

export function analyzeScam(message: string): ScamResult {
  if (!message || message.trim().length === 0) {
    return {
      score: 0,
      riskLevel: 'safe',
      indicators: [],
      recommendations: RECOMMENDATIONS.safe,
    };
  }

  const text = message.trim();
  let totalScore = 0;
  const matchedIndicators: { en: string; hi: string; te: string }[] = [];
  const matchedCategories = new Set<string>();

  // Run each detection rule
  for (const rule of DETECTION_RULES) {
    let ruleMatches = 0;

    for (const pattern of rule.patterns) {
      if (pattern.test(text)) {
        ruleMatches++;
      }
    }

    if (ruleMatches > 0) {
      // Scale contribution: more matches = higher fraction of weight
      const matchFraction = Math.min(ruleMatches / 3, 1); // cap at 3 matches = full weight
      const contribution = rule.weight * (0.5 + 0.5 * matchFraction); // at least 50% weight if any match
      totalScore += contribution;
      matchedIndicators.push(rule.indicator);
      matchedCategories.add(rule.name);
    }
  }

  // Bonus: multiple categories compound the risk
  if (matchedCategories.size >= 3) {
    totalScore += 10;
  }
  if (matchedCategories.size >= 5) {
    totalScore += 10;
  }

  // Message length penalty: very short messages are less likely to be complex scams
  if (text.length < 20 && totalScore > 0) {
    totalScore = Math.max(totalScore * 0.6, 15);
  }

  // Normalize to 0-100
  const score = Math.min(Math.round(totalScore), 100);

  // Determine risk level
  let riskLevel: 'safe' | 'suspicious' | 'dangerous';
  if (score <= 30) {
    riskLevel = 'safe';
  } else if (score <= 60) {
    riskLevel = 'suspicious';
  } else {
    riskLevel = 'dangerous';
  }

  // Build recommendations
  const recommendations: { en: string; hi: string; te: string }[] = [];

  if (riskLevel === 'safe') {
    recommendations.push(...RECOMMENDATIONS.safe);
  } else {
    recommendations.push(...RECOMMENDATIONS.general);

    if (matchedCategories.has('otp_banking') || matchedCategories.has('personal_info')) {
      recommendations.push(...RECOMMENDATIONS.banking);
    }
    if (matchedCategories.has('suspicious_url')) {
      recommendations.push(...RECOMMENDATIONS.url);
    }
    if (matchedCategories.has('lottery_prize') || matchedCategories.has('money_request')) {
      recommendations.push(...RECOMMENDATIONS.money);
    }
  }

  return {
    score,
    riskLevel,
    indicators: matchedIndicators,
    recommendations,
  };
}
