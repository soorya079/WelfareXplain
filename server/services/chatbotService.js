
const schemes = require('../data/schemes.json');

const safeText = (s) => String(s || '').trim();
const isGovDomain = (host) => !!host && (host.endsWith('.gov.in') || host.endsWith('.nic.in'));
const normalize = (s) => safeText(s).toLowerCase();

const translations = {
  en: {
    greeting: "Namaste! I am WelfareXplain. I help you find government schemes, explain eligibility, and guide you safely. Ask about any scheme or say what help you need.",
    ask_details: "To assess eligibility, please share:<br/>• State/UT<br/>• Age<br/>• Occupation (e.g., farmer, student, worker)<br/>• Approx. annual household income<br/>• Rural or Urban<br/>Optional: SC/ST/OBC/General, disability status, taxpayer/government employee<br/>You can also use the Check Eligibility form on the Home page.",
    no_scheme: "I'm not sure about that specific scheme. Try asking about categories like 'farmers', 'pension', 'health', or specific schemes like 'PM-KISAN'.",
    verify_link: "Open Official Portal",
    warning: "Warning: Not a .gov.in/.nic.in domain",
    advisory: "This is guidance based on official rules. Final approval depends on government verification.",
    category_header: "Popular {category} schemes:",
    steps: "Steps:",
    benefits: "Benefits:",
    documents: "Documents (common):",
    ministry: "Ministry:",
    beneficiaries: "Beneficiaries:",
    source: "Source:"
  },
  ta: {
    greeting: "வணக்கம்! நான் WelfareXplain. அரசு திட்டங்களைக் கண்டறியவும், தகுதியை விளக்கவும், பாதுகாப்பாக வழிகாட்டவும் நான் உங்களுக்கு உதவுகிறேன். ஏதேனும் திட்டம் பற்றி கேளுங்கள்.",
    ask_details: "தகுதியை மதிப்பிட, தயவுசெய்து பகிரவும்:<br/>• மாநிலம்/யூனியன் பிரதேசம்<br/>• வயது<br/>• தொழில் (எ.கா., விவசாயி, மாணவர், தொழிலாளி)<br/>• தோராயமான ஆண்டு குடும்ப வருமானம்<br/>• கிராமப்புறம் அல்லது நகர்ப்புறம்<br/>விருப்பத்தேர்வு: SC/ST/OBC/பொது, மாற்றுத்திறனாளி நிலை<br/>முகப்புப் பக்கத்தில் உள்ள தகுதி சரிபார்ப்பு படிவத்தையும் நீங்கள் பயன்படுத்தலாம்.",
    no_scheme: "அந்தக் குறிப்பிட்ட திட்டம் பற்றி எனக்கு உறுதியாகத் தெரியவில்லை. 'விவசாயிகள்', 'ஓய்வூதியம்', 'சுகாதாரம்' போன்ற வகைகள் அல்லது 'PM-KISAN' போன்ற குறிப்பிட்ட திட்டங்கள் பற்றி கேட்டுப் பாருங்கள்.",
    verify_link: "அதிகாரப்பூர்வ போர்ட்டலைத் திறக்கவும்",
    warning: "எச்சரிக்கை: .gov.in/.nic.in டொமைன் இல்லை",
    advisory: "இது அதிகாரப்பூர்வ விதிகளின் அடிப்படையிலான வழிகாட்டுதல். இறுதி ஒப்புதல் அரசாங்க சரிபார்ப்பைப் பொறுத்தது.",
    category_header: "பிரபலமான {category} திட்டங்கள்:",
    steps: "படிகள்:",
    benefits: "நன்மைகள்:",
    documents: "ஆவணங்கள் (பொதுவானவை):",
    ministry: "அமைச்சகம்:",
    beneficiaries: "பயனாளிகள்:",
    source: "மூலம்:"
  },
  hi: {
    greeting: "नमस्ते! मैं WelfareXplain हूँ। मैं आपको सरकारी योजनाएं खोजने, पात्रता समझाने और सुरक्षित रूप से मार्गदर्शन करने में मदद करता हूँ। किसी भी योजना के बारे में पूछें।",
    ask_details: "पात्रता का आकलन करने के लिए, कृपया साझा करें:<br/>• राज्य/केंद्र शासित प्रदेश<br/>• आयु<br/>• व्यवसाय (जैसे, किसान, छात्र, कार्यकर्ता)<br/>• अनुमानित वार्षिक घरेलू आय<br/>• ग्रामीण या शहरी<br/>वैकल्पिक: SC/ST/OBC/सामान्य, विकलांगता स्थिति<br/>आप होम पेज पर पात्रता जांच फॉर्म का भी उपयोग कर सकते हैं।",
    no_scheme: "मुझे उस विशिष्ट योजना के बारे में पक्का नहीं पता है। 'किसानों', 'पेंशन', 'स्वास्थ्य' जैसी श्रेणियों या 'PM-KISAN' जैसी विशिष्ट योजनाओं के बारे में पूछने का प्रयास करें।",
    verify_link: "आधिकारिक पोर्टल खोलें",
    warning: "चेतावनी: .gov.in/.nic.in डोमेन नहीं है",
    advisory: "यह आधिकारिक नियमों पर आधारित मार्गदर्शन है। अंतिम अनुमोदन सरकारी सत्यापन पर निर्भर करता है।",
    category_header: "लोकप्रिय {category} योजनाएं:",
    steps: "चरण:",
    benefits: "लाभ:",
    documents: "दस्तावेज़ (सामान्य):",
    ministry: "मंत्रालय:",
    beneficiaries: "लाभार्थी:",
    source: "स्रोत:"
  },
  te: {
    greeting: "నమస్కారం! నేను WelfareXplain. ప్రభుత్వ పథకాలను కనుగొనడం, అర్హతను వివరించడం మరియు సురక్షితంగా మార్గనిర్దేశం చేయడంలో నేను మీకు సహాయం చేస్తాను. ఏదైనా పథకం గురించి అడగండి.",
    ask_details: "అర్హతను అంచనా వేయడానికి, దయచేసి భాగస్వామ్యం చేయండి:<br/>• రాష్ట్రం/UT<br/>• వయస్సు<br/>• వృత్తి (ఉదా., రైతు, విద్యార్థి, కార్మికుడు)<br/>• సుమారు వార్షిక కుటుంబ ఆదాయం<br/>• గ్రామీణ లేదా పట్టణ<br/>ఐచ్ఛికం: SC/ST/OBC/జనరల్, వైకల్య స్థితి<br/>మీరు హోమ్ పేజీలోని అర్హత తనిఖీ ఫారమ్‌ను కూడా ఉపయోగించవచ్చు.",
    no_scheme: "ఆ నిర్దిష్ట పథకం గురించి నాకు ఖచ్చితంగా తెలియదు. 'రైతులు', 'పెన్షన్', 'ఆరోగ్యం' వంటి వర్గాలు లేదా 'PM-KISAN' వంటి నిర్దిష్ట పథకాల గురించి అడగడానికి ప్రయత్నించండి.",
    verify_link: "అధికారిక పోర్టల్‌ని తెరవండి",
    warning: "హెచ్చరిక: .gov.in/.nic.in డొమైన్ కాదు",
    advisory: "ఇది అధికారిక నిబంధనలపై ఆధారపడిన మార్గదర్శకత్వం. తుది ఆమోదం ప్రభుత్వ ధృవీకరణపై ఆధారపడి ఉంటుంది.",
    category_header: "ప్రసిద్ధ {category} పథకాలు:",
    steps: "దశలు:",
    benefits: "ప్రయోజనాలు:",
    documents: "పత్రాలు (సాధారణ):",
    ministry: "మంత్రిత్వ శాఖ:",
    beneficiaries: "లబ్ధిదారులు:",
    source: "మూలం:"
  }
};

const getTranslation = (lang, key, params = {}) => {
  const t = translations[lang] || translations['en'];
  let text = t[key] || key;
  Object.keys(params).forEach(param => {
    text = text.replace(`{${param}}`, params[param]);
  });
  return text;
};

const formatSchemeResponse = (scheme, lang = 'en') => {
  const levelTag = scheme.level === 'Central' ? 'Central Government' : scheme.state ? `State: ${scheme.state}` : 'State';
  const host = scheme.source_domain || (scheme.link ? new URL(scheme.link).hostname : '');
  const verified = isGovDomain(host);
  const linkHtml = scheme.link
    ? verified
      ? `<a href="${scheme.link}" target="_blank" rel="noopener noreferrer">${getTranslation(lang, 'verify_link')}</a>`
      : `<span>Link: ${scheme.link}</span><br/><span style="color:#b45309;">${getTranslation(lang, 'warning')}</span>`
    : `<span>No official link available</span>`;
  const docs = Array.isArray(scheme.documents_required) ? scheme.documents_required.slice(0, 5) : [];
  const steps = Array.isArray(scheme.application_steps) ? scheme.application_steps.slice(0, 5) : [];
  const benefits = safeText(scheme.benefits);
  const desc = safeText(scheme.description);
  const ministry = safeText(scheme.ministry);
  const beneficiaries = safeText(scheme.beneficiaries);
  const advisory = getTranslation(lang, 'advisory');

  let html = `<b>${scheme.name}</b><br/>`;
  if (desc) html += `${desc}<br/>`;
  html += `<b>Category:</b> ${safeText(scheme.category)} • <b>${levelTag}</b><br/>`;
  if (ministry) html += `<b>${getTranslation(lang, 'ministry')}</b> ${ministry}<br/>`;
  if (beneficiaries) html += `<b>${getTranslation(lang, 'beneficiaries')}</b> ${beneficiaries}<br/>`;
  if (benefits) html += `<b>${getTranslation(lang, 'benefits')}</b> ${benefits}<br/>`;
  if (docs.length) html += `<b>${getTranslation(lang, 'documents')}</b> ${docs.join(', ')}<br/>`;
  if (steps.length) html += `<b>${getTranslation(lang, 'steps')}</b><br/>${steps.map((s, i) => `${i + 1}. ${s}`).join('<br/>')}<br/>`;
  html += `<b>${getTranslation(lang, 'source')}</b> ${host || 'N/A'}<br/>${linkHtml}<br/><i>${advisory}</i>`;
  return html;
};

const suggestMinimalInfo = (lang = 'en') => {
  return getTranslation(lang, 'ask_details');
};

const matchScheme = (q) => {
  const L = normalize(q);
  let s = schemes.find(x => normalize(x.id) && L.includes(normalize(x.id)));
  if (s) return s;
  s = schemes.find(x => normalize(x.name) && L.includes(normalize(x.name)));
  if (s) return s;
  const tokens = L.split(/\s+/).filter(Boolean);
  const best = schemes.find(x => {
    const nameTokens = normalize(x.name).split(/\s+/);
    const hit = tokens.some(t => nameTokens.includes(t));
    return hit;
  });
  return best || null;
};

const listByCategoryHint = (q, lang = 'en') => {
  const L = normalize(q);
  const hints = [
    { key: 'farmer', cats: ['Agriculture'] },
    { key: 'kisan', cats: ['Agriculture'] },
    { key: 'health', cats: ['Health'] },
    { key: 'pension', cats: ['Pension', 'Social Welfare'] },
    { key: 'education', cats: ['Education'] },
    { key: 'student', cats: ['Education', 'Skill Development'] },
    { key: 'housing', cats: ['Housing'] },
    { key: 'women', cats: ['Women Empowerment', 'Social Welfare'] },
    { key: 'disability', cats: ['Social Welfare'] },
    { key: 'skill', cats: ['Skill Development'] },
    { key: 'sanitation', cats: ['Sanitation'] },
    { key: 'finance', cats: ['Finance'] }
  ];
  const picked = hints.find(h => L.includes(h.key));
  if (!picked) return null;
  const items = schemes.filter(s => picked.cats.includes(s.category) && !s.is_meta_entry).slice(0, 5);
  if (!items.length) return null;
  return [
    `<b>${getTranslation(lang, 'category_header', { category: picked.cats[0] })}</b>`,
    ...items.map(s => `• ${s.name} (${s.level === 'Central' ? 'Central' : s.state})`)
  ].join('<br/>');
};

const processQuery = (query, lang = 'en') => {
  const q = safeText(query);
  const L = normalize(q);

  if (!q) return getTranslation(lang, 'greeting');

  if (L.includes('hello') || L.includes('hi') || L.includes('namaste') || L.includes('vanakkam')) {
    return getTranslation(lang, 'greeting');
  }

  // Scheme match
  const matchedScheme = matchScheme(q);
  if (matchedScheme) {
    return formatSchemeResponse(matchedScheme, lang);
  }

  // Category hint
  const catList = listByCategoryHint(q, lang);
  if (catList) {
    return catList;
  }

  // Fallback
  if (L.includes('eligibility') || L.includes('apply')) {
    return suggestMinimalInfo(lang);
  }

  return getTranslation(lang, 'no_scheme');
};

module.exports = { processQuery };
