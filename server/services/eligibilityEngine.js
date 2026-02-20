
/**
 * WelfareXplain Eligibility Engine
 * Compares user profile against scheme criteria with explainable trace.
 */

const getTranslation = (lang, key, params = {}) => {
  const translations = {
    en: {
      pass: "PASS",
      fail: "FAIL",
      state_residency: "State Residency",
      state_pass: "User is from {state}",
      state_fail: "This scheme is only for residents of {state}.",
      occupation_match: "Occupation Match",
      occupation_pass: "User is {occupation}",
      occupation_fail: "Scheme is for {required}, but you are a {user}.",
      age_req: "Age Requirement",
      age_min_fail: "Minimum age is {min}, but you are {age}.",
      age_max_fail: "Maximum age is {max}, but you are {age}.",
      age_pass: "Age {age} is within range.",
      gender_match: "Gender Match",
      gender_pass: "User is {gender}",
      gender_fail: "Scheme is for {gender}s only.",
      land_limit: "Landholding Limit",
      land_pass: "Land {land} ha <= {max} ha",
      land_fail: "Landholding must be less than {max} ha, but you own {land} ha.",
      income_limit: "Income Limit",
      income_pass: "Income ₹{income} <= ₹{max}",
      income_fail: "Income must be below ₹{max}, but yours is ₹{income}.",
      bpl_status: "Poverty Line Status",
      bpl_pass: "User is in BPL category",
      bpl_fail: "This scheme is only for Below Poverty Line (BPL) households."
    },
    ta: {
      pass: "தேர்ச்சி",
      fail: "தோல்வி",
      state_residency: "மாநில குடியிருப்பு",
      state_pass: "பயனர் {state} மாநிலத்தைச் சேர்ந்தவர்",
      state_fail: "இந்த திட்டம் {state} குடியிருப்பாளர்களுக்கு மட்டுமே.",
      occupation_match: "தொழில் பொருத்தம்",
      occupation_pass: "பயனர் {occupation}",
      occupation_fail: "திட்டம் {required} க்கானது, ஆனால் நீங்கள் {user}.",
      age_req: "வயது தேவை",
      age_min_fail: "குறைந்தபட்ச வயது {min}, ஆனால் நீங்கள் {age}.",
      age_max_fail: "அதிகபட்ச வயது {max}, ஆனால் நீங்கள் {age}.",
      age_pass: "வயது {age} வரம்பிற்குள் உள்ளது.",
      gender_match: "பாலின பொருத்தம்",
      gender_pass: "பயனர் {gender}",
      gender_fail: "திட்டம் {gender} களுக்கு மட்டுமே.",
      land_limit: "நில உரிமை வரம்பு",
      land_pass: "நிலம் {land} ஹெக்டேர் <= {max} ஹெக்டேர்",
      land_fail: "நில உரிமை {max} ஹெக்டேருக்கும் குறைவாக இருக்க வேண்டும், ஆனால் உங்களிடம் {land} ஹெக்டேர் உள்ளது.",
      income_limit: "வருமான வரம்பு",
      income_pass: "வருமானம் ₹{income} <= ₹{max}",
      income_fail: "வருமானம் ₹{max} க்கும் குறைவாக இருக்க வேண்டும், ஆனால் உங்களுடையது ₹{income}.",
      bpl_status: "வறுமைக்கோடு நிலை",
      bpl_pass: "பயனர் வறுமைக்கோட்டிற்கு கீழ் உள்ள பிரிவில் உள்ளார்",
      bpl_fail: "இந்த திட்டம் வறுமைக்கோட்டிற்கு கீழ் உள்ள (BPL) குடும்பங்களுக்கு மட்டுமே."
    },
    hi: {
      pass: "सफल",
      fail: "असफल",
      state_residency: "राज्य निवास",
      state_pass: "उपयोगकर्ता {state} से है",
      state_fail: "यह योजना केवल {state} के निवासियों के लिए है।",
      occupation_match: "व्यवसाय मिलान",
      occupation_pass: "उपयोगकर्ता {occupation} है",
      occupation_fail: "योजना {required} के लिए है, लेकिन आप {user} हैं।",
      age_req: "आयु आवश्यकता",
      age_min_fail: "न्यूनतम आयु {min} है, लेकिन आपकी आयु {age} है।",
      age_max_fail: "अधिकतम आयु {max} है, लेकिन आपकी आयु {age} है।",
      age_pass: "आयु {age} सीमा के भीतर है।",
      gender_match: "लिंग मिलान",
      gender_pass: "उपयोगकर्ता {gender} है",
      gender_fail: "योजना केवल {gender} के लिए है।",
      land_limit: "भूमि जोत सीमा",
      land_pass: "भूमि {land} हेक्टेअर <= {max} हेक्टेअर",
      land_fail: "भूमि जोत {max} हेक्टेअर से कम होनी चाहिए, लेकिन आपके पास {land} हेक्टेअर है।",
      income_limit: "आय सीमा",
      income_pass: "आय ₹{income} <= ₹{max}",
      income_fail: "आय ₹{max} से कम होनी चाहिए, लेकिन आपकी ₹{income} है।",
      bpl_status: "गरीबी रेखा स्थिति",
      bpl_pass: "उपयोगकर्ता BPL श्रेणी में है",
      bpl_fail: "यह योजना केवल गरीबी रेखा से नीचे (BPL) परिवारों के लिए है।"
    },
    te: {
      pass: "పాస్",
      fail: "విఫలం",
      state_residency: "రాష్ట్ర నివాసం",
      state_pass: "వినియోగదారు {state} నుండి వచ్చారు",
      state_fail: "ఈ పథకం {state} నివాసితులకు మాత్రమే.",
      occupation_match: "వృత్తి సరిపోలిక",
      occupation_pass: "వినియోగదారు {occupation}",
      occupation_fail: "పథకం {required} కోసం, కానీ మీరు {user}.",
      age_req: "వయస్సు అవసరం",
      age_min_fail: "కనీస వయస్సు {min}, కానీ మీరు {age}.",
      age_max_fail: "గరిష్ట వయస్సు {max}, కానీ మీరు {age}.",
      age_pass: "వయస్సు {age} పరిధిలో ఉంది.",
      gender_match: "లింగ సరిపోలిక",
      gender_pass: "వినియోగదారు {gender}",
      gender_fail: "పథకం {gender} లకు మాత్రమే.",
      land_limit: "భూమి పరిమితి",
      land_pass: "భూమి {land} ha <= {max} ha",
      land_fail: "భూమి పరిమితి {max} ha కంటే తక్కువగా ఉండాలి, కానీ మీకు {land} ha ఉంది.",
      income_limit: "ఆదాయ పరిమితి",
      income_pass: "ఆదాయం ₹{income} <= ₹{max}",
      income_fail: "ఆదాయం ₹{max} కంటే తక్కువగా ఉండాలి, కానీ మీది ₹{income}.",
      bpl_status: "పేదరిక రేఖ స్థితి",
      bpl_pass: "వినియోగదారు BPL వర్గంలో ఉన్నారు",
      bpl_fail: "ఈ పథకం దారిద్ర్య రేఖకు దిగువన ఉన్న (BPL) కుటుంబాలకు మాత్రమే."
    }
  };

  const t = translations[lang] || translations['en'];
  let text = t[key] || key;
  
  Object.keys(params).forEach(param => {
    text = text.replace(`{${param}}`, params[param]);
  });
  
  return text;
};

const evaluateScheme = (user, scheme) => {
  const criteria = scheme.criteria;
  const trace = [];
  let isEligible = true;
  let failReason = null;
  const lang = user.language || 'en';

  // 0. State/Level Check
  if (scheme.level === 'State' && scheme.state !== 'All') {
    if (user.state && user.state.toLowerCase() === scheme.state.toLowerCase()) {
      trace.push({ 
        rule: getTranslation(lang, 'state_residency'), 
        status: getTranslation(lang, 'pass'), 
        detail: getTranslation(lang, 'state_pass', { state: user.state }) 
      });
    } else {
      isEligible = false;
      failReason = getTranslation(lang, 'state_fail', { state: scheme.state });
      trace.push({ 
        rule: getTranslation(lang, 'state_residency'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    }
  }

  // 1. Occupation Check
  if (isEligible && criteria.occupation) {
    const requiredOcc = Array.isArray(criteria.occupation) ? criteria.occupation : [criteria.occupation];
    if (requiredOcc.includes(user.occupation)) {
      trace.push({ 
        rule: getTranslation(lang, 'occupation_match'), 
        status: getTranslation(lang, 'pass'), 
        detail: getTranslation(lang, 'occupation_pass', { occupation: user.occupation }) 
      });
    } else {
      isEligible = false;
      failReason = getTranslation(lang, 'occupation_fail', { required: requiredOcc.join(' or '), user: user.occupation });
      trace.push({ 
        rule: getTranslation(lang, 'occupation_match'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    }
  }

  // 2. Age Check
  if (isEligible) {
    if (criteria.age_min && user.age < criteria.age_min) {
      isEligible = false;
      failReason = getTranslation(lang, 'age_min_fail', { min: criteria.age_min, age: user.age });
      trace.push({ 
        rule: getTranslation(lang, 'age_req'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    } else if (criteria.age_max && user.age > criteria.age_max) {
      isEligible = false;
      failReason = getTranslation(lang, 'age_max_fail', { max: criteria.age_max, age: user.age });
      trace.push({ 
        rule: getTranslation(lang, 'age_req'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    } else if (criteria.age_min || criteria.age_max) {
      trace.push({ 
        rule: getTranslation(lang, 'age_req'), 
        status: getTranslation(lang, 'pass'), 
        detail: getTranslation(lang, 'age_pass', { age: user.age }) 
      });
    }
  }

  // 3. Gender Check
  if (isEligible && criteria.gender) {
    if (user.gender === criteria.gender) {
      trace.push({ 
        rule: getTranslation(lang, 'gender_match'), 
        status: getTranslation(lang, 'pass'), 
        detail: getTranslation(lang, 'gender_pass', { gender: user.gender }) 
      });
    } else {
      isEligible = false;
      failReason = getTranslation(lang, 'gender_fail', { gender: criteria.gender });
      trace.push({ 
        rule: getTranslation(lang, 'gender_match'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    }
  }

  // 4. Landholding Check (for farmers)
  if (isEligible && criteria.landholding_max) {
    if (user.landholding <= criteria.landholding_max) {
      trace.push({ 
        rule: getTranslation(lang, 'land_limit'), 
        status: getTranslation(lang, 'pass'), 
        detail: getTranslation(lang, 'land_pass', { land: user.landholding, max: criteria.landholding_max }) 
      });
    } else {
      isEligible = false;
      failReason = getTranslation(lang, 'land_fail', { max: criteria.landholding_max, land: user.landholding });
      trace.push({ 
        rule: getTranslation(lang, 'land_limit'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    }
  }

  // 5. Income Check
  if (isEligible && criteria.income_max) {
    if (user.income <= criteria.income_max) {
      trace.push({ 
        rule: getTranslation(lang, 'income_limit'), 
        status: getTranslation(lang, 'pass'), 
        detail: getTranslation(lang, 'income_pass', { income: user.income, max: criteria.income_max }) 
      });
    } else {
      isEligible = false;
      failReason = getTranslation(lang, 'income_fail', { max: criteria.income_max, income: user.income });
      trace.push({ 
        rule: getTranslation(lang, 'income_limit'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    }
  }

  // 6. BPL Check
  if (isEligible && criteria.income_status === 'BPL') {
    if (user.income_status === 'BPL' || (user.income && user.income < 100000)) { 
       trace.push({ 
         rule: getTranslation(lang, 'bpl_status'), 
         status: getTranslation(lang, 'pass'), 
         detail: getTranslation(lang, 'bpl_pass') 
       });
    } else {
      isEligible = false;
      failReason = getTranslation(lang, 'bpl_fail');
      trace.push({ 
        rule: getTranslation(lang, 'bpl_status'), 
        status: getTranslation(lang, 'fail'), 
        detail: failReason 
      });
    }
  }

  return {
    schemeId: scheme.id,
    schemeName: scheme.name,
    description: scheme.description,
    benefits: scheme.benefits,
    link: scheme.link,
    source_domain: scheme.source_domain,
    application_steps: scheme.application_steps,
    isEligible,
    failReason,
    trace
  };
};

const checkEligibility = (userProfile, schemes) => {
  return schemes
    .filter(scheme => !scheme.is_meta_entry)
    .map(scheme => evaluateScheme(userProfile, scheme));
};

module.exports = { checkEligibility };
