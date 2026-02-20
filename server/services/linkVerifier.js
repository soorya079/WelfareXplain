
/**
 * WelfareXplain Link Verification Service
 * Checks if a given URL is a legitimate government welfare portal.
 */

const translations = {
  en: {
    https_ok: "Uses secure HTTPS connection.",
    https_fail: "Does not use HTTPS. Not secure.",
    gov_ok: "Verified Government Domain (.gov.in / .nic.in)",
    gov_fail: "Not a standard Government domain. Proceed with caution.",
    scam_warn: "Contains suspicious keywords often used in scams.",
    invalid: "Invalid URL format."
  },
  ta: {
    https_ok: "பாதுகாப்பான HTTPS இணைப்பைப் பயன்படுத்துகிறது.",
    https_fail: "HTTPS ஐப் பயன்படுத்தவில்லை. பாதுகாப்பற்றது.",
    gov_ok: "சரிபார்க்கப்பட்ட அரசு டொமைன் (.gov.in / .nic.in)",
    gov_fail: "இது நிலையான அரசு டொமைன் அல்ல. எச்சரிக்கையுடன் தொடரவும்.",
    scam_warn: "மோசடிகளில் பயன்படுத்தப்படும் சந்தேகத்திற்கிடமான வார்த்தைகள் உள்ளன.",
    invalid: "செல்லுபடியாகாத URL வடிவம்."
  },
  hi: {
    https_ok: "सुरक्षित HTTPS कनेक्शन का उपयोग करता है।",
    https_fail: "HTTPS का उपयोग नहीं करता है। सुरक्षित नहीं है।",
    gov_ok: "सत्यापित सरकारी डोमेन (.gov.in / .nic.in)",
    gov_fail: "मानक सरकारी डोमेन नहीं है। सावधानी से आगे बढ़ें।",
    scam_warn: "घोटालों में अक्सर उपयोग किए जाने वाले संदिग्ध कीवर्ड शामिल हैं।",
    invalid: "अमान्य URL प्रारूप।"
  },
  te: {
    https_ok: "సురక్షిత HTTPS కనెక్షన్‌ని ఉపయోగిస్తుంది.",
    https_fail: "HTTPSని ఉపయోగించడం లేదు. సురక్షితం కాదు.",
    gov_ok: "ధృవీకరించబడిన ప్రభుత్వ డొమైన్ (.gov.in / .nic.in)",
    gov_fail: "ప్రామాణిక ప్రభుత్వ డొమైన్ కాదు. జాగ్రత్తగా కొనసాగండి.",
    scam_warn: "స్కామ్‌లలో తరచుగా ఉపయోగించే అనుమానాస్పద కీలకపదాలు ఉన్నాయి.",
    invalid: "చెల్లని URL ఫార్మాట్."
  }
};

const getTranslation = (lang, key) => {
  const t = translations[lang] || translations['en'];
  return t[key] || key;
};

const verifyLink = (url, lang = 'en') => {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname;
    const protocol = parsedUrl.protocol;

    const results = {
      url: url,
      isSafe: false,
      messages: []
    };

    // Check 1: HTTPS
    if (protocol === 'https:') {
      results.messages.push({ type: 'success', text: getTranslation(lang, 'https_ok') });
    } else {
      results.messages.push({ type: 'warning', text: getTranslation(lang, 'https_fail') });
    }

    // Check 2: Domain Extension
    // Authentic Indian Govt domains: .gov.in, .nic.in, or state specific like .maharashtra.gov.in
    const isGov = hostname.endsWith('.gov.in') || hostname.endsWith('.nic.in');
    
    if (isGov) {
      results.isSafe = true;
      results.messages.push({ type: 'success', text: getTranslation(lang, 'gov_ok') });
    } else {
      results.isSafe = false;
      results.messages.push({ type: 'error', text: getTranslation(lang, 'gov_fail') });
    }

    // Check 3: Suspicious patterns (basic)
    if (hostname.includes('pm-yojana-free') || hostname.includes('click-here-claim')) {
      results.isSafe = false;
      results.messages.push({ type: 'error', text: getTranslation(lang, 'scam_warn') });
    }

    return results;

  } catch (e) {
    return {
      url: url,
      isSafe: false,
      messages: [{ type: 'error', text: getTranslation(lang, 'invalid') }]
    };
  }
};

module.exports = { verifyLink };
