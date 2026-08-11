/**
 * AgriAI Resilia - Real-Time AI Farmer Advisory & Climate Intelligence App
 */

const USD_TO_INR = 83.5;

// Comprehensive Multi-Language Translation Dictionary
const i18nData = {
  en: {
    badge_ai: "AI Climate & Crop Intelligence",
    intro_title: "AgriAI Resilia",
    intro_subtitle: "Bridging raw field conditions and real-time expert agronomic advisories. Instant crop disease scan, live Mandi crop prices (₹ INR / $ USD), and smart spray window safety.",
    btn_enter: "Enter Advisory Platform",
    tagline: "Climate-Smart Farmer Bridge",
    btn_listen: "Listen Advisory",
    btn_settings: "Settings",
    loc_detecting: "Detecting GPS Field Location...",
    btn_refresh_loc: "Refresh GPS",
    card_scan_title: "AI Leaf Scanner & Disease Search",
    upload_prompt: "Drop diseased crop leaf photo here or click to scan",
    upload_sub: "Supports JPG, PNG, WEBP photos from mobile camera",
    card_weather_title: "Live Agronomic Weather & Spray Safety",
    spray_safe_title: "SAFE TO SPRAY NOW",
    spray_safe_desc: "Wind speed is under 15 km/h and rain probability is low. Optimal time for foliar fertilizer or pesticide application is between 6:00 AM - 10:00 AM.",
    spray_unsafe_title: "UNSAFE TO SPRAY TODAY",
    spray_unsafe_desc: "High wind speed (>15 km/h) or impending rain predicted. Chemical spray drift or wash-off will cause financial loss.",
    forecast_title: "5-Day Agronomic Outlook",
    card_rates_title: "Live Mandi Crop Market Rates (Harvest Prices)",
    th_crop: "Crop Name",
    th_variety: "Variety / Quality",
    th_price_inr: "Price (₹ INR / Quintal)",
    th_price_usd: "Price ($ USD / Metric Ton)",
    th_trend: "24h Market Trend",
    th_advisory: "Harvest Action",
    card_chat_title: "AI Agronomist Assistant",
    chat_welcome: "👋 Namaste! I am your AI Agronomist. Ask me anything about crop diseases, fertilizing schedules, pest management, or expected crop yields for your region!",
    card_yield_title: "AI Climate & Crop Yield Simulator",
    lbl_select_crop: "Select Crop",
    lbl_land_size: "Farm Land Size (Acres)",
    lbl_soil_type: "Soil Type",
    lbl_irrigation: "Irrigation Access",
    btn_calc_yield: "Calculate Projected Yield & Income",
    res_est_yield: "Estimated Yield:",
    res_est_revenue: "Projected Gross Income:",
    settings_title: "AI Farmer Settings",
    set_easy_mode: "Simple Advisory Mode",
    set_easy_sub: "Simplifies agronomic terms for easy reading",
    set_contrast: "High Contrast Display",
    set_contrast_sub: "For clear visibility in bright sunlight outdoor fields",
    set_audio_alert: "Pesticide Spray Alert Sound",
    set_audio_sub: "Chime audio warning if wind exceeds 15km/h",
    btn_save_close: "Save & Close",
    alert_center_title: "🌾 SMART FARM ALERT CENTER",
    btn_listen_alert: "Listen Warning",
    alert_center_sub: "AI-powered recommendations based on your current weather and farm conditions",
    status_safe_title: "🟢 FARM CONDITIONS LOOK GOOD",
    status_safe_desc: "Weather signals indicate stable field conditions. Proceed with regular crop monitoring.",
    status_warning_title: "🟡 FARM CONDITIONS NEED ATTENTION",
    status_warning_desc: "Elevated humidity or moderate wind detected. Review pest activity and spray timings.",
    status_critical_title: "🔴 CRITICAL FARM ALERT",
    status_critical_desc: "Impending heavy rain or high wind squall. Postpone spraying and secure harvested crops.",
    action_now_header: "👨‍🌾 WHAT SHOULD I DO NOW?",
    action_now_default: "🌱 Conditions are suitable for field inspection and routine crop maintenance.",
    risk_indicators_title: "Climate Risk Indicators",
    risk_rain: "Rain Risk",
    risk_wind: "Wind Risk",
    risk_heat: "Heat Risk",
    risk_moisture: "Moisture Risk",
    active_alerts_title: "Active Agricultural Warnings & Advisories",
    timeline_title: "⏱️ NEXT 24 HOURS FARM ACTION TIMELINE",
    history_title: "📋 RECENT ALERTS HISTORY",
    btn_clear_history: "Clear History"
  },
  te: {
    badge_ai: "AI వాతావరణం మరియు పంట పరిజ్ఞానం",
    intro_title: "అగ్రి-AI రెసిలియా",
    intro_subtitle: "పొలం పరిస్థితులు మరియు నిజ-సమయ వ్యవసాయ సలహాలను అనుసంధానిస్తుంది. పంట తెగుళ్ల గుర్తింపు, మార్కెట్ ధరలు (₹ INR / $ USD) మరియు స్ప్రే సమయాలు.",
    btn_enter: "ప్రవేశించండి",
    tagline: "రైతు వాతావరణ సలహా వేదిక",
    btn_listen: "సలహా వినండి",
    btn_settings: "అమరికలు",
    loc_detecting: "మీ ప్రాంతం GPS ద్వారా కనుగొనబడుతోంది...",
    btn_refresh_loc: "GPS నవీకరించు",
    card_scan_title: "AI ఆకు తెగుళ్ల స్కానర్ & శోధన",
    upload_prompt: "తెగులు సోకిన ఆకు ఫోటోను ఇక్కడ అప్‌లోడ్ చేయండి",
    upload_sub: "మొబైల్ కెమెరా ఫోటోలు మద్దతు ఇస్తాయి",
    card_weather_title: "వాతావరణం & పిచికారీ భద్రత",
    spray_safe_title: "మందుల పిచికారీకి అనుకూలమైన సమయం",
    spray_safe_desc: "గాలి వేగం 15 km/h కంటే తక్కువగా ఉంది. మందుల పిచికారీకి ఉదయం 6:00 నుండి 10:00 ఉత్తమం.",
    spray_unsafe_title: "ఈరోజు పిచికారీ చేయడానికి అనుకూలంగా లేదు",
    spray_unsafe_desc: "ఎక్కువ గాలి వేగం లేదా వర్షం సూచన ఉంది. మందు వృథా అవుతుంది.",
    forecast_title: "5 రోజుల వాతావరణ అంచనా",
    card_rates_title: "ప్రత్యక్ష పంట మార్కెట్ ధరలు (మండి రేట్లు)",
    th_crop: "పంట పేరు",
    th_variety: "రకం / నాణ్యత",
    th_price_inr: "ధర (₹ INR / క్వింటాల్)",
    th_price_usd: "ధర ($ USD / మెట్రిక్ టన్ను)",
    th_trend: "24 గంటల మార్కెట్ మార్పు",
    th_advisory: "కోత నిర్ణయం",
    card_chat_title: "AI వ్యవసాయ సహాయకుడు",
    chat_welcome: "👋 నమస్కారం! నేను మీ AI వ్యవసాయ నిపుణుడిని. పంటలు, ఎరువులు మరియు దిగుబడి గురించి నన్ను అడగండి!",
    card_yield_title: "AI పంట దిగుబడి అంచనా యంత్రం",
    lbl_select_crop: "పంటను ఎంచుకోండి",
    lbl_land_size: "పొలం విస్తీర్ణం (ఎకరాలు)",
    lbl_soil_type: "నేల రకం",
    lbl_irrigation: "నీటి పారుదల సౌకర్యం",
    btn_calc_yield: "దిగుబడి మరియు ఆదాయాన్ని లెక్కించండి",
    res_est_yield: "అంచనా దిగుబడి:",
    res_est_revenue: "అంచనా మొత్తం ఆదాయం:",
    settings_title: "రైతు AI అమరికలు",
    set_easy_mode: "సులభమైన సలహా విధానం",
    set_easy_sub: "సరళమైన పదాలలో వ్యవసాయ సలహాలు",
    set_contrast: "ఎక్కువ కాంతి డిస్ప్లే",
    set_contrast_sub: "ఎండలో స్పష్టంగా కనిపించడానికి",
    set_audio_alert: "పిచికారీ హెచ్చరిక శబ్దం",
    set_audio_sub: "గాలి వేగం పెరిగితే శబ్ద హెచ్చరిక",
    btn_save_close: "రక్షించి ముగించు"
  },
  hi: {
    badge_ai: "एआई जलवायु एवं फसल सलाह",
    intro_title: "एग्री-एआई रेजिलिया",
    intro_subtitle: "खेत की वास्तविक स्थिति और विशेषज्ञ कृषि सलाह के बीच का सेतु। फसल रोग पहचान, लाइव मंडी भाव (₹ INR / $ USD) और स्प्रे सुरक्षा।",
    btn_enter: "डैशबोर्ड खोलें",
    tagline: "डिजिटल किसान सलाहकार",
    btn_listen: "सलाह सुनें",
    btn_settings: "सेटिंग्स",
    loc_detecting: "जीपीएस लोकेशन खोजी जा रही है...",
    btn_refresh_loc: "लोकेशन अपडेट करें",
    card_scan_title: "एआई पत्ती रोग स्कैनर एवं खोज",
    upload_prompt: "रोगग्रस्त पत्ती का फोटो यहां अपलोड करें",
    upload_sub: "मोबाइल कैमरा फोटो समर्थित हैं",
    card_weather_title: "मौसम और कीटनाशक छिड़काव सुरक्षा",
    spray_safe_title: "दवा छिड़काव के लिए सही समय",
    spray_safe_desc: "हवा की गति 15 किमी/घंटा से कम है। छिड़काव के लिए सुबह 6 से 10 बजे का समय सबसे अच्छा है।",
    spray_unsafe_title: "आज छिड़काव न करें",
    spray_unsafe_desc: "तेज हवा या बारिश की संभावना है। दवा बह जाने से नुकसान होगा।",
    forecast_title: "5 दिनों का मौसम पूर्वानुमान",
    card_rates_title: "ताजा फसल मंडी भाव",
    th_crop: "फसल नाम",
    th_variety: "किस्म / गुणवत्ता",
    th_price_inr: "मूल्य (₹ INR / क्विंटल)",
    th_price_usd: "मूल्य ($ USD / मीट्रिक टन)",
    th_trend: "24h बाजार ट्रेंड",
    th_advisory: "बिक्री सलाह",
    card_chat_title: "एआई कृषि विशेषज्ञ",
    chat_welcome: "👋 नमस्ते! मैं आपका एआई कृषि विशेषज्ञ हूँ। फसल, खाद या बीमारी से जुड़ा कोई भी सवाल पूछें!",
    card_yield_title: "एआई फसल पैदावार और आय कैलकुलेटर",
    lbl_select_crop: "फसल चुनें",
    lbl_land_size: "खेत का आकार (एकड़)",
    lbl_soil_type: "मिट्टी का प्रकार",
    lbl_irrigation: "सिंचाई की सुविधा",
    btn_calc_yield: "संभावित पैदावार और आय जानें",
    res_est_yield: "अनुमानित पैदावार:",
    res_est_revenue: "अनुमानित कुल आय:",
    settings_title: "किसान एआई सेटिंग्स",
    set_easy_mode: "सरल भाषा मोड",
    set_easy_sub: "आसान शब्दों में कृषि सलाह",
    set_contrast: "हाई कंट्रास्ट मोड",
    set_contrast_sub: "कड़ी धूप में साफ देखने के लिए",
    set_audio_alert: "छिड़काव चेतावनी साउंड",
    set_audio_sub: "तेज हवा चलने पर अलार्म",
    btn_save_close: "सहेजें और बंद करें"
  },
  mr: {
    badge_ai: "AI हवामान आणि पीक ज्ञान",
    intro_title: "ॲग्री-AI रेझिलिया",
    intro_subtitle: "शेत जमिनीतील परिस्थिती आणि तज्ज्ञ कृषी सल्ल्याचा दुवा. पीक रोग निदान, थेट बाजार भाव (₹ INR / $ USD) आणि फवारणी सुरक्षा.",
    btn_enter: "ॲप उघडा",
    tagline: "शेतकरी हवामान सल्लागार",
    btn_listen: "सल्ला ऐका",
    btn_settings: "सेटिंग्ज",
    loc_detecting: "स्थान शोधत आहे...",
    btn_refresh_loc: "स्थान अपडेट करा",
    card_scan_title: "AI पान रोग स्कॅनर व शोध",
    upload_prompt: "रोगट पानाचा फोटो येथे अपलोड करा",
    upload_sub: "मोबाइल कॅमेरा फोटो समर्थित",
    card_weather_title: "हवामान आणि फवारणी सुरक्षा",
    spray_safe_title: "फवारणीसाठी योग्य वेळ",
    spray_safe_desc: "वाऱ्याचा वेग १५ किमी/तास पेक्षा कमी आहे. सकाळी ६ ते १० फवारणी योग्य ठरेल.",
    spray_unsafe_title: "आज फवारणी करू नका",
    spray_unsafe_desc: "जास्त वारा किंवा पावसाची शक्यता आहे. औषध वाया जाईल.",
    forecast_title: "५ दिवसांचा हवामान अंदाज",
    card_rates_title: "थेट बाजार समिती भाव (मंडी दर)",
    th_crop: "पीक नाव",
    th_variety: "वाण / गुणवत्ता",
    th_price_inr: "दर (₹ INR / क्विंटल)",
    th_price_usd: "दर ($ USD / मेट्रिक टन)",
    th_trend: "२४ तास बाजार कल",
    th_advisory: "विक्री सल्ला",
    card_chat_title: "AI कृषी सल्लागार",
    chat_welcome: "👋 नमस्कार! मी तुमचा AI कृषी सल्लागार आहे. खते, पिके आणि रोगांबद्दल काहीही विचारा!",
    card_yield_title: "AI पीक उत्पन्न कॅल्क्युलेटर",
    lbl_select_crop: "पीक निवडा",
    lbl_land_size: "जमीन (एकरामध्ये)",
    lbl_soil_type: "मातीचा प्रकार",
    lbl_irrigation: "पाणी सोय",
    btn_calc_yield: "उत्पन्न आणि उत्पन्न शोधा",
    res_est_yield: "अंदाजे उत्पन्न:",
    res_est_revenue: "अंदाजे एकूण उत्पन्न:",
    settings_title: "शेतकरी AI सेटिंग्ज",
    set_easy_mode: "सोपी भाषा",
    set_easy_sub: "सोप्या शब्दात कृषी सल्ला",
    set_contrast: "हाय काँट्रास्ट स्क्रीन",
    set_contrast_sub: "उन्हात स्पष्ट दिसण्यासाठी",
    set_audio_alert: "फवारणी अलर्ट आवाज",
    set_audio_sub: "वारा वाढल्यास अलार्म",
    btn_save_close: "जतन करा"
  },
  ta: {
    badge_ai: "AI வானிலை & பயிர் ஆலோசனை",
    intro_title: "அக்ரி-AI ரெஸிலியா",
    intro_subtitle: "வயல் நிலைமைகள் மற்றும் நேரடி விவசாய ஆலோசனைகளின் இணைப்பு. பயிர் நோய் கண்டறிதல், சந்தை விலைகள் (₹ INR / $ USD) மற்றும் தெளிப்பு பாதுகாப்பு.",
    btn_enter: "உள்நுழைக",
    tagline: "விவசாயி வானிலை சேவை",
    btn_listen: "கேளுங்கள்",
    btn_settings: "அமைப்புகள்",
    loc_detecting: "இருப்பிடம் கண்டறியப்படுகிறது...",
    btn_refresh_loc: "புதுப்பிக்குக",
    card_scan_title: "AI இலை நோய் ஸ்கேனர் & தேடல்",
    upload_prompt: "பாதிக்கப்பட்ட இலையின் புகைப்படத்தை பதிவேற்றவும்",
    upload_sub: "மொபைல் கேமரா புகைப்படங்கள் ஆதரவு பெறுகின்றன",
    card_weather_title: "வானிலை & தெளிப்பு பாதுகாப்பு",
    spray_safe_title: "மருந்து தெளிக்க சரியான நேரம்",
    spray_safe_desc: "காற்றின் வேகம் 15 கிமீ/மணிக்கும் குறைவு. காலை 6 முதல் 10 மணி வரை தெளிப்பது சிறந்தது.",
    spray_unsafe_title: "இன்று தெளிக்க வேண்டாம்",
    spray_unsafe_desc: "அதிக காற்று அல்லது மழை வாய்ப்பு உள்ளது.",
    forecast_title: "5 நாள் வானிலை முன்னறிவிப்பு",
    card_rates_title: "நேரடி சந்தை பயிர் விலைகள்",
    th_crop: "பயிர் பெயர்",
    th_variety: "ரகம் / தரம்",
    th_price_inr: "விலை (₹ INR / குவாண்டல்)",
    th_price_usd: "விலை ($ USD / மெட்ரிக் டன்)",
    th_trend: "24 மணி நேர சந்தை போக்கு",
    th_advisory: "அறுவடை நடவடிக்கை",
    card_chat_title: "AI விவசாய உதவியாளர்",
    chat_welcome: "👋 வணக்கம்! நான் உங்கள் AI விவசாய உதவியாளர். பயிர்கள், உரங்கள் பற்றி எதையும் கேளுங்கள்!",
    card_yield_title: "AI பயிர் மகசூல் கால்குலேட்டர்",
    lbl_select_crop: "பயிரை தேர்ந்தெடுக்கவும்",
    lbl_land_size: "நில அளவு (ஏக்கர்)",
    lbl_soil_type: "மண் வகை",
    lbl_irrigation: "பாசன வசதி",
    btn_calc_yield: "மகசூல் & வருமானத்தை கணக்கிடுங்கள்",
    res_est_yield: "மதிப்பிடப்பட்ட மகசூல்:",
    res_est_revenue: "மதிப்பிடப்பட்ட மொத்த வருமானம்:",
    settings_title: "விவசாயி AI அமைப்புகள்",
    set_easy_mode: "எளிய மொழி முறை",
    set_easy_sub: "எளிய சொற்களில் விவசாய ஆலோசனை",
    set_contrast: "உயர் மாறுபாடு திரைக் காட்சி",
    set_contrast_sub: "சூரிய ஒளியில் தெளிவாகப் பார்க்க",
    set_audio_alert: "தெளிப்பு எச்சரிக்கை ஒலி",
    set_audio_sub: "காற்றின் வேகம் கூடினால் ஒலி எச்சரிக்கை",
    btn_save_close: "சேமித்து மூடவும்"
  },
  kn: {
    badge_ai: "AI ಹವಾಮಾನ & ಬೆಳೆ ಸಲಹೆಗಾರ",
    intro_title: "ಅಗ್ರಿ-AI ರೆಸಿಲಿಯಾ",
    intro_subtitle: "ನೈಜ ಸಮಯದ ಕೃಷಿ ಸಲಹೆಗಳು, ಬೆಳೆ ರೋಗ ಪತ್ತೆ, ಮಾರುಕಟ್ಟೆ ದರಗಳು (₹ INR / $ USD) ಮತ್ತು ಔಷಧಿ ಸಿಂಪಡಣೆ ಸಮಯ.",
    btn_enter: "ಪ್ರವೇಶಿಸಿ",
    tagline: "ರೈತ ಹವಾಮಾನ ವೇದಿಕೆ",
    btn_listen: "ಆಲಿಸಿ",
    btn_settings: "ಸೇಟಿಂಗ್ಸ್",
    loc_detecting: "ಜಿಪಿಎಸ್ ಸ್ಥಳ ಪತ್ತೆಮಾಡಲಾಗುತ್ತಿದೆ...",
    btn_refresh_loc: "ನವೀಕರಿಸಿ",
    card_scan_title: "AI ಎಲೆ ರೋಗ ಸ್ಕ್ಯಾನರ್ & ಹುಡುಕಾಟ",
    upload_prompt: "ರೋಗಪೀಡಿತ ಎಲೆಯ ಫೋಟೋ ಇಲ್ಲೇ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    upload_sub: "ಮೊಬೈಲ್ ಕ್ಯಾಮೆರಾ ಫೋಟೋ ಬೆಂಬಲಿತವಾಗಿದೆ",
    card_weather_title: "ಹವಾಮಾನ & ಸಿಂಪಡಣೆ ಸುರಕ್ಷತೆ",
    spray_safe_title: "ಔಷಧಿ ಸಿಂಪಡಣೆಗೆ ಸೂಕ್ತ ಸಮಯ",
    spray_safe_desc: "ಗಾಳಿಯ ವೇಗ 15 ಕಿಮೀ/ಗಂಟೆಗಿಂತ ಕಡಿಮೆಯಿದೆ. ಬೆಳಿಗ್ಗೆ 6 ರಿಂದ 10 ಗಂಟೆ ಸೂಕ್ತ.",
    spray_unsafe_title: "ಇಂದು ಸಿಂಪಡಣೆ ಮಾಡಬೇಡಿ",
    spray_unsafe_desc: "ಹೆಚ್ಚು ಗಾಳಿ ಅಥವಾ ಮಳೆಯ ಮುನ್ಸೂಚನೆಯಿದೆ.",
    forecast_title: "5 ದಿನಗಳ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
    card_rates_title: "ನೇರ ಮಾರುಕಟ್ಟೆ ಬೆಳೆ ದರಗಳು (ಮಂಡಿ ದರ)",
    th_crop: "ಬೆಳೆ ಹೆಸರು",
    th_variety: "ತಳಿ / ಗುಣಮಟ್ಟ",
    th_price_inr: "ದರ (₹ INR / ಕ್ವಿಂಟಾಲ್)",
    th_price_usd: "ದರ ($ USD / ಮೆಟ್ರಿಕ್ ಟನ್)",
    th_trend: "24 ಗಂಟೆ ಮಾರುಕಟ್ಟೆ ಬದಲಾವಣೆ",
    th_advisory: "ಕೊಯ್ಲು ಸಲಹೆ",
    card_chat_title: "AI ಕೃಷಿ ಸಲಹೆಗಾರ",
    chat_welcome: "👋 ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ಕೃಷಿ ಸಹಾಯಕ. ಬೆಳೆಗಳು, ರಸಗೊಬ್ಬರಗಳ ಬಗ್ಗೆ ಕೇಳಿ!",
    card_yield_title: "AI ಬೆಳೆ ಇಳುವರಿ ಲೆಕ್ಕಾಚಾರ",
    lbl_select_crop: "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
    lbl_land_size: "ಜಮೀನಿನ ಗಾತ್ರ (ಎಕರೆ)",
    lbl_soil_type: "ಮಣ್ಣಿನ ವಿಧ",
    lbl_irrigation: "ನೀರಾವರಿ ಸೌಲಭ್ಯ",
    btn_calc_yield: "ಇಳುವರಿ ಮತ್ತು ಆದಾಯ ಲೆಕ್ಕಹಾಕಿ",
    res_est_yield: "ಅಂದಾಜು ಇಳುವರಿ:",
    res_est_revenue: "ಅಂದಾಜು ಒಟ್ಟು ಆದಾಯ:",
    settings_title: "ರೈತ AI ಸೆಟ್ಟಿಂಗ್ಸ್",
    set_easy_mode: "ಸರಳ ಭಾಷಾ ಮೋಡ್",
    set_easy_sub: "ಸುಲಭ ಪದಗಳಲ್ಲಿ ಕೃಷಿ ಸಲಹೆ",
    set_contrast: "ಹೈ ಕಾಂಟ್ರಾಸ್ಟ್ ಡಿಸ್ಪ್ಲೇ",
    set_contrast_sub: "ಬಿಸಿಲಿನಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಿಸಲು",
    set_audio_alert: "ಸಿಂಪಡಣೆ ಎಚ್ಚರಿಕೆ ಶಬ್ದ",
    set_audio_sub: "ಗಾಳಿ ವೇಗ ಹೆಚ್ಚಾದರೆ ಶಬ್ದ",
    btn_save_close: "ಉಳಿಸಿ ಮತ್ತು ಮುಚ್ಚಿ"
  },
  gu: {
    badge_ai: "AI હવામાન અને પાક સલાહકાર",
    intro_title: "એગ્રી-AI રેઝિલિયા",
    intro_subtitle: "ખેતરની વાસ્તવિક સ્થિતિ અને રીઅલ-ટાઇમ કૃષિ સલાહનું માધ્યમ. પાકના રોગોની ઓળખ, લાઇવ મંડી ભાવ (₹ INR / $ USD) અને સ્પ્રે સુરક્ષા.",
    btn_enter: "એપ્લિકેશન ખોલો",
    tagline: "ડિજિટલ ખેડૂત સલાહકાર",
    btn_listen: "સાંભળો",
    btn_settings: "સેટિંગ્સ",
    loc_detecting: "જીપીએસ લોકેશન શોધી રહ્યા છીએ...",
    btn_refresh_loc: "અપડેટ કરો",
    card_scan_title: "AI પાંદડાના રોગનું સ્કેનર અને શોધ",
    upload_prompt: "રોગગ્રસ્ત પાંદડાનો ફોટો અહીં અપલોડ કરો",
    upload_sub: "મોબાઇલ કેમેરા ફોટા સપોર્ટેડ છે",
    card_weather_title: "હવામાન અને દવાનો છંટકાવ સુરક્ષા",
    spray_safe_title: "દવા છંટકાવ માટે યોગ્ય સમય",
    spray_safe_desc: "પવનની ગતિ 15 કિમી/કલાકથી ઓછી છે. સવારે 6 થી 10 છંટકાવ માટે ઉત્તમ સમય.",
    spray_unsafe_title: "આજે છંટકાવ કરશો નહીં",
    spray_unsafe_desc: "વધારે પવન અથવા વરસાદની સંભાવના છે.",
    forecast_title: "5 દિવસનું હવામાન પૂર્વાનુમાન",
    card_rates_title: "લાઇવ મંડી પાક બજાર ભાવ",
    th_crop: "પાકનું નામ",
    th_variety: "જાત / ગુણવત્તા",
    th_price_inr: "ભાવ (₹ INR / ક્વિન્ટલ)",
    th_price_usd: "ભાવ ($ USD / મેટ્રિક ટન)",
    th_trend: "24 કલાકનું ટ્રેન્ડ",
    th_advisory: "વેચાણ સલાહ",
    card_chat_title: "AI કૃષિ નિષ્ણાત",
    chat_welcome: "👋 નમસ્તે! હું તમારો AI કૃષિ સલાહકાર છું. પાક, ખાતર કે રોગ વિશે કઈ પણ પૂછો!",
    card_yield_title: "AI પાકની ઉપજ અને આવક કેલ્ક્યુલેટર",
    lbl_select_crop: "પાક પસંદ કરો",
    lbl_land_size: "જમીનનું માપ (એકર)",
    lbl_soil_type: "જમીનનો પ્રકાર",
    lbl_irrigation: "સિંચાઈ સુવિધા",
    btn_calc_yield: "સંભવિત ઉપજ અને આવક ગણો",
    res_est_yield: "અંદાજિત ઉપજ:",
    res_est_revenue: "અંદાજિત કુલ આવક:",
    settings_title: "ખેડૂત AI સેટિંગ્સ",
    set_easy_mode: "સરળ ભાષા મોડ",
    set_easy_sub: "સરળ શબ્દોમાં કૃષિ સલાહ",
    set_contrast: "હાઇ કોન્ટ્રાસ્ટ ડિસ્પ્લે",
    set_contrast_sub: "તડકામાં સ્પષ્ટ જોવા માટે",
    set_audio_alert: "છંટકાવ એલર્ટ અવાજ",
    set_audio_sub: "પવન વધે ત્યારે એલાર્મ",
    btn_save_close: "સાચવો અને બંધ કરો"
  },
  bn: {
    badge_ai: "AI আবহাওয়া ও ফসল পরামর্শ",
    intro_title: "অ্যাগ্রি-AI রেজিলিয়া",
    intro_subtitle: "মাঠের বাস্তব অবস্থা এবং রিয়েল-টাইম কৃষি পরামর্শের সেতু। ফসলের রোগ শনাক্তকরণ, লাইভ মান্ডি দর (₹ INR / $ USD) এবং স্প্রে সতর্কতা।",
    btn_enter: "অ্যাপ শুরু করুন",
    tagline: "কৃষক জলবায়ু উপদেষ্টা",
    btn_listen: "শুনুন",
    btn_settings: "সেটিংস",
    loc_detecting: "জিপিএস অবস্থান খোজা হচ্ছে...",
    btn_refresh_loc: "অবস্থান আপডেট করুন",
    card_scan_title: "AI পাতার রোগ স্ক্যানার ও অনুসন্ধান",
    upload_prompt: "রোগাক্রান্ত পাতার ছবি এখানে আপলোড করুন",
    upload_sub: "মোবাইল ক্যামেরা ছবি সমর্থিত",
    card_weather_title: "আবহাওয়া এবং কীটনাশক স্প্রে নিরাপত্তা",
    spray_safe_title: "ওষুধ স্প্রে করার সঠিক সময়",
    spray_safe_desc: "বাতাসের গতি ১৫ কিমি/ঘণ্টার কম। সকাল ৬টা থেকে ১০টা স্প্রে করার সেরা সময়।",
    spray_unsafe_title: "আজ স্প্রে করবেন না",
    spray_unsafe_desc: "প্রবল বাতাস বা বৃষ্টির সম্ভাবনা রয়েছে।",
    forecast_title: "৫ দিনের আবহাওয়ার পূর্বাভাস",
    card_rates_title: "লাইভ মান্ডি ফসলের বাজার দর",
    th_crop: "ফসলের নাম",
    th_variety: "জাত / গুণমান",
    th_price_inr: "দাম (₹ INR / কুইন্টাল)",
    th_price_usd: "দাম ($ USD / মেট্রিক টন)",
    th_trend: "২৪ ঘণ্টার বাজার ট্রেন্ড",
    th_advisory: "বিক্রি পরামর্শ",
    card_chat_title: "AI কৃষি বিশেষজ্ঞ",
    chat_welcome: "👋 নমস্কার! আমি আপনার AI কৃষি সহকারী। ফসল, সার ও রোগ নিয়ে যা খুশি জিজ্ঞাসা করুন!",
    card_yield_title: "AI ফসলের ফলন ও আয় ক্যালকুলেটর",
    lbl_select_crop: "ফসল নির্বাচন করুন",
    lbl_land_size: "জমির পরিমাণ (একর)",
    lbl_soil_type: "মাটির ধরন",
    lbl_irrigation: "সেচ ব্যবস্থা",
    btn_calc_yield: "আনুমানিক ফলন ও আয় হিসাব করুন",
    res_est_yield: "আনুমানিক ফলন:",
    res_est_revenue: "আনুমানিক মোট আয়:",
    settings_title: "কৃষক AI সেটিংস",
    set_easy_mode: "সহজ ভাষা মোড",
    set_easy_sub: "সহজ শব্দে কৃষি পরামর্শ",
    set_contrast: "হাই কনট্রাস্ট ডিসপ্লে",
    set_contrast_sub: "কড়া রোদে স্পষ্ট দেখার জন্য",
    set_audio_alert: "স্প্রে সতর্কবার্তা সাউন্ড",
    set_audio_sub: "বাতাস বাড়লে অ্যালার্ম",
    btn_save_close: "সংরক্ষণ করুন"
  },
  pa: {
    badge_ai: "AI ਮੌਸਮ ਅਤੇ ਫਸਲ ਸਲਾਹਕਾਰ",
    intro_title: "ਐਗਰੀ-AI ਰੇਜ਼ਿਲਿਆ",
    intro_subtitle: "ਖੇਤ ਦੀਆਂ ਹਾਲਤਾਂ ਅਤੇ ਰੀਅਲ-ਟਾਈਮ ਖੇਤੀਬਾੜੀ ਸਲਾਹ ਦਾ ਸੁਮੇਲ। ਫਸਲ ਦੀ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ, ਮੰਡੀ ਭਾਅ (₹ INR / $ USD) ਅਤੇ ਸਪਰੇਅ ਸੁਰੱਖਿਆ।",
    btn_enter: "ਐਪ ਖੋਲ੍ਹੋ",
    tagline: "ਕਿਸਾਨ ਮੌਸਮ ਸਲਾਹਕਾਰ",
    btn_listen: "ਸੁਣੋ",
    btn_settings: "ਸੈਟਿੰਗਾਂ",
    loc_detecting: "ਜੀਪੀਐਸ ਲੋਕੇਸ਼ਨ ਲੱਭੀ ਜਾ ਰਹੀ ਹੈ...",
    btn_refresh_loc: "ਅੱਪਡੇਟ ਕਰੋ",
    card_scan_title: "AI ਪੱਤੇ ਦੀ ਬਿਮਾਰੀ ਸਕੈਨਰ ਅਤੇ ਖੋਜ",
    upload_prompt: "ਬਿਮਾਰ ਪੱਤੇ ਦੀ ਫੋਟੋ ਇੱਥੇ ਅੱਪਲੋਡ ਕਰੋ",
    upload_sub: "ਮੋਬਾਈਲ ਕੈਮਰਾ ਫੋਟੋਆਂ ਸਮਰਥਿਤ ਹਨ",
    card_weather_title: "ਮੌਸਮ ਅਤੇ ਸਪਰੇਅ ਸੁਰੱਖਿਆ",
    spray_safe_title: "ਸਪਰੇਅ ਕਰਨ ਲਈ ਵਧੀਆ ਸਮਾਂ",
    spray_safe_desc: "ਹਵਾ ਦੀ ਗਤੀ 15 ਕਿਲੋਮੀਟਰ/ਘੰਟਾ ਤੋਂ ਘੱਟ ਹੈ। ਸਵੇਰੇ 6 ਤੋਂ 10 ਵਜੇ ਸਪਰੇਅ ਲਈ ਢੁਕਵਾਂ ਸਮਾਂ।",
    spray_unsafe_title: "ਅੱਜ ਸਪਰੇਅ ਨਾ ਕਰੋ",
    spray_unsafe_desc: "ਤੇਜ਼ ਹਵਾ ਜਾਂ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਹੈ।",
    forecast_title: "5 ਦਿਨਾਂ ਦਾ ਮੌਸਮ ਪੂਰਵ-ਅਨੁਮਾਨ",
    card_rates_title: "ਤਾਜ਼ਾ ਫਸਲ ਮੰਡੀ ਭਾਅ",
    th_crop: "ਫਸਲ ਦਾ ਨਾਮ",
    th_variety: "ਕਿਸਮ / ਗੁਣਵੱਤਾ",
    th_price_inr: "ਕੀਮਤ (₹ INR / ਕੁਇੰਟਲ)",
    th_price_usd: "ਕੀਮਤ ($ USD / ਮੀਟ੍ਰਿਕ ਟਨ)",
    th_trend: "24 ਘੰਟੇ ਦਾ ਰੁਝਾਨ",
    th_advisory: "ਵੇਚਣ ਦੀ ਸਲਾਹ",
    card_chat_title: "AI ਖੇਤੀਬਾੜੀ ਮਾਹਰ",
    chat_welcome: "👋 ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ AI ਖੇਤੀਬਾੜੀ ਮਾਹਰ ਹਾਂ। ਫਸਲ, ਖਾਦ ਜਾਂ ਬਿਮਾਰੀ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ!",
    card_yield_title: "AI ਫਸਲ ਝਾੜ ਅਤੇ ਆਮਦਨ ਕੈਲਕੁਲੇਟਰ",
    lbl_select_crop: "ਫਸਲ ਚੁਣੋ",
    lbl_land_size: "ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ (ਏਕੜ)",
    lbl_soil_type: "ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
    lbl_irrigation: "ਸਿੰਚਾਈ ਦੀ ਸਹੂਲਤ",
    btn_calc_yield: "ਸੰਭਾਵਿਤ ਝਾੜ ਅਤੇ ਆਮਦਨ ਗਣਨਾ ਕਰੋ",
    res_est_yield: "ਅੰਦਾਜ਼ਨ ਝਾੜ:",
    res_est_revenue: "ਅੰਦਾਜ਼ਨ ਕੁੱਲ ਆਮਦਨ:",
    settings_title: "ਕਿਸਾਨ AI ਸੈਟਿੰਗਾਂ",
    set_easy_mode: "ਸਰਲ ਭਾਸ਼ਾ ਮੋਡ",
    set_easy_sub: "ਸੌਖੇ ਸ਼ਬਦਾਂ ਵਿੱਚ ਖੇਤੀ ਸਲਾਹ",
    set_contrast: "ਹਾਈ ਕੰਟਰਾਸਟ ਡਿਸਪਲੇ",
    set_contrast_sub: "ਧੁੱਪ ਵਿੱਚ ਸਾਫ਼ ਦੇਖਣ ਲਈ",
    set_audio_alert: "ਸਪਰੇਅ ਚੇਤਾਵਨੀ ਸਾਊਂਡ",
    set_audio_sub: "ਤੇਜ਼ ਹਵਾ ਚੱਲਣ 'ਤੇ ਅਲਾਰਮ",
    btn_save_close: "ਸੰਭਾਲੋ ਅਤੇ ਬੰਦ ਕਰੋ"
  }
};

// Comprehensive Master Agronomic Disease Database
const diseaseDatabase = {
  tomato: {
    name: "Tomato Early Blight",
    scientific: "Solanum lycopersicum - Alternaria solani",
    severity: "high",
    severityText: "High Risk (88%)",
    desc: "Target-board concentric rings visible on mature leaf tissue, causing premature defoliation and yield drop.",
    organic: "Spray Organic Neem Oil 10,000 PPM (5ml/L) + Trichoderma viride bio-fungicide solution early morning.",
    chemical: "Apply Mancozeb 75% WP @ 2.5g/L or Azoxystrobin 23% SC @ 1ml/L of water."
  },
  cotton: {
    name: "Cotton Leaf Curl Virus (CLCuV)",
    scientific: "Gossypium hirsutum - Begomovirus",
    severity: "medium",
    severityText: "Medium Risk (76%)",
    desc: "Upward leaf cupping with enation leaf-like outgrowths on veins. Transmitted by Whitefly vector (Bemisia tabaci).",
    organic: "Install Yellow sticky traps (15 traps/acre) + Spray Neem formulation @ 5ml/L to suppress whiteflies.",
    chemical: "Spray Afidopyropen 50 g/L DC @ 2 ml/L or Imidacloprid 17.8% SL @ 0.5ml/L."
  },
  wheat: {
    name: "Yellow Rust (Stripe Rust)",
    scientific: "Triticum aestivum - Puccinia striiformis",
    severity: "high",
    severityText: "High Risk (92%)",
    desc: "Bright yellow pustules arranged in distinct linear stripes along leaf veins in cool humid weather.",
    organic: "Foliar spray of Sour Butter Milk solution (50ml/L) or Fermented Cow Urine extract.",
    chemical: "Spray Propiconazole 25% EC @ 1ml/L or Tebuconazole 50% + Trifloxystrobin 25% WG @ 0.7g/L."
  },
  rice: {
    name: "Paddy Rice Blast Disease",
    scientific: "Oryza sativa - Magnaporthe oryzae",
    severity: "medium",
    severityText: "Medium Risk (81%)",
    desc: "Spindle-shaped diamond lesions with ash-gray center on leaf blade, causing neck rot.",
    organic: "Apply Pseudomonas fluorescens bio-agent @ 10g/L water during cloudy weather.",
    chemical: "Spray Tricyclazole 75% WP @ 0.6g/L or Isoprothiolane 40% EC @ 1.5ml/L."
  },
  healthy: {
    name: "Healthy Crop Leaf (No Disease Detected)",
    scientific: "Optimal Chlorophyll & Cell Density",
    severity: "low",
    severityText: "Healthy (99%)",
    desc: "Leaf tissue displays uniform green coloration without fungal spots, virus cupping, or chlorosis.",
    organic: "Maintain balanced organic Vermicompost & Panchagavya foliar spray every 15 days.",
    chemical: "No chemical fungicide required at present. Continue standard NPK nutrition."
  }
};

// Mandi Rates Master Dataset with Dual Currency (INR & USD)
const mandiRatesData = [
  { crop: "Wheat (Gehun)", variety: "Sharbati Super", priceINR: 2650, priceUSD: 317, trend: "+2.4%", trendClass: "trend-up", advisory: "Hold for higher price" },
  { crop: "Paddy Rice (Dhan)", variety: "Basmati 1121", priceINR: 4200, priceUSD: 503, trend: "+1.8%", trendClass: "trend-up", advisory: "Optimal Harvest Time" },
  { crop: "Cotton (Kapas)", variety: "Long Staple H-4", priceINR: 7150, priceUSD: 856, trend: "-0.9%", trendClass: "trend-down", advisory: "Sell immediately" },
  { crop: "Tomato", variety: "Hybrid Red", priceINR: 1850, priceUSD: 221, trend: "+5.1%", trendClass: "trend-up", advisory: "Demand Surge" },
  { crop: "Potato (Aloo)", variety: "Jyoti Large", priceINR: 1420, priceUSD: 170, trend: "+0.5%", trendClass: "trend-up", advisory: "Stable Market" },
  { crop: "Soybean", variety: "Yellow JS-335", priceINR: 4550, priceUSD: 544, trend: "-1.2%", trendClass: "trend-down", advisory: "Store in Dry Godown" },
  { crop: "Maize (Corn)", variety: "Yellow Hybrid", priceINR: 2180, priceUSD: 261, trend: "+3.0%", trendClass: "trend-up", advisory: "Good Harvest Price" },
  { crop: "Sugarcane", variety: "Co-0238 Grade A", priceINR: 350, priceUSD: 42, trend: "0.0%", trendClass: "trend-up", advisory: "Factory FRP Price" }
];

class AgriApp {
  constructor() {
    this.currentLang = 'en';
    this.currentCurrency = 'INR'; // 'INR' or 'USD'
    this.currentTheme = localStorage.getItem('agri_theme') || 'sapphire';
    this.currentWeather = { temp: 29.4, humidity: 68, wind: 12.8, rain: 15 };
    this.currentCoords = { lat: 16.3067, lng: 80.4365 }; // Default Guntur, AP
    this.init3DIntro();
    this.bindEvents();
    this.setTheme(this.currentTheme);
    this.renderMandiRates();
    this.fetchGeolocation();
  }

  // 1. Three.js Opening 3D Animation
  init3DIntro() {
    const canvas = document.getElementById('canvas-3d');
    if (!canvas) return;
    const THREE_LIB = window.THREE;
    if (!THREE_LIB) return;

    const scene = new THREE_LIB.Scene();
    const camera = new THREE_LIB.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 4.5;

    const renderer = new THREE_LIB.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create 3D Eco-Sphere Particles
    const particleCount = 1400;
    const geometry = new THREE_LIB.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.2 + (Math.random() - 0.5) * 0.4;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      colors[i * 3] = 0.1 + Math.random() * 0.4;
      colors[i * 3 + 1] = 0.6 + Math.random() * 0.4;
      colors[i * 3 + 2] = 0.7 + Math.random() * 0.3;
    }

    geometry.setAttribute('position', new THREE_LIB.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE_LIB.BufferAttribute(colors, 3));

    const material = new THREE_LIB.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    const particles = new THREE_LIB.Points(geometry, material);
    scene.add(particles);
    this.particlesMesh = particles;

    // Add glowing core inner mesh
    const innerGeo = new THREE_LIB.IcosahedronGeometry(1.6, 2);
    const innerMat = new THREE_LIB.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const innerMesh = new THREE_LIB.Mesh(innerGeo, innerMat);
    scene.add(innerMesh);
    this.innerMesh = innerMesh;

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      particles.rotation.y += 0.003;
      particles.rotation.x += 0.001;
      innerMesh.rotation.y -= 0.002;
      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    this.update3DThemeColors(this.currentTheme);
  }

  // Theme Switcher Logic
  setTheme(theme) {
    this.currentTheme = theme;
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('agri_theme', theme);

    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) themeSelect.value = theme;

    this.update3DThemeColors(theme);
  }

  update3DThemeColors(theme) {
    if (!this.innerMesh) return;
    const themeColors = {
      sapphire: 0x38bdf8,
      emerald: 0x10b981,
      solar: 0xfbbf24,
      violet: 0xc084fc
    };
    const colHex = themeColors[theme] || 0x38bdf8;
    if (this.innerMesh.material) {
      this.innerMesh.material.color.setHex(colHex);
    }
  }

  // 2. Bind UI Listeners & Buttons
  bindEvents() {
    // Theme Selector
    document.getElementById('theme-select')?.addEventListener('change', (e) => {
      this.setTheme(e.target.value);
    });

    // Launch Intro Button
    document.getElementById('btn-launch-app')?.addEventListener('click', () => {
      document.getElementById('intro-screen').classList.add('hidden');
    });

    // Language Selector
    document.getElementById('lang-select')?.addEventListener('change', (e) => {
      this.setLanguage(e.target.value);
    });

    // Currency Switcher
    document.getElementById('btn-inr')?.addEventListener('click', () => this.setCurrency('INR'));
    document.getElementById('btn-usd')?.addEventListener('click', () => this.setCurrency('USD'));

    // Audio Speech Reader
    document.getElementById('btn-audio-read')?.addEventListener('click', () => this.speakAdvisory());

    // Settings Modal
    document.getElementById('btn-open-settings')?.addEventListener('click', () => this.toggleSettings(true));

    // Refresh GPS
    document.getElementById('btn-refresh-gps')?.addEventListener('click', () => this.fetchGeolocation());

    // Drag and Drop Leaf Scanner
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          this.handleFileUpload(e.target.files[0]);
        }
      });

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = '#10b981';
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          this.handleFileUpload(e.dataTransfer.files[0]);
        }
      });
    }
  }

  // 3. Geolocation & Real-Time Weather API
  async fetchGeolocation() {
    const locName = document.getElementById('location-name');
    const locCoords = document.getElementById('location-coords');
    if (locName) locName.textContent = "Accessing GPS sensor...";

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          this.currentCoords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          if (locCoords) locCoords.textContent = `Lat: ${this.currentCoords.lat.toFixed(4)} | Lng: ${this.currentCoords.lng.toFixed(4)}`;
          await this.reverseGeocode(this.currentCoords.lat, this.currentCoords.lng);
          await this.fetchLiveWeather(this.currentCoords.lat, this.currentCoords.lng);
        },
        async (err) => {
          console.warn("GPS permission denied or unavailable, fallback to default region.", err);
          if (locName) locName.textContent = "Guntur Agricultural Zone, Andhra Pradesh";
          if (locCoords) locCoords.textContent = `Lat: 16.3067 | Lng: 80.4365`;
          await this.fetchLiveWeather(16.3067, 80.4365);
        }
      );
    } else {
      if (locName) locName.textContent = "Nashik Agricultural Region, Maharashtra";
      await this.fetchLiveWeather(20.0000, 73.7800);
    }
  }

  async reverseGeocode(lat, lng) {
    try {
      const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`);
      const data = await res.json();
      const locName = document.getElementById('location-name');
      if (locName) {
        locName.textContent = `${data.locality || data.city || 'Agricultural Sector'}, ${data.principalSubdivision || data.countryName}`;
      }
    } catch (e) {
      const locName = document.getElementById('location-name');
      if (locName) locName.textContent = `Farm Location (${lat.toFixed(2)}°, ${lng.toFixed(2)}°)`;
    }
  }

  async fetchLiveWeather(lat, lng) {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&hourly=relativehumidity_2m,precipitation_probability,temperature_2m,windspeed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`;
      const res = await fetch(url);
      const data = await res.json();

      if (data && data.current_weather) {
        const cw = data.current_weather;
        const humidity = data.hourly?.relativehumidity_2m ? data.hourly.relativehumidity_2m[0] : 65;
        const rainProb = data.daily?.precipitation_probability_max ? data.daily.precipitation_probability_max[0] : 10;

        this.currentWeather = {
          temp: cw.temperature,
          humidity: humidity,
          wind: cw.windspeed,
          rain: rainProb,
          hourly: data.hourly,
          daily: data.daily
        };

        this.updateWeatherUI(data.daily);
      }
    } catch (e) {
      console.warn("Weather API offline, using cached signals", e);
      const statusDesc = document.getElementById('status-desc');
      if (statusDesc) statusDesc.textContent = "⚠️ Live weather data unavailable. Please check your internet connection or refresh weather data.";
      this.updateWeatherUI();
    }
  }

  updateWeatherUI(dailyForecast) {
    document.getElementById('wx-temp').textContent = `${this.currentWeather.temp}°C`;
    document.getElementById('wx-humidity').textContent = `${this.currentWeather.humidity}%`;
    document.getElementById('wx-wind').textContent = `${this.currentWeather.wind} km/h`;
    document.getElementById('wx-rain').textContent = `${this.currentWeather.rain}%`;

    // Render Full Smart Farm Alert Center
    this.renderAlertCenter(dailyForecast);

    // Calculate Safe Pesticide Spray Window Safety Score
    const sprayDot = document.getElementById('spray-dot');
    const sprayHead = document.getElementById('spray-headline');
    const sprayDesc = document.getElementById('spray-detail');

    const isUnsafe = this.currentWeather.wind > 15 || this.currentWeather.rain > 35 || this.currentWeather.temp > 36;
    const lang = i18nData[this.currentLang] || i18nData.en;

    if (isUnsafe) {
      if (sprayDot) sprayDot.className = "spray-dot unsafe";
      if (sprayHead) {
        sprayHead.style.color = "#ef4444";
        sprayHead.textContent = lang.spray_unsafe_title;
      }
      if (sprayDesc) sprayDesc.textContent = lang.spray_unsafe_desc;
    } else {
      if (sprayDot) sprayDot.className = "spray-dot";
      if (sprayHead) {
        sprayHead.style.color = "var(--primary-light)";
        sprayHead.textContent = lang.spray_safe_title;
      }
      if (sprayDesc) sprayDesc.textContent = lang.spray_safe_desc;
    }

    // Render 5-Day Forecast Row
    const forecastRow = document.getElementById('forecast-row');
    if (forecastRow) {
      const days = ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5'];
      forecastRow.innerHTML = days.map((d, idx) => {
        const maxT = dailyForecast?.temperature_2m_max ? Math.round(dailyForecast.temperature_2m_max[idx]) : (28 + idx);
        const rainP = dailyForecast?.precipitation_probability_max ? dailyForecast.precipitation_probability_max[idx] : (idx * 10);
        return `
          <div style="background:rgba(0,0,0,0.3); border:1px solid var(--border-glass); border-radius:8px; padding:0.5rem;">
            <div style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">${d}</div>
            <div style="font-size:0.95rem; font-weight:800; margin:0.2rem 0;">${maxT}°C</div>
            <div style="font-size:0.7rem; color:${rainP > 40 ? '#f87171' : 'var(--primary-light)'};"><i class="fa-solid fa-droplet"></i> ${rainP}%</div>
          </div>
        `;
      }).join('');
    }

    this.renderAlertHistory();
  }

  renderAlertCenter(dailyForecast) {
    const { temp, humidity, wind, rain } = this.currentWeather;

    // 1. Climate Risk Progress Bars
    const rainRisk = Math.min(100, Math.max(0, rain));
    const windRisk = Math.min(100, Math.round((wind / 35) * 100));
    const heatRisk = Math.min(100, Math.round((temp / 42) * 100));
    const moistureRisk = Math.min(100, Math.max(0, humidity));

    const setRiskBar = (valId, barId, val, unit) => {
      const valElem = document.getElementById(valId);
      const barElem = document.getElementById(barId);
      const category = val > 65 ? 'HIGH' : val > 35 ? 'MEDIUM' : 'LOW';
      const catClass = val > 65 ? 'high' : val > 35 ? 'med' : 'low';
      if (valElem) valElem.textContent = `${val}${unit} ${category}`;
      if (barElem) {
        barElem.style.width = `${val}%`;
        barElem.className = `risk-bar-fill ${catClass}`;
      }
    };

    setRiskBar('risk-rain-val', 'risk-rain-bar', rainRisk, '%');
    setRiskBar('risk-wind-val', 'risk-wind-bar', windRisk, '%');
    setRiskBar('risk-heat-val', 'risk-heat-bar', heatRisk, '%');
    setRiskBar('risk-moisture-val', 'risk-moisture-bar', moistureRisk, '%');

    // 2. Generate Active Agricultural Warnings List
    const alerts = [];

    // Rain Alert
    if (rain >= 60) {
      alerts.push({
        priority: 1,
        severity: 'critical',
        icon: '🔴 🌧️',
        title: 'HEAVY RAINFALL WARNING',
        desc: `Heavy rainfall expected with ${rain}% probability. Chemical spray wash-off will cause financial loss.`,
        recommendation: '🌧️ Avoid pesticide and fertilizer application to prevent chemical wash-off. Secure harvested produce.',
        timeframe: 'Next 24 Hours'
      });
    } else if (rain >= 35) {
      alerts.push({
        priority: 2,
        severity: 'warning',
        icon: '🟡 🌦️',
        title: 'MODERATE RAIN RISK',
        desc: `Rain probability is elevated at ${rain}%. Moisture may affect foliar chemical absorption.`,
        recommendation: '☔ Consider postponing chemical spraying until dry weather.',
        timeframe: 'Next 12 Hours'
      });
    } else {
      alerts.push({
        priority: 3,
        severity: 'safe',
        icon: '🟢 🌤️',
        title: 'LOW RAIN RISK',
        desc: `Rain probability is low at ${rain}%. Field conditions are dry and stable.`,
        recommendation: '🌱 Favourable window for general field maintenance and harvesting.',
        timeframe: 'Next 24 Hours'
      });
    }

    // Wind Alert
    if (wind > 20) {
      alerts.push({
        priority: 1,
        severity: 'critical',
        icon: '🔴 💨',
        title: 'HIGH WIND SQUALL ALERT',
        desc: `Strong wind speed of ${wind} km/h detected. Spray drift will damage surrounding crops.`,
        recommendation: '🚫 High wind speed. Postpone chemical spraying immediately.',
        timeframe: 'Current Sensor Signal'
      });
    } else if (wind > 14) {
      alerts.push({
        priority: 2,
        severity: 'warning',
        icon: '🟡 🍃',
        title: 'MODERATE WIND DRIFT ALERT',
        desc: `Wind speed is ${wind} km/h. Minor drift potential during chemical spraying.`,
        recommendation: '💨 Spray during calm early morning hours using low-drift nozzles.',
        timeframe: 'Current Sensor Signal'
      });
    } else {
      alerts.push({
        priority: 3,
        severity: 'safe',
        icon: '🟢 🌿',
        title: 'GOOD SPRAYING CONDITIONS',
        desc: `Wind speed is low at ${wind} km/h. Suitable for foliar spraying.`,
        recommendation: '🟢 Weather conditions are currently suitable for spraying. Avoid spraying if conditions change.',
        timeframe: 'Optimal Window'
      });
    }

    // Heat / Temperature Alert
    if (temp > 35) {
      alerts.push({
        priority: 1,
        severity: 'critical',
        icon: '🔴 🌡️',
        title: 'HIGH TEMPERATURE ALERT',
        desc: `Air temperature has reached ${temp}°C. Rapid soil moisture evaporation occurring.`,
        recommendation: '💧 High temperatures increase crop water requirements. Check soil moisture and irrigate immediately.',
        timeframe: 'Peak Midday Heat'
      });
    } else if (temp > 30) {
      alerts.push({
        priority: 2,
        severity: 'warning',
        icon: '🟡 ☀️',
        title: 'ELEVATED HEAT STRESS',
        desc: `Temperature is ${temp}°C. Monitor crops for wilting signs.`,
        recommendation: '💧 Maintain adequate soil moisture levels via early drip irrigation.',
        timeframe: 'Afternoon Period'
      });
    }

    // Humidity / Fungal Alert
    if (humidity > 70) {
      alerts.push({
        priority: 2,
        severity: 'warning',
        icon: '🟡 🦠',
        title: 'HIGH FUNGAL HUMIDITY ALERT',
        desc: `Relative humidity is high at ${humidity}%. Fungal spore germination risk is elevated.`,
        recommendation: '🐛 Monitor crops for pest and fungal activity in dense leaf canopy.',
        timeframe: 'Humid Evening Window'
      });
    }

    // Sort Alerts (Critical 1 -> Warning 2 -> Safe 3)
    alerts.sort((a, b) => a.priority - b.priority);

    // Render Alert Feed Cards
    const feedElem = document.getElementById('alert-feed-list');
    if (feedElem) {
      feedElem.innerHTML = alerts.map(a => `
        <div class="alert-feed-card ${a.severity}">
          <div class="alert-card-head">
            <div class="alert-card-title">${a.icon} ${a.title}</div>
            <span class="alert-badge ${a.severity}">${a.severity}</span>
          </div>
          <div class="alert-card-desc">${a.desc}</div>
          <div class="alert-card-rec"><i class="fa-solid fa-lightbulb"></i> Action: ${a.recommendation}</div>
        </div>
      `).join('');
    }

    // 3. Overall Status Banner & "What Should I Do Now?" Hero Card
    const bannerElem = document.getElementById('alert-status-banner');
    const statusTitle = document.getElementById('status-title');
    const statusDesc = document.getElementById('status-desc');
    const actionNowText = document.getElementById('action-now-text');

    const topAlert = alerts[0];
    this.currentPrimaryAlert = topAlert;

    if (topAlert.severity === 'critical') {
      if (bannerElem) bannerElem.className = 'alert-status-banner critical';
      if (statusTitle) statusTitle.textContent = '🔴 CRITICAL FARM ALERT';
      if (statusDesc) statusDesc.textContent = topAlert.desc;
      if (actionNowText) actionNowText.textContent = `🚫 ${topAlert.recommendation}`;
    } else if (topAlert.severity === 'warning') {
      if (bannerElem) bannerElem.className = 'alert-status-banner warning';
      if (statusTitle) statusTitle.textContent = '🟡 FARM CONDITIONS NEED ATTENTION';
      if (statusDesc) statusDesc.textContent = topAlert.desc;
      if (actionNowText) actionNowText.textContent = `⚠️ ${topAlert.recommendation}`;
    } else {
      if (bannerElem) bannerElem.className = 'alert-status-banner safe';
      if (statusTitle) statusTitle.textContent = '🟢 FARM CONDITIONS LOOK GOOD';
      if (statusDesc) statusDesc.textContent = 'Weather signals indicate stable field conditions. Proceed with regular crop monitoring.';
      if (actionNowText) actionNowText.textContent = '🌱 Conditions are suitable for field inspection and routine crop maintenance.';
    }

    // Save Top Critical/Warning Alert to Recent Alerts History
    if (topAlert.severity !== 'safe') {
      this.saveAlertToHistory(topAlert);
    }

    // 4. Render 24-Hour Timeline Grid
    const timelineElem = document.getElementById('timeline-24h-grid');
    if (timelineElem) {
      const morningTemp = Math.round(temp - 2);
      const afternoonTemp = Math.round(temp + 3);
      const eveningTemp = Math.round(temp);
      const nightTemp = Math.round(temp - 4);

      const afternoonAction = (wind > 15 || rain > 40)
        ? { class: 'critical', text: '🔴 Avoid pesticide spraying' }
        : { class: 'warning', text: '🟡 Monitor peak sun heat' };

      timelineElem.innerHTML = `
        <div class="timeline-card">
          <div class="timeline-period">🌅 Morning</div>
          <div class="timeline-wx">${morningTemp}°C | Rain ${Math.max(0, rain - 10)}%</div>
          <div class="timeline-action safe">🟢 Suitable for field inspection</div>
        </div>
        <div class="timeline-card">
          <div class="timeline-period">☀️ Afternoon</div>
          <div class="timeline-wx">${afternoonTemp}°C | Rain ${rain}%</div>
          <div class="timeline-action ${afternoonAction.class}">${afternoonAction.text}</div>
        </div>
        <div class="timeline-card">
          <div class="timeline-period">🌙 Evening</div>
          <div class="timeline-wx">${eveningTemp}°C | Wind ${wind} km/h</div>
          <div class="timeline-action warning">🟡 Check drainage & crop protection</div>
        </div>
        <div class="timeline-card">
          <div class="timeline-period">🌌 Night</div>
          <div class="timeline-wx">${nightTemp}°C | Hum ${humidity}%</div>
          <div class="timeline-action safe">🟢 Rest period & moisture retention</div>
        </div>
      `;
    }
  }

  // Speak Primary Alert
  speakPrimaryAlert() {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech not supported on this browser.");
      return;
    }
    window.speechSynthesis.cancel();

    const alert = this.currentPrimaryAlert;
    const msg = alert 
      ? `Farm Alert: ${alert.title}. ${alert.desc}. Recommended Action: ${alert.recommendation}`
      : "Farm conditions look good. Weather is stable and safe for field inspection.";

    const utterance = new SpeechSynthesisUtterance(msg);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  // Alert History Management
  saveAlertToHistory(alertObj) {
    try {
      let history = JSON.parse(localStorage.getItem('agri_alert_history') || '[]');
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateStr = new Date().toLocaleDateString([], { month: 'short', day: 'numeric' });

      // Prevent duplicate consecutive entries
      if (history.length > 0 && history[0].title === alertObj.title) return;

      history.unshift({
        title: alertObj.title,
        severity: alertObj.severity,
        time: `${dateStr}, ${nowStr}`
      });

      if (history.length > 10) history = history.slice(0, 10);
      localStorage.setItem('agri_alert_history', JSON.stringify(history));
    } catch (e) {
      console.warn("Could not save alert history", e);
    }
  }

  renderAlertHistory() {
    const listElem = document.getElementById('history-list');
    if (!listElem) return;
    try {
      const history = JSON.parse(localStorage.getItem('agri_alert_history') || '[]');
      if (history.length === 0) {
        listElem.innerHTML = `<div style="font-size:0.78rem; color:var(--text-muted); text-align:center; padding:0.4rem;">No recent warning history recorded.</div>`;
        return;
      }
      listElem.innerHTML = history.map(item => `
        <div class="history-item">
          <span>${item.severity === 'critical' ? '🔴' : '🟡'} ${item.title}</span>
          <span style="font-size:0.72rem; color:var(--text-dim);">${item.time}</span>
        </div>
      `).join('');
    } catch (e) {
      listElem.innerHTML = `<div style="font-size:0.78rem; color:var(--text-muted);">History empty</div>`;
    }
  }

  clearAlertHistory() {
    localStorage.removeItem('agri_alert_history');
    this.renderAlertHistory();
  }

  // 4. Image Upload & Disease Diagnostics
  loadSample(key) {
    const data = diseaseDatabase[key] || diseaseDatabase.tomato;
    const previewBox = document.getElementById('preview-box');
    const previewImg = document.getElementById('preview-img');

    previewBox.classList.add('active', 'scanning');
    
    const sampleImgs = {
      tomato: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?w=500&auto=format&fit=crop",
      cotton: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=500&auto=format&fit=crop",
      wheat: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500&auto=format&fit=crop",
      rice: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?w=500&auto=format&fit=crop",
      healthy: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=500&auto=format&fit=crop"
    };

    previewImg.src = sampleImgs[key] || sampleImgs.tomato;

    setTimeout(() => {
      previewBox.classList.remove('scanning');
      this.displayDiagnosis(data);
    }, 1000);
  }

  handleFileUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const previewBox = document.getElementById('preview-box');
      const previewImg = document.getElementById('preview-img');
      previewImg.src = e.target.result;
      previewBox.classList.add('active', 'scanning');

      setTimeout(() => {
        previewBox.classList.remove('scanning');
        this.displayDiagnosis(diseaseDatabase.tomato);
      }, 1200);
    };
    reader.readAsDataURL(file);
  }

  // Search Crop / Disease via Search Input Bar
  searchCropDisease() {
    const query = document.getElementById('disease-search-input')?.value.toLowerCase().trim();
    if (!query) return;

    let matched = null;
    if (query.includes('wheat') || query.includes('rust') || query.includes('yellow')) matched = diseaseDatabase.wheat;
    else if (query.includes('cotton') || query.includes('curl') || query.includes('virus')) matched = diseaseDatabase.cotton;
    else if (query.includes('rice') || query.includes('paddy') || query.includes('blast')) matched = diseaseDatabase.rice;
    else if (query.includes('healthy') || query.includes('green') || query.includes('maize')) matched = diseaseDatabase.healthy;
    else matched = diseaseDatabase.tomato;

    this.displayDiagnosis(matched);
  }

  displayDiagnosis(data) {
    const diagCard = document.getElementById('diagnosis-card');
    document.getElementById('diag-disease').textContent = data.name;
    document.getElementById('diag-crop').textContent = data.scientific;
    const sevBadge = document.getElementById('diag-severity');
    sevBadge.textContent = data.severityText;
    sevBadge.className = `severity-badge ${data.severity}`;

    document.getElementById('diag-desc').textContent = data.desc;
    document.getElementById('diag-organic').textContent = data.organic;
    document.getElementById('diag-chemical').textContent = data.chemical;

    diagCard.classList.add('active');
  }

  // 5. Mandi Rates & Currency Toggle (₹ INR & $ USD)
  setCurrency(curr) {
    this.currentCurrency = curr;
    document.getElementById('btn-inr').classList.toggle('active', curr === 'INR');
    document.getElementById('btn-usd').classList.toggle('active', curr === 'USD');
    this.renderMandiRates();
  }

  renderMandiRates(filterText = '') {
    const tbody = document.getElementById('mandi-table-body');
    if (!tbody) return;

    const filtered = mandiRatesData.filter(item => 
      item.crop.toLowerCase().includes(filterText.toLowerCase()) ||
      item.variety.toLowerCase().includes(filterText.toLowerCase())
    );

    tbody.innerHTML = filtered.map(item => {
      const inrDisplay = `₹ ${item.priceINR.toLocaleString('en-IN')}`;
      const usdDisplay = `$ ${item.priceUSD.toLocaleString('en-US')}`;

      return `
        <tr>
          <td>
            <div class="crop-cell">
              <div class="crop-icon-chip"><i class="fa-solid fa-wheat-awn"></i></div>
              <span>${item.crop}</span>
            </div>
          </td>
          <td>${item.variety}</td>
          <td class="price-inr" style="${this.currentCurrency === 'INR' ? 'font-size:1.05rem; color:#34d399; font-weight:700;' : 'opacity:0.75;'}">${inrDisplay}</td>
          <td class="price-usd" style="${this.currentCurrency === 'USD' ? 'font-size:1.05rem; color:#f59e0b; font-weight:700;' : 'opacity:0.75;'}">${usdDisplay}</td>
          <td class="${item.trendClass}">${item.trend}</td>
          <td><span style="background:rgba(255,255,255,0.05); padding:0.25rem 0.6rem; border-radius:6px; font-size:0.8rem; color:var(--text-muted);">${item.advisory}</span></td>
        </tr>
      `;
    }).join('');
  }

  filterCrops() {
    const val = document.getElementById('crop-search-input')?.value || '';
    this.renderMandiRates(val);
  }

  // 6. Interactive AI Agronomist Chat
  sendChatMessage() {
    const input = document.getElementById('chat-input');
    const query = input?.value.trim();
    if (!query) return;

    const chatBox = document.getElementById('chat-box');
    
    // User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-bubble user';
    userMsg.textContent = query;
    chatBox.appendChild(userMsg);

    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    // AI Response Generation
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-bubble bot';
      botMsg.innerHTML = this.generateAIResponse(query);
      chatBox.appendChild(botMsg);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 600);
  }

  generateAIResponse(query) {
    const q = query.toLowerCase();
    if (q.includes('urea') || q.includes('fertilizer') || q.includes('nitrogen')) {
      return "💡 <strong>Fertilizer Recommendation:</strong> For 1 acre of Paddy Rice or Wheat, apply 45 kg Urea in 3 split doses (Basal dose at planting, Tillering stage at 21 days, Panicle initiation at 42 days). Pair with Neem-coated Urea to prevent nitrogen leaching.";
    } else if (q.includes('price') || q.includes('rate') || q.includes('mandi') || q.includes('rupee') || q.includes('dollar')) {
      return "📈 <strong>Mandi Price Outlook:</strong> Wheat & Paddy Basmati prices are trending UP by 2-3% this week (₹4,200/Quintal / $503/MT). Cotton prices have stabilized around ₹7,150/Quintal ($856/MT). Hold your produce if dry storage is available.";
    } else if (q.includes('water') || q.includes('irrigation')) {
      return "💧 <strong>Smart Irrigation Advisory:</strong> Current soil moisture evapotranspiration is moderate. Based on live humidity (68%), apply 3cm depth drip irrigation early morning to avoid fungal spore growth.";
    } else {
      return `🌱 <strong>Agronomist Analysis:</strong> Regarding "<em>${query}</em>", we recommend maintaining optimal N-P-K 4:2:1 ratio, inspecting leaf undersides for aphid/whitefly vectors, and checking our Safe Spray Window before chemical application.`;
    }
  }

  // 7. Yield & Income Simulator
  calculateYield() {
    const crop = document.getElementById('sim-crop').value;
    const acres = parseFloat(document.getElementById('sim-acres').value) || 1;
    const soil = document.getElementById('sim-soil').value;
    const water = document.getElementById('sim-water').value;

    const baseYieldPerAcre = { wheat: 18, rice: 22, cotton: 9, tomato: 120, maize: 24 };
    const basePriceINR = { wheat: 2650, rice: 4200, cotton: 7150, tomato: 1850, maize: 2180 };

    let multiplier = 1.0;
    if (soil === 'black' || soil === 'alluvial') multiplier += 0.15;
    if (water === 'drip') multiplier += 0.20;
    if (water === 'rain') multiplier -= 0.25;

    const totalQuintals = (baseYieldPerAcre[crop] || 15) * acres * multiplier;
    const totalRevINR = totalQuintals * (basePriceINR[crop] || 2000);
    const totalRevUSD = Math.round(totalRevINR / USD_TO_INR);

    document.getElementById('res-yield-val').textContent = `${totalQuintals.toFixed(1)} Quintals (${(totalQuintals * 0.1).toFixed(1)} Tons)`;
    document.getElementById('res-revenue-val').textContent = `₹ ${Math.round(totalRevINR).toLocaleString('en-IN')} ($ ${totalRevUSD.toLocaleString('en-US')})`;

    document.getElementById('yield-result').style.display = 'block';
  }

  // 8. Multi-Language Switcher
  setLanguage(lang) {
    if (!i18nData[lang]) lang = 'en';
    this.currentLang = lang;
    const dict = i18nData[lang];

    document.querySelectorAll('[data-i18n]').forEach(elem => {
      const key = elem.getAttribute('data-i18n');
      if (dict[key]) {
        elem.textContent = dict[key];
      }
    });

    // Update Weather Advisory text
    this.updateWeatherUI();
  }

  // 9. Speech Synthesizer Voice Reader
  speakAdvisory() {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech not supported on this browser.");
      return;
    }

    window.speechSynthesis.cancel(); // Stop any active speech

    const isUnsafe = this.currentWeather.wind > 15 || this.currentWeather.rain > 35;
    const text = isUnsafe 
      ? `Attention farmer: It is unsafe to spray pesticides today due to high wind speed of ${this.currentWeather.wind} kilometers per hour.`
      : `Agronomic Update: Weather is optimal. Temperature is ${this.currentWeather.temp} degrees, humidity ${this.currentWeather.humidity} percent. It is safe to spray crop medicine now.`;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  // 10. Settings & Accessibility
  toggleSettings(show) {
    const modal = document.getElementById('modal-settings');
    if (modal) modal.classList.toggle('active', show);
  }

  toggleHighContrast(enable) {
    document.body.classList.toggle('high-contrast', enable);
  }
}

// Instantiate App globally
window.app = new AgriApp();
