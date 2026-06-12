import type { Scheme, EligibilityProfile, EligibilityMatch } from './types';

// ============================================================
// JanMitra AI — Eligibility Checker Engine
// ============================================================
// Analyzes a user's full profile against available schemes
// and returns scored matches with explanations.

interface MatchContext {
  totalCriteria: number;
  matchedCriteria: number;
  reasons: { en: string; hi: string; te: string }[];
}

function checkAge(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  const e = scheme.eligibility;
  if (e.minAge === undefined && e.maxAge === undefined) return;

  ctx.totalCriteria++;
  const ageOk =
    (e.minAge === undefined || profile.age >= e.minAge) &&
    (e.maxAge === undefined || profile.age <= e.maxAge);

  if (ageOk) {
    ctx.matchedCriteria++;
    const range =
      e.minAge && e.maxAge
        ? `${e.minAge}-${e.maxAge}`
        : e.minAge
        ? `${e.minAge}+`
        : `≤${e.maxAge}`;
    ctx.reasons.push({
      en: `Your age (${profile.age}) falls within the eligible range (${range})`,
      hi: `आपकी आयु (${profile.age}) पात्रता सीमा (${range}) के भीतर है`,
      te: `మీ వయస్సు (${profile.age}) అర్హత పరిధిలో (${range}) ఉంది`,
    });
  }
}

function checkGender(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  const e = scheme.eligibility;
  if (!e.gender || e.gender === 'all') return;

  ctx.totalCriteria++;
  const genderMap: Record<string, string> = { male: 'male', female: 'female', other: 'other' };
  if (genderMap[profile.gender] === e.gender) {
    ctx.matchedCriteria++;
    ctx.reasons.push({
      en: `This scheme is specifically for ${e.gender} applicants`,
      hi: `यह योजना विशेष रूप से ${e.gender === 'female' ? 'महिला' : 'पुरुष'} आवेदकों के लिए है`,
      te: `ఈ పథకం ప్రత్యేకంగా ${e.gender === 'female' ? 'మహిళా' : 'పురుష'} దరఖాస్తుదారుల కోసం`,
    });
  }
}

function checkIncome(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  const e = scheme.eligibility;
  if (e.maxIncome === undefined) return;

  ctx.totalCriteria++;
  if (profile.income <= e.maxIncome) {
    ctx.matchedCriteria++;
    const inLakh = (e.maxIncome / 100000).toFixed(1);
    ctx.reasons.push({
      en: `Your annual income (₹${(profile.income / 100000).toFixed(1)}L) is within the income limit (₹${inLakh}L)`,
      hi: `आपकी वार्षिक आय (₹${(profile.income / 100000).toFixed(1)}L) आय सीमा (₹${inLakh}L) के भीतर है`,
      te: `మీ వార్షిక ఆదాయం (₹${(profile.income / 100000).toFixed(1)}L) ఆదాయ పరిమితి (₹${inLakh}L) లోపల ఉంది`,
    });
  }
}

function checkState(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  const e = scheme.eligibility;
  if (!e.states || e.states.length === 0) {
    // Available in all states — bonus
    ctx.reasons.push({
      en: 'This is a central government scheme available in all states',
      hi: 'यह सभी राज्यों में उपलब्ध केंद्र सरकार की योजना है',
      te: 'ఇది అన్ని రాష్ట్రాలలో అందుబాటులో ఉన్న కేంద్ర ప్రభుత్వ పథకం',
    });
    return;
  }

  ctx.totalCriteria++;
  if (e.states.includes(profile.state)) {
    ctx.matchedCriteria++;
    ctx.reasons.push({
      en: `This scheme is available in your state (${profile.state})`,
      hi: `यह योजना आपके राज्य (${profile.state}) में उपलब्ध है`,
      te: `ఈ పథకం మీ రాష్ట్రంలో (${profile.state}) అందుబాటులో ఉంది`,
    });
  }
}

function checkOccupation(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  const e = scheme.eligibility;
  if (!e.occupations || e.occupations.length === 0) return;

  ctx.totalCriteria++;
  const profileOcc = profile.student ? 'student' : profile.occupation;
  if (e.occupations.includes(profileOcc)) {
    ctx.matchedCriteria++;
    ctx.reasons.push({
      en: `Your occupation (${profileOcc}) matches the scheme requirements`,
      hi: `आपका व्यवसाय (${profileOcc}) योजना की आवश्यकताओं से मेल खाता है`,
      te: `మీ వృత్తి (${profileOcc}) పథకం అవసరాలతో సరిపోలుతుంది`,
    });
  }
}

function checkCategory(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  // Schemes like Stand Up India are specifically for SC/ST
  const id = scheme.id.toLowerCase();
  if (
    (id.includes('stand-up') || id.includes('standup')) &&
    (profile.category === 'sc' || profile.category === 'st')
  ) {
    ctx.reasons.push({
      en: `Priority for ${profile.category.toUpperCase()} category applicants`,
      hi: `${profile.category.toUpperCase()} श्रेणी के आवेदकों के लिए प्राथमिकता`,
      te: `${profile.category.toUpperCase()} వర్గ దరఖాస్తుదారులకు ప్రాధాన్యత`,
    });
  }
}

function checkDisability(profile: EligibilityProfile, _scheme: Scheme, ctx: MatchContext) {
  if (profile.disability) {
    ctx.reasons.push({
      en: 'Persons with disabilities may receive additional benefits or priority',
      hi: 'विकलांग व्यक्तियों को अतिरिक्त लाभ या प्राथमिकता मिल सकती है',
      te: 'వికలాంగ వ్యక్తులకు అదనపు ప్రయోజనాలు లేదా ప్రాధాన్యత లభించవచ్చు',
    });
  }
}

function checkStudent(profile: EligibilityProfile, scheme: Scheme, ctx: MatchContext) {
  if (profile.student && scheme.category === 'education') {
    ctx.reasons.push({
      en: 'As a student, you are well-suited for this education scheme',
      hi: 'एक छात्र के रूप में, आप इस शिक्षा योजना के लिए उपयुक्त हैं',
      te: 'విద్యార్థిగా, ఈ విద్యా పథకానికి మీరు బాగా సరిపోతారు',
    });
  }
}

export function checkEligibility(
  profile: EligibilityProfile,
  allSchemes: Scheme[]
): EligibilityMatch[] {
  const matches: EligibilityMatch[] = [];

  for (const scheme of allSchemes) {
    const ctx: MatchContext = {
      totalCriteria: 0,
      matchedCriteria: 0,
      reasons: [],
    };

    checkAge(profile, scheme, ctx);
    checkGender(profile, scheme, ctx);
    checkIncome(profile, scheme, ctx);
    checkState(profile, scheme, ctx);
    checkOccupation(profile, scheme, ctx);
    checkCategory(profile, scheme, ctx);
    checkDisability(profile, scheme, ctx);
    checkStudent(profile, scheme, ctx);

    // Calculate match percentage
    let matchPercent: number;
    if (ctx.totalCriteria === 0) {
      // Scheme has no restrictive criteria — open to all
      matchPercent = ctx.reasons.length > 0 ? 85 : 70;
    } else if (ctx.matchedCriteria === ctx.totalCriteria) {
      // All hard criteria matched
      const bonusReasons = ctx.reasons.length - ctx.matchedCriteria;
      matchPercent = Math.min(90 + bonusReasons * 2, 100);
    } else {
      // Some criteria didn't match → skip this scheme
      continue;
    }

    // Boost for exact category matches
    if (
      (scheme.category === 'women' && profile.gender === 'female') ||
      (scheme.category === 'education' && profile.student) ||
      (scheme.category === 'agriculture' && profile.occupation === 'farmer')
    ) {
      matchPercent = Math.min(matchPercent + 5, 100);
    }

    matches.push({
      scheme,
      matchPercent,
      reasons: ctx.reasons,
    });
  }

  // Sort by match percentage descending
  matches.sort((a, b) => b.matchPercent - a.matchPercent);
  return matches;
}
