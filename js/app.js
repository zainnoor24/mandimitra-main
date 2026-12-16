/**
 * MANDIMITRA - SMART MANDI STALL BOOKING PLATFORM
 * Senior UI/UX Architecture & State Engine
 * Survey-Backed Data: Mir Alam Mandi, Hyderabad
 */

// -------------------------------------------------------------------------
// 1. I18N DICTIONARY (Telugu, Hindi, English)
// -------------------------------------------------------------------------
const translations = {
  en: {
    tagline: "Your Stall. Your Space. Your Mandi.",
    voiceGuide: "Voice Guide: ",
    login: "Login",
    register: "Register",
    logout: "Logout",
    heroLocationBadge: "Live at Mir Alam Mandi, Hyderabad",
    heroHeadline: "Don't wait in line for a stall. Book your space in advance.",
    heroSubheadline: "Designed specifically for local vegetable vendors, farmers, and daily traders. Reserve your preferred stall in under 60 seconds with simple UPI or cash recording.",
    bookYourStall: "Book Your Stall",
    bookStallNow: "Book Your Stall Now",
    newVendorRegister: "New Vendor Register",
    guaranteedSpot: "Guaranteed Allocation",
    zeroCommission: "Hidden Platform Fee",
    supportedLangs: "Telugu, Hindi & English",
    availableNow: "Stalls Free",
    reservedNow: "Reserved (Hold)",
    occupiedNow: "Occupied",
    viewFullMap: "View Full Stall Layout →",
    howItWorksTitle: "How MandiMitra Works",
    howItWorksSub: "4 effortless steps to guarantee your market spot before leaving home",
    step1Title: "Quick Mobile Login",
    step1Desc: "Sign in with your mobile number. No complex email addresses or passwords needed.",
    step2Title: "Choose Your Stall",
    step2Desc: "Pick green spots on the visual map. See stall sizes, shed shade, and price upfront.",
    step3Title: "Pay via UPI or Cash",
    step3Desc: "Scan the instant QR code via PhonePe/GPay or choose cash payment recorded at mandi gate.",
    step4Title: "Walk in with Dignity",
    step4Desc: "Show your digital pass on SMS/screen. Your spot is reserved without morning fights.",
    vendorBenefitsTitle: "Solving Real Field Challenges",
    vendorBenefitsSub: "Surveyed and co-designed with vegetable farmers at Mir Alam Mandi",
    benefit1Title: "No More 3:00 AM Rush",
    benefit1Desc: "Stop losing sleep rushing to the mandi in pitch dark just to claim a decent selling spot.",
    benefit2Title: "Full Telugu & Hindi Voice",
    benefit2Desc: "Every button can speak to you aloud. Simple layouts built for everyone regardless of literacy.",
    benefit3Title: "Zero Payment Hassles",
    benefit3Desc: "Integrated UPI demo plus cash receipt ledger. No customer arguments over exact change.",
    benefit4Title: "Protected Daily Space",
    benefit4Desc: "Your allocated stall is locked. Admin oversight prevents duplicate occupation and disputes.",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Common questions answered for farmers & mandi vendors",
    faq1Q: "What happens if I don't have a smartphone?",
    faq1A: "You can register once with the Mandi Seva Kendra desk at the entrance. The market supervisor will issue an instant printed ticket and record your cash payment.",
    faq2Q: "How long is a stall held while making a payment?",
    faq2A: "When you select an available stall, it is locked in orange status for 5 minutes. If payment isn't completed, it automatically unlocks for other vendors.",
    faq3Q: "Can I cancel my stall if my produce truck is delayed?",
    faq3A: "Yes, cancellations made up to 2 hours before mandi trading hours receive a full 100% refund or next-day credit.",
    needHelpHeading: "Need help booking your stall?",
    needHelpText: "Call the Mir Alam Mandi Helpdesk or visit Counter #1 near the Main Gate.",
    backToHome: "Back to Home",
    reserveStallHeader: "Select & Reserve Your Mandi Stall",
    reserveStallSub: "Mir Alam Mandi, Pathar Gatti — Live Real-Time Availability",
    statusAvailable: "Available (Green)",
    statusReserved: "Reserved (Orange - 5m)",
    statusOccupied: "Occupied (Red)",
    filterZone: "Filter Zone:",
    selectStallPrompt: "Select an Available Stall",
    selectStallPromptSub: "Tap any green stall on the map to inspect its size, shade cover, daily rent and reserve it.",
    stallSize: "Stall Dimensions:",
    stallShelter: "Cover / Shelter:",
    suitableFor: "Best Suited For:",
    dailyRent: "Daily Mandi Fee:",
    proceedToBook: "Proceed to Book Stall",
    cancelSelection: "Clear Selection",
    welcomeVendor: "Welcome Back, Partner!",
    bookAnotherStall: "Book Another Stall",
    todaysActivePass: "Today's Active Gate Pass",
    allocatedStall: "Allocated Stall",
    bookingDate: "Date Valid",
    paymentMode: "Payment Status",
    ticketGuideline: "Show this gate pass to the Mandi supervisor between 4:00 AM and 6:00 AM for direct unloading.",
    cancelBookingBtn: "Cancel Booking",
    noActivePassMsg: "You have no active stall booked for today.",
    bookNowBtn: "Book for Tomorrow →",
    bookingHistoryTitle: "Booking History & Receipts",
    colRef: "Pass #",
    colStall: "Stall",
    colDate: "Date",
    colAmount: "Amount",
    colStatus: "Status",
    adminPanelTitle: "Mir Alam Mandi Operations Dashboard",
    adminPanelSub: "Stall inventory management, cash payments recording, and vendor allocation control.",
    addNewStallBtn: "Add New Stall",
    metricTotalStalls: "Total Stalls",
    metricAvailable: "Available Stalls",
    metricReserved: "Temporarily Held",
    metricOccupied: "Occupied / Confirmed",
    metricRevenue: "Today's Revenue",
    tabStallInventory: "Stall Inventory & Control",
    tabActiveBookings: "Live Reservations & Gate Entry",
    tabRegisteredVendors: "Registered Vendors Directory",
    loginHeading: "Vendor Sign In",
    roleVendor: "Vendor / Farmer",
    roleAdmin: "Mandi Supervisor (Admin)",
    mobileNumberLabel: "10-Digit Mobile Number",
    sendOtpBtn: "Send Instant OTP",
    adminUsername: "Supervisor ID",
    adminPassword: "Security Pin / Password",
    loginAdminBtn: "Access Admin Portal",
    otpSentNotice: "Enter the 4-digit code sent via SMS:",
    otpAnyCodeHint: "(Demo: Enter any 4 digits to proceed)",
    verifyLoginBtn: "Verify & Enter",
    newVendorPrompt: "New to MandiMitra?",
    registerLink: "Create New Account",
    regHeading: "Vendor Registration",
    regFullName: "Full Name / వ్యాపారి పేరు",
    regMobile: "Mobile Phone Number",
    regCategory: "Produce / Business Category",
    catVeg: "Fresh Vegetables (టమోటా, ఉల్లిపాయలు, బంగాళాదుంపలు)",
    catGreens: "Leafy Greens & Herbs (కొత్తిమీర, పాలకూర)",
    catFruits: "Seasonal Fruits (పండ్లు)",
    catFlowers: "Flowers (పూలు)",
    catSpices: "Green Chillies & Ginger / Spices",
    regMandi: "Designated Mandi Location",
    completeRegBtn: "Register Vendor Account",
    alreadyRegistered: "Already registered?",
    loginHere: "Log in directly",
    payModalTitle: "Confirm Stall Booking & Payment",
    selectedStallLabel: "Stall Selected:",
    mandiLocationLabel: "Mandi:",
    bookingDurationLabel: "Reservation For:",
    totalPayableLabel: "Daily Mandi Fee:",
    upiScanHint: "Scan this QR code using any UPI App to lock your stall:",
    payAndShareNotice: "Do the payment here and share the screenshot on this number:",
    demoPaymentNotice: "⚠️ SIMULATION MODE: Click button below to simulate verified UPI approval",
    simulateUpiSuccess: "✓ Simulate UPI Payment Success",
    cashAlertText: "Your stall will be held on provisional status. Please pay exact cash to the supervisor counter at Gate 1 before 5:00 AM.",
    confirmCashReservation: "✓ Reserve with Cash at Gate",
    bookingSuccessTitle: "Stall Reserved Successfully!",
    bookingSuccessSub: "Your space is secured at Mir Alam Mandi. No morning arguments.",
    goHomeBtn: "Go to Home",
    viewDigitalPassBtn: "View My Gate Pass →",
    addStallHeading: "Add New Mandi Stall",
    footerTagline: "Empowering local vegetable sellers and agricultural producers through dignified, transparent, advance stall reservations.",
    navHome: "Home",
    navBookStall: "Book Stall",
    navVendorPortal: "Vendor Portal",
    navAdminPortal: "Supervisor Portal",
    marketLocationTitle: "Mir Alam Mandi Location"
  },
  te: {
    tagline: "మీ స్టాల్. మీ స్థలం. మీ మండి.",
    voiceGuide: "వాయిస్ గైడ్: ",
    login: "లాగిన్",
    register: "నమోదు చేసుకోండి",
    logout: "లాగ్ అవుట్",
    heroLocationBadge: "మీర్ ఆలం మండి, హైదరాబాద్",
    heroHeadline: "స్టాల్ కోసం ఉదయాన్నే క్యూలో నిలబడకండి. మీ స్థలాన్ని ముందే బుక్ చేసుకోండి.",
    heroSubheadline: "కూరగాయల వ్యాపారులు, రైతుల కోసం రూపొందించబడింది. కేవలం 60 సెకన్లలో యూపీఐ లేదా నగదు ద్వారా స్టాల్ రిజర్వ్ చేసుకోండి.",
    bookYourStall: "మీ స్టాల్ బుక్ చేసుకోండి",
    bookStallNow: "ఇప్పుడే స్టాల్ బుక్ చేయండి",
    newVendorRegister: "కొత్త వ్యాపారి నమోదు",
    guaranteedSpot: "ఖచ్చితమైన స్థల హామీ",
    zeroCommission: "ఎటువంటి దాచిన రుసుములు లేవు",
    supportedLangs: "తెలుగు, హిందీ & ఇంగ్లీష్",
    availableNow: "ఖాళీగా ఉన్న స్టాళ్లు",
    reservedNow: "హోల్డ్ లో ఉన్నవి",
    occupiedNow: "బుక్ అయినవి",
    viewFullMap: "మండి లేఅవుట్ చూడండి →",
    howItWorksTitle: "మండిమిత్ర ఎలా పనిచేస్తుంది?",
    howItWorksSub: "ఇంటి నుండి బయలుదేరే ముందే 4 సులభమైన దశల్లో మీ స్థలాన్ని ఖరారు చేసుకోండి",
    step1Title: "మొబైల్ లాగిన్",
    step1Desc: "మీ ఫోన్ నంబర్‌తో లాగిన్ అవ్వండి. పాస్‌వర్డ్‌ల శ్రమ లేదు.",
    step2Title: "స్టాల్ ఎంచుకోండి",
    step2Desc: "మ్యాప్‌లో ఆకుపచ్చ రంగులో ఉన్న ఖాళీ స్టాల్‌ను తాకి ఎంచుకోండి.",
    step3Title: "చెల్లింపు చేయండి",
    step3Desc: "ఫోన్‌పే/గూగుల్‌పే క్యూఆర్ కోడ్ స్కాన్ చేయండి లేదా గేట్ వద్ద నగదు చెల్లించండి.",
    step4Title: "దర్జాగా రండి",
    step4Desc: "ఉదయాన్నే స్థలం కోసం గొడవలు లేకుండా నేరుగా మీ స్టాల్‌లోకి ప్రవేశించండి.",
    vendorBenefitsTitle: "రైతులు మరియు వ్యాపారుల సమస్యలకు పరిష్కారం",
    vendorBenefitsSub: "మీర్ ఆలం మండి వ్యాపారులతో ప్రత్యక్షంగా మాట్లాడి రూపొందించబడింది",
    benefit1Title: "తెల్లవారుజామున 3 గంటల పరుగు ఆపండి",
    benefit1Desc: "చీకట్లో ముందుగా చేరుకోవాల్సిన అవసరం లేదు, మీ స్థలం మీకు సురక్షితం.",
    benefit2Title: "పూర్తి తెలుగు వాయిస్ సహాయం",
    benefit2Desc: "చదువురాని వారైనా సరే వాయిస్ గైడెన్స్ ద్వారా సులభంగా అర్థం చేసుకోవచ్చు.",
    benefit3Title: "యూపీఐ మరియు నగదు రసీదు",
    benefit3Desc: "డిజిటల్ క్యూఆర్ లేదా గేట్ సూపర్వైజర్ వద్ద సులభమైన నగదు రసీదు.",
    benefit4Title: "గ్యారెంటీడ్ స్టాల్ రక్షణ",
    benefit4Desc: "మీరు బుక్ చేసిన స్టాల్ ఇతరులకు కేటాయించబడదు.",
    faqTitle: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
    faqSub: "రైతులు మరియు కూరగాయల వ్యాపారుల సందేహాలు",
    faq1Q: "నా దగ్గర స్మార్ట్‌ఫోన్ లేకపోతే ఏమి చేయాలి?",
    faq1A: "మీరు గేట్ ప్రవేశం వద్ద ఉన్న మండి సేవా కేంద్రాన్ని సంప్రదించవచ్చు. సూపర్వైజర్ నగదు తీసుకొని టికెట్ ఇస్తారు.",
    faq2Q: "స్టాల్ ఎంచుకున్న తర్వాత ఎంత సమయం వరకు రిజర్వ్ ఉంటుంది?",
    faq2A: "మీరు స్టాల్ ఎంచుకున్నాక 5 నిమిషాల పాటు ఆరెంజ్ రంగులో హోల్డ్ చేయబడుతుంది. చెల్లింపు చేయకపోతే ఆటోమేటిక్‌గా రద్దవుతుంది.",
    faq3Q: "కూరగాయల లోడ్ ఆలస్యమైతే క్యాన్సిల్ చేసుకోవచ్చా?",
    faq3A: "అవును, వ్యాపారం ప్రారంభానికి 2 గంటల ముందు రద్దు చేసుకుంటే పూర్తి రుసుము వెనక్కి ఇవ్వబడుతుంది.",
    needHelpHeading: "స్టాల్ బుకింగ్‌లో సహాయం కావాలా?",
    needHelpText: "మీర్ ఆలం మండి హెల్ప్‌డెస్క్‌కు కాల్ చేయండి లేదా గేట్ నంబర్ 1 కౌంటర్ వద్ద కలవండి.",
    backToHome: "హోమ్ పేజీకి తిరిగి వెళ్లండి",
    reserveStallHeader: "మీ మండి స్టాల్‌ను ఎంచుకోండి",
    reserveStallSub: "మీర్ ఆలం మండి, పత్తర్‌గట్టి — లైవ్ స్టాల్ స్థితి",
    statusAvailable: "ఖాళీగా ఉంది (ఆకుపచ్చ)",
    statusReserved: "హోల్డ్ లో ఉంది (నారింజ - 5 నిమి)",
    statusOccupied: "బుక్ అయినది (ఎరుపు)",
    filterZone: "జోన్ ఫిల్టర్:",
    selectStallPrompt: "ఖాళీగా ఉన్న స్టాల్‌ను తాకండి",
    selectStallPromptSub: "మ్యాప్‌లో ఆకుపచ్చ రంగు స్టాల్‌ను తాకి దాని సైజు, నీడ మరియు రోజువారీ అద్దెను చూడండి.",
    stallSize: "స్టాల్ కొలతలు:",
    stallShelter: "నీడ / రక్షణ:",
    suitableFor: "అనువైన సరుకు:",
    dailyRent: "రోజువారీ రుసుము:",
    proceedToBook: "స్టాల్ బుకింగ్‌కు వెళ్లండి",
    cancelSelection: "ఎంపిక రద్దు చేయండి",
    welcomeVendor: "స్వాగతం, మిత్రమా!",
    bookAnotherStall: "మరొక స్టాల్ బుక్ చేయండి",
    todaysActivePass: "ఈరోజు సక్రియ గేట్ పాస్",
    allocatedStall: "కేటాయించిన స్టాల్",
    bookingDate: "తేదీ",
    paymentMode: "చెల్లింపు స్థితి",
    ticketGuideline: "ఉదయం 4:00 నుండి 6:00 గంటల మధ్య మండి సూపర్వైజర్‌కు ఈ పాస్‌ను చూపించి అన్‌లోడ్ చేసుకోండి.",
    cancelBookingBtn: "బుకింగ్ రద్దు చేయండి",
    noActivePassMsg: "ఈరోజు మీకు ఎటువంటి యాక్టివ్ బుకింగ్ లేదు.",
    bookNowBtn: "రేపటి కోసం బుక్ చేసుకోండి →",
    bookingHistoryTitle: "గత బుకింగ్ వివరాలు & రసీదులు",
    colRef: "పాస్ #",
    colStall: "స్టాల్",
    colDate: "తేదీ",
    colAmount: "మొత్తం",
    colStatus: "స్థితి",
    adminPanelTitle: "మీర్ ఆలం మండి నిర్వహణ పోర్టల్",
    adminPanelSub: "స్టాల్ నిల్వ నిర్వహణ, నగదు చెల్లింపు రికార్డింగ్ మరియు వ్యాపారుల పర్యవేక్షణ.",
    addNewStallBtn: "కొత్త స్టాల్ చేర్చండి",
    metricTotalStalls: "మొత్తం స్టాళ్లు",
    metricAvailable: "ఖాళీ స్టాళ్లు",
    metricReserved: "తాత్కాలిక హోల్డ్",
    metricOccupied: "బుక్ అయినవి",
    metricRevenue: "నేటి ఆదాయం",
    tabStallInventory: "స్టాల్ జాబితా & నియంత్రణ",
    tabActiveBookings: "లైవ్ బుకింగ్‌లు & గేట్ ఎంట్రీ",
    tabRegisteredVendors: "నమోదైన వ్యాపారుల డైరెక్టరీ",
    loginHeading: "వ్యాపారి లాగిన్",
    roleVendor: "రైతు / వ్యాపారి",
    roleAdmin: "మండి సూపర్వైజర్ (అడ్మిన్)",
    mobileNumberLabel: "10 అంకెల మొబైల్ నంబర్",
    sendOtpBtn: "ఓటీపీ (OTP) పంపండి",
    adminUsername: "సూపర్వైజర్ ఐడి",
    adminPassword: "పాస్‌వర్డ్",
    loginAdminBtn: "అడ్మిన్ పోర్టల్‌లోకి ప్రవేశించండి",
    otpSentNotice: "మీ ఫోన్‌కు వచ్చిన 4 అంకెల కోడ్‌ను నమోదు చేయండి:",
    otpAnyCodeHint: "(డెమో: ఏవైనా 4 అంకెలు నమోదు చేయండి)",
    verifyLoginBtn: "ధృవీకరించి ప్రవేశించండి",
    newVendorPrompt: "మండిమిత్రకు కొత్తవారా?",
    registerLink: "కొత్త ఖాతా తెరవండి",
    regHeading: "వ్యాపారి నమోదు",
    regFullName: "పూర్తి పేరు",
    regMobile: "మొబైల్ ఫోన్ నంబర్",
    regCategory: "సరుకు రకం",
    catVeg: "కూరగాయలు (టమోటా, ఉల్లిపాయలు, బంగాళాదుంపలు)",
    catGreens: "ఆకుకూరలు (కొత్తిమీర, పాలకూర)",
    catFruits: "పండ్లు",
    catFlowers: "పూలు",
    catSpices: "పచ్చిమిర్చి, అల్లం & మసాలాలు",
    regMandi: "మండి స్థానం",
    completeRegBtn: "ఖాతా నమోదు పూర్తి చేయండి",
    alreadyRegistered: "ఇప్పటికే నమోదు చేసుకున్నారా?",
    loginHere: "నేరుగా లాగిన్ అవ్వండి",
    payModalTitle: "స్టాల్ బుకింగ్ మరియు చెల్లింపు నిర్ధారణ",
    selectedStallLabel: "ఎంచుకున్న స్టాల్:",
    mandiLocationLabel: "మండి స్థానం:",
    bookingDurationLabel: "సమయం:",
    totalPayableLabel: "రోజువారీ రుసుము:",
    upiScanHint: "మీ స్టాల్ లాక్ చేయడానికి క్యూఆర్ కోడ్ స్కాన్ చేయండి:",
    payAndShareNotice: "ఇక్కడ చెల్లింపు చేసి, స్క్రీన్‌షాట్‌ను ఈ నంబర్‌కు పంపండి:",
    demoPaymentNotice: "⚠️ డెమో మోడ్: యూపీఐ చెల్లింపు విజయవంతమైనట్లు చూపించడానికి దిగువ బటన్ నొక్కండి",
    simulateUpiSuccess: "✓ యూపీఐ చెల్లింపును ధృవీకరించండి",
    cashAlertText: "మీ స్టాల్ రిజర్వ్ చేయబడింది. దయచేసి ఉదయం 5 గంటల లోపు గేట్ 1 వద్ద సూపర్వైజర్‌కు నగదు చెల్లించండి.",
    confirmCashReservation: "✓ గేట్ వద్ద నగదుతో బుక్ చేయండి",
    bookingSuccessTitle: "స్టాల్ విజయవంతంగా బుక్ చేయబడింది!",
    bookingSuccessSub: "మీర్ ఆలం మండిలో మీ స్థలం భద్రపరచబడింది. ఉదయం ఎలాంటి గొడవలు ఉండవు.",
    goHomeBtn: "హోమ్‌కు వెళ్లండి",
    viewDigitalPassBtn: "నా గేట్ పాస్ చూడండి →",
    addStallHeading: "కొత్త స్టాల్ చేర్చండి",
    footerTagline: "రైతులు మరియు కూరగాయల వ్యాపారులకు గౌరవప్రదమైన ముందస్తు స్టాల్ బుకింగ్ వేదిక.",
    navHome: "హోమ్",
    navBookStall: "స్టాల్ బుకింగ్",
    navVendorPortal: "వ్యాపారి పోర్టల్",
    navAdminPortal: "అడ్మిన్ పోర్టల్",
    marketLocationTitle: "మీర్ ఆలం మండి చిరునామా"
  },
  hi: {
    tagline: "आपकी दुकान। आपकी जगह। आपकी मंडी।",
    voiceGuide: "आवाज़ सहायता: ",
    login: "लॉग इन",
    register: "पंजीकरण करें",
    logout: "लॉग आउट",
    heroLocationBadge: "मीर आलम मंडी, हैदराबाद में लाइव",
    heroHeadline: "मंडी में दुकान के लिए सुबह लाइन में न लगें। अपनी जगह पहले ही बुक करें।",
    heroSubheadline: "स्थानीय सब्जी विक्रेताओं और किसानों के लिए विशेष रूप से तैयार। 60 सेकंड में यूपीआई या नकद रसीद के साथ अपनी पसंदीदा दुकान आरक्षित करें।",
    bookYourStall: "अपनी दुकान बुक करें",
    bookStallNow: "अभी दुकान बुक करें",
    newVendorRegister: "नया विक्रेता पंजीकरण",
    guaranteedSpot: "पक्की जगह की गारंटी",
    zeroCommission: "कोई छिपा हुआ शुल्क नहीं",
    supportedLangs: "तेलुगु, हिन्दी और अंग्रेज़ी",
    availableNow: "खाली दुकानें",
    reservedNow: "आरक्षित",
    occupiedNow: "बुक हो चुकी",
    viewFullMap: "पूरी मंडी का नक्शा देखें →",
    howItWorksTitle: "मंडीमित्र कैसे काम करता है?",
    howItWorksSub: "घर से निकलने से पहले 4 आसान चरणों में अपनी दुकान सुरक्षित करें",
    step1Title: "आसान मोबाइल लॉगिन",
    step1Desc: "अपने मोबाइल नंबर से लॉगिन करें। किसी पासवर्ड की ज़रूरत नहीं।",
    step2Title: "दुकान चुनें",
    step2Desc: "नक्शे पर हरी दुकानों में से अपनी पसंद का स्थान चुनें।",
    step3Title: "यूपीआई या नकद भुगतान",
    step3Desc: "फोनपे/गूगलपे से क्यूआर स्कैन करें या मंडी गेट पर नकद जमा कराएं।",
    step4Title: "सम्मान से आएं",
    step4Desc: "सुबह-सुबह जगह के लिए झगड़े के बिना सीधे अपनी आरक्षित दुकान पर जाएं।",
    vendorBenefitsTitle: "किसानों और विक्रेताओं की समस्याओं का हल",
    vendorBenefitsSub: "मीर आलम मंडी के सब्जी विक्रेताओं के सुझावों पर आधारित",
    benefit1Title: "सुबह 3:00 बजे की भागदौड़ बंद",
    benefit1Desc: "अंधेरे में जगह हथियाने के लिए भागने की ज़रूरत नहीं, आपकी जगह सुरक्षित है।",
    benefit2Title: "पूरी आवाज़ सहायता",
    benefit2Desc: "कम पढ़े-लिखे विक्रेता भी बोलकर और सुनकर आसानी से इस्तेमाल कर सकते हैं।",
    benefit3Title: "आसान डिजिटल और नकद भुगतान",
    benefit3Desc: "ऑनलाइन क्यूआर कोड या गेट पर नकद रसीद की पूरी सुविधा।",
    benefit4Title: "सुरक्षित व्यापार स्थल",
    benefit4Desc: "आपकी आरक्षित दुकान किसी अन्य को नहीं दी जाएगी।",
    faqTitle: "अक्सर पूछे जाने वाले सवाल (FAQ)",
    faqSub: "सब्जी विक्रेताओं और किसानों के आम सवाल",
    faq1Q: "अगर मेरे पास स्मार्टफ़ोन नहीं है तो क्या होगा?",
    faq1A: "आप मंडी के मुख्य गेट पर बने सेवा केंद्र पर जा सकते हैं। वहां सुपरवाइजर नकद लेकर पर्ची जारी कर देगा।",
    faq2Q: "दुकान चुनने के बाद कितनी देर तक आरक्षित रहती है?",
    faq2A: "दुकान चुनने पर वह 5 मिनट के लिए होल्ड हो जाती है। भुगतान न करने पर स्वतः खाली हो जाती है।",
    faq3Q: "अगर माल आने में देरी हो तो क्या बुकिंग रद्द हो सकती है?",
    faq3A: "हां, मंडी शुरू होने के 2 घंटे पहले तक रद्द करने पर पूरा पैसा वापस मिल जाता है।",
    needHelpHeading: "दुकान बुकिंग में सहायता चाहिए?",
    needHelpText: "मीर आलम मंडी हेल्पलाइन पर कॉल करें या गेट नंबर 1 काउंटर पर आएं।",
    backToHome: "मुख्य पृष्ठ पर लौटें",
    reserveStallHeader: "अपनी मंडी दुकान चुनें और बुक करें",
    reserveStallSub: "मीर आलम मंडी, पत्थर गट्टी — लाइव दुकान स्थिति",
    statusAvailable: "उपलब्ध (हरा)",
    statusReserved: "होल्ड पर (नारंगी - 5 मिनट)",
    statusOccupied: "बुक (लाल)",
    filterZone: "ज़ोन फ़िल्टर:",
    selectStallPrompt: "उपलब्ध हरी दुकान चुनें",
    selectStallPromptSub: "नक्शे पर किसी भी हरी दुकान पर क्लिक करके उसका आकार, शेड और दैनिक किराया देखें।",
    stallSize: "दुकान का आकार:",
    stallShelter: "शेड / छत:",
    suitableFor: "किसके लिए उपयुक्त:",
    dailyRent: "दैनिक मंडी शुल्क:",
    proceedToBook: "दुकान बुक करने के लिए आगे बढ़ें",
    cancelSelection: "चयन रद्द करें",
    welcomeVendor: "स्वागत है, साथी!",
    bookAnotherStall: "दूसरी दुकान बुक करें",
    todaysActivePass: "आज का डिजिटल गेट पास",
    allocatedStall: "आवंटित दुकान",
    bookingDate: "तारीख",
    paymentMode: "भुगतान स्थिति",
    ticketGuideline: "सुबह 4:00 से 6:00 बजे के बीच मंडी सुपरवाइजर को यह पास दिखाकर अपना माल उतारें।",
    cancelBookingBtn: "बुकिंग रद्द करें",
    noActivePassMsg: "आज के लिए आपकी कोई सक्रिय दुकान बुक नहीं है।",
    bookNowBtn: "कल के लिए अभी बुक करें →",
    bookingHistoryTitle: "पिछली बुकिंग और रसीदें",
    colRef: "पास #",
    colStall: "दुकान",
    colDate: "तारीख",
    colAmount: "राशि",
    colStatus: "स्थिति",
    adminPanelTitle: "मीर आलम मंडी प्रबंधन पोर्टल",
    adminPanelSub: "दुकान सूची प्रबंधन, नकद भुगतान रिकॉर्डिंग और विक्रेता आवंटन।",
    addNewStallBtn: "नई दुकान जोड़ें",
    metricTotalStalls: "कुल दुकानें",
    metricAvailable: "उपलब्ध दुकानें",
    metricReserved: "होल्ड पर",
    metricOccupied: "बुक दुकानें",
    metricRevenue: "आज का राजस्व",
    tabStallInventory: "दुकान सूची और नियंत्रण",
    tabActiveBookings: "लाइव बुकिंग और गेट एंट्री",
    tabRegisteredVendors: "पंजीकृत विक्रेता सूची",
    loginHeading: "विक्रेता लॉगिन",
    roleVendor: "विक्रेता / किसान",
    roleAdmin: "मंडी सुपरवाइजर (एडमिन)",
    mobileNumberLabel: "10 अंकों का मोबाइल नंबर",
    sendOtpBtn: "ओटीपी (OTP) भेजें",
    adminUsername: "सुपरवाइजर आईडी",
    adminPassword: "पासवर्ड",
    loginAdminBtn: "एडमिन पोर्टल खोलें",
    otpSentNotice: "एसएमएस द्वारा भेजा गया 4 अंकों का कोड दर्ज करें:",
    otpAnyCodeHint: "(डेमो: आगे बढ़ने के लिए कोई भी 4 अंक डालें)",
    verifyLoginBtn: "सत्यापित करें और प्रवेश करें",
    newVendorPrompt: "मंडीमित्र पर नए हैं?",
    registerLink: "नया खाता बनाएं",
    regHeading: "विक्रेता पंजीकरण",
    regFullName: "पूरा नाम",
    regMobile: "मोबाइल नंबर",
    regCategory: "सामग्री की श्रेणी",
    catVeg: "ताज़ी सब्ज़ियाँ (टमाटर, प्याज, आलू)",
    catGreens: "हरी पत्तेदार सब्ज़ियाँ (धनिया, पालक)",
    catFruits: "फल",
    catFlowers: "फूल",
    catSpices: "हरी मिर्च, अदरक और मसाले",
    regMandi: "मंडी का स्थान",
    completeRegBtn: "खाता बनाएं",
    alreadyRegistered: "पहले से पंजीकृत हैं?",
    loginHere: "सीधे लॉगिन करें",
    payModalTitle: "दुकान बुकिंग और भुगतान की पुष्टि",
    selectedStallLabel: "चुनी गई दुकान:",
    mandiLocationLabel: "मंडी:",
    bookingDurationLabel: "अवधि:",
    totalPayableLabel: "दैनिक मंडी शुल्क:",
    upiScanHint: "अपनी दुकान बुक करने के लिए यूपीआई क्यूआर स्कैन करें:",
    payAndShareNotice: "यहाँ भुगतान करें और स्क्रीनशॉट इस नंबर पर भेजें:",
    demoPaymentNotice: "⚠️ डेमो मोड: सफल यूपीआई भुगतान दिखाने के लिए नीचे क्लिक करें",
    simulateUpiSuccess: "✓ यूपीआई भुगतान की पुष्टि करें",
    cashAlertText: "आपकी दुकान आरक्षित कर ली गई है। कृपया सुबह 5:00 बजे से पहले गेट 1 पर नकद जमा करें।",
    confirmCashReservation: "✓ गेट पर नकद भुगतान के साथ बुक करें",
    bookingSuccessTitle: "दुकान सफलतापूर्वक आरक्षित हो गई!",
    bookingSuccessSub: "मीर आलम मंडी में आपका स्थान पक्का हो गया है।",
    goHomeBtn: "होम पर जाएं",
    viewDigitalPassBtn: "मेरा गेट पास देखें →",
    addStallHeading: "नई दुकान जोड़ें",
    footerTagline: "किसानों और स्थानीय सब्जी विक्रेताओं को पारदर्शी और सम्मानजनक दुकान आवंटन प्रदान करना।",
    navHome: "होम",
    navBookStall: "दुकान बुकिंग",
    navVendorPortal: "विक्रेता पोर्टल",
    navAdminPortal: "एडमिन पोर्टल",
    marketLocationTitle: "मीर आलम मंडी पता"
  }
};

// -------------------------------------------------------------------------
// 2. DEFAULT SEED DATA (Mir Alam Mandi, Hyderabad)
// -------------------------------------------------------------------------
const SEED_STALLS = [
  // Shed A: Vegetables (Tomatoes, Onions, Potatoes, Carrots)
  { id: "S-01", zone: "VEG", size: "8x8 ft", price: 150, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Tomatoes & Onions" },
  { id: "S-02", zone: "VEG", size: "8x8 ft", price: 150, status: "occupied", occupant: "Mohd. Shakeel", shelter: "Tin Shed Cover", category: "Potatoes & Garlic" },
  { id: "S-03", zone: "VEG", size: "8x8 ft", price: 150, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Green Veggies" },
  { id: "S-04", zone: "VEG", size: "8x8 ft", price: 150, status: "reserved", occupant: "Syed Aslam", shelter: "Tin Shed Cover", category: "Carrots & Beans", reservedUntil: Date.now() + 180000 },
  { id: "S-05", zone: "VEG", size: "8x8 ft", price: 150, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Seasonal Veg" },
  { id: "S-06", zone: "VEG", size: "10x10 ft", price: 150, status: "occupied", occupant: "R. Mallesh", shelter: "Heavy Canopy", category: "Wholesale Veggies" },
  { id: "S-07", zone: "VEG", size: "8x8 ft", price: 150, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Tomatoes" },
  { id: "S-08", zone: "VEG", size: "8x8 ft", price: 150, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Cabbage & Cauliflower" },
  { id: "S-09", zone: "VEG", size: "8x8 ft", price: 120, status: "occupied", occupant: "K. Narsimha", shelter: "Tin Shed Cover", category: "Drumsticks & Gourds" },
  { id: "S-10", zone: "VEG", size: "8x8 ft", price: 120, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Onions & Ginger" },
  { id: "S-11", zone: "VEG", size: "10x10 ft", price: 120, status: "available", occupant: null, shelter: "Heavy Canopy", category: "Root Vegetables" },
  { id: "S-12", zone: "VEG", size: "8x8 ft", price: 120, status: "occupied", occupant: "B. Yadagiri", shelter: "Tin Shed Cover", category: "Brinjals & Chillies" },

  // Shed B: Fruits
  { id: "S-13", zone: "FRUIT", size: "10x10 ft", price: 120, status: "available", occupant: null, shelter: "Protected Warehouse Shade", category: "Mangoes & Bananas" },
  { id: "S-14", zone: "FRUIT", size: "10x10 ft", price: 120, status: "occupied", occupant: "Mirza Baig", shelter: "Protected Warehouse Shade", category: "Papaya & Melons" },
  { id: "S-15", zone: "FRUIT", size: "10x10 ft", price: 120, status: "available", occupant: null, shelter: "Protected Warehouse Shade", category: "Citrus & Apples" },
  { id: "S-16", zone: "FRUIT", size: "10x10 ft", price: 120, status: "reserved", occupant: "P. Srinivas", shelter: "Protected Warehouse Shade", category: "Bananas Wholesale", reservedUntil: Date.now() + 240000 },
  { id: "S-17", zone: "FRUIT", size: "8x8 ft", price: 90, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Guavas & Pomegranate" },
  { id: "S-18", zone: "FRUIT", size: "8x8 ft", price: 90, status: "available", occupant: null, shelter: "Tin Shed Cover", category: "Grapes & Watermelon" },

  // Shed C: Leafy Greens & Herbs
  { id: "S-19", zone: "LEAFY", size: "6x6 ft", price: 90, status: "available", occupant: null, shelter: "Misting Cooling Shed", category: "Coriander & Mint" },
  { id: "S-20", zone: "LEAFY", size: "6x6 ft", price: 90, status: "available", occupant: null, shelter: "Misting Cooling Shed", category: "Spinach (Palak) & Methi" },
  { id: "S-21", zone: "LEAFY", size: "6x6 ft", price: 90, status: "occupied", occupant: "S. Begum", shelter: "Misting Cooling Shed", category: "Curry Leaves & Herbs" },
  { id: "S-22", zone: "LEAFY", size: "6x6 ft", price: 90, status: "available", occupant: null, shelter: "Misting Cooling Shed", category: "Sorrel (Gongura) & Greens" },
  { id: "S-23", zone: "LEAFY", size: "8x8 ft", price: 90, status: "available", occupant: null, shelter: "Misting Cooling Shed", category: "Direct Farmer Greens" },
  { id: "S-24", zone: "LEAFY", size: "8x8 ft", price: 90, status: "available", occupant: null, shelter: "Misting Cooling Shed", category: "Fresh Cut Herbs" }
];

const SEED_VENDORS = [
  { id: "V-101", name: "K. Venkatesh", phone: "9876543210", category: "Vegetables", mandi: "Mir Alam Mandi, Hyderabad", regDate: "2026-10-01", bookingsCount: 14 },
  { id: "V-102", name: "Mohd. Shakeel", phone: "9848022338", category: "Vegetables", mandi: "Mir Alam Mandi, Hyderabad", regDate: "2026-10-03", bookingsCount: 22 },
  { id: "V-103", name: "S. Begum", phone: "9121544332", category: "Leafy Greens", mandi: "Mir Alam Mandi, Hyderabad", regDate: "2026-10-05", bookingsCount: 9 },
  { id: "V-104", name: "Mirza Baig", phone: "9988776655", category: "Fruits", mandi: "Mir Alam Mandi, Hyderabad", regDate: "2026-10-06", bookingsCount: 18 }
];

const SEED_BOOKINGS = [
  { ref: "MM-92817", stallId: "S-02", vendorName: "Mohd. Shakeel", vendorPhone: "9848022338", amount: 120, mode: "UPI", status: "CONFIRMED", date: "2026-12-04" },
  { ref: "MM-92818", stallId: "S-14", vendorName: "Mirza Baig", vendorPhone: "9988776655", amount: 160, mode: "CASH", status: "PENDING_CASH", date: "2026-12-04" },
  { ref: "MM-92819", stallId: "S-21", vendorName: "S. Begum", vendorPhone: "9121544332", amount: 90, mode: "UPI", status: "CONFIRMED", date: "2026-12-04" }
];

// -------------------------------------------------------------------------
// 3. APPLICATION STATE STORE (localStorage powered)
// -------------------------------------------------------------------------
let appState = {
  lang: "en",
  voiceEnabled: false,
  currentUser: null, // null or { role: 'vendor'|'admin', ...vendorData }
  stalls: [],
  vendors: [],
  bookings: [],
  rentals: [],
  selectedRentalPlan: 1,
  pendingRental: null,
  activeFilter: "ALL",
  selectedStall: null,
  holdTimerInterval: null,
  pendingPaymentMethod: "UPI"
};

// -------------------------------------------------------------------------
// 4. INITIALIZATION & STORAGE RECONCILIATION
// -------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  loadStateFromStorage();
  syncActiveRentalStalls();
  initLiveClock();
  setupEventListeners();
  renderApp();
  cleanExpiredHolds();
  setInterval(cleanExpiredHolds, 15000); // Check auto-expire holds every 15s
});

function loadStateFromStorage() {
  const storedLang = localStorage.getItem("mandimitra_lang");
  if (storedLang && ["en", "te", "hi"].includes(storedLang)) {
    appState.lang = storedLang;
    document.getElementById("langSelect").value = storedLang;
  }

  const storedVoice = localStorage.getItem("mandimitra_voice");
  appState.voiceEnabled = storedVoice === "true";
  updateVoiceButtonUI();

  const storedStalls = localStorage.getItem("mandimitra_stalls");
  // Official MandiMitra pricing: S-01–S-08 ₹150, S-09–S-16 ₹120, S-17–S-24 ₹90.
  // Apply these rates to existing browser data too, without changing stall status or occupants.
  const officialShedRates = Object.fromEntries(SEED_STALLS.map(stall => [stall.id, stall.price]));
  appState.stalls = storedStalls
    ? JSON.parse(storedStalls).map(stall => ({
        ...stall,
        ...(officialShedRates[stall.id] !== undefined ? { price: officialShedRates[stall.id] } : {})
      }))
    : SEED_STALLS;

  const storedVendors = localStorage.getItem("mandimitra_vendors");
  appState.vendors = storedVendors ? JSON.parse(storedVendors) : SEED_VENDORS;

  const storedBookings = localStorage.getItem("mandimitra_bookings");
  appState.bookings = storedBookings ? JSON.parse(storedBookings) : SEED_BOOKINGS;
  const storedRentals = localStorage.getItem("mandimitra_rentals");
  appState.rentals = storedRentals ? JSON.parse(storedRentals) : [];

  const storedUser = localStorage.getItem("mandimitra_user");
  if (storedUser) {
    try {
      const parsedUser = JSON.parse(storedUser);
      appState.currentUser = parsedUser && ["vendor", "admin"].includes(parsedUser.role) ? parsedUser : null;
    } catch (error) {
      appState.currentUser = null;
      localStorage.removeItem("mandimitra_user");
    }
  } else {
    // New visitors start signed out. They can register or use the demo credentials.
    appState.currentUser = null;
  }

  saveStateToStorage();
}

function saveStateToStorage() {
  localStorage.setItem("mandimitra_lang", appState.lang);
  localStorage.setItem("mandimitra_voice", appState.voiceEnabled ? "true" : "false");
  localStorage.setItem("mandimitra_stalls", JSON.stringify(appState.stalls));
  localStorage.setItem("mandimitra_vendors", JSON.stringify(appState.vendors));
  localStorage.setItem("mandimitra_bookings", JSON.stringify(appState.bookings));
  localStorage.setItem("mandimitra_rentals", JSON.stringify(appState.rentals));
  if (appState.currentUser) {
    localStorage.setItem("mandimitra_user", JSON.stringify(appState.currentUser));
  } else {
    localStorage.removeItem("mandimitra_user");
  }
}

function initLiveClock() {
  const clockEl = document.getElementById("liveClock");
  function tick() {
    const now = new Date();
    clockEl.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  tick();
  setInterval(tick, 1000);
}

function setupEventListeners() {
  // Setup OTP inputs navigation
  const otpInputs = document.querySelectorAll(".otp-digit");
  otpInputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {
      if (e.target.value.length === 1 && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !e.target.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });
  });
}

// -------------------------------------------------------------------------
// 5. VIEW ROUTING & LANGUAGE LOCALIZATION
// -------------------------------------------------------------------------
function navigateTo(viewId) {
  const views = document.querySelectorAll(".page-view");
  views.forEach(v => v.classList.remove("active"));

  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) {
    targetView.classList.add("active");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // View-specific re-renders
  if (viewId === 'booking') {
    renderStallsGrid();
  } else if (viewId === 'vendor-dashboard') {
    renderVendorDashboard();
  } else if (viewId === 'admin-dashboard') {
    renderAdminDashboard();
  } else if (viewId === 'home') {
    updateHeroMetrics();
  }

  // Voice utterance upon view switch
  if (appState.voiceEnabled) {
    speakText(getLocalizedText(viewId === 'home' ? 'heroHeadline' : (viewId === 'booking' ? 'reserveStallHeader' : 'tagline')));
  }
}

function changeLanguage(langCode) {
  appState.lang = langCode;
  saveStateToStorage();
  applyLanguageTranslations();
  renderApp();
  showToast(`Language set to ${langCode === 'te' ? 'తెలుగు' : (langCode === 'hi' ? 'हिन्दी' : 'English')}`);
}

function applyLanguageTranslations() {
  const dict = translations[appState.lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      if (el.tagName === "INPUT" && el.hasAttribute("placeholder")) {
        el.placeholder = dict[key];
      } else {
        el.innerText = dict[key];
      }
    }
  });
  updateVoiceButtonUI();
}

function getLocalizedText(key) {
  const dict = translations[appState.lang] || translations.en;
  return dict[key] || key;
}

// -------------------------------------------------------------------------
// 6. ACCESSIBILITY: WEB SPEECH TEXT-TO-SPEECH (TTS)
// -------------------------------------------------------------------------
function toggleVoiceAssistance() {
  appState.voiceEnabled = !appState.voiceEnabled;
  saveStateToStorage();
  updateVoiceButtonUI();
  if (appState.voiceEnabled) {
    speakText(appState.lang === 'te' ? "మండిమిత్ర వాయిస్ సహాయం ఆన్ చేయబడింది." : (appState.lang === 'hi' ? "मंडीमित्र आवाज़ सहायता चालू है।" : "Voice guidance activated for MandiMitra."));
  }
}

function updateVoiceButtonUI() {
  const btn = document.getElementById("ttsToggleBtn");
  const label = btn.querySelector(".btn-label");
  if (appState.voiceEnabled) {
    btn.classList.add("active");
    label.innerText = (getLocalizedText("voiceGuide") + "ON");
  } else {
    btn.classList.remove("active");
    label.innerText = (getLocalizedText("voiceGuide") + "OFF");
  }
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel(); // Stop active queue
  const utterance = new SpeechSynthesisUtterance(text);
  if (appState.lang === 'te') utterance.lang = 'te-IN';
  else if (appState.lang === 'hi') utterance.lang = 'hi-IN';
  else utterance.lang = 'en-IN';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

// -------------------------------------------------------------------------
// 7. STALL BOOKING VISUAL GRID & INTERACTION
// -------------------------------------------------------------------------
function renderStallsGrid() {
  cleanExpiredHolds();
  const gridEl = document.getElementById("stallsGrid");
  gridEl.innerHTML = "";

  const filteredStalls = appState.stalls.filter(s => {
    if (appState.activeFilter === "ALL") return true;
    return s.zone === appState.activeFilter;
  });

  filteredStalls.forEach(stall => {
    const cell = document.createElement("div");
    cell.className = `stall-cell ${stall.status}`;
    if (appState.selectedStall && appState.selectedStall.id === stall.id) {
      cell.classList.add("selected");
    }

    cell.innerHTML = `
      <span class="stall-num">${stall.id}</span>
      <span class="stall-rate">₹${stall.price}</span>
    `;

    cell.addEventListener("click", () => handleStallClick(stall));
    gridEl.appendChild(cell);
  });

  updateHeroMetrics();
}

function filterStalls(zone, buttonEl) {
  appState.activeFilter = zone;
  document.querySelectorAll(".zone-filters .filter-chip").forEach(c => c.classList.remove("active"));
  if (buttonEl) buttonEl.classList.add("active");
  renderStallsGrid();
}

function handleStallClick(stall) {
  if (stall.status === "occupied") {
    showToast(`Stall ${stall.id} is occupied by ${stall.occupant || 'another vendor'}.`, true);
    if (appState.voiceEnabled) speakText(`Stall ${stall.id} is already occupied.`);
    return;
  }

  if (stall.status === "reserved" && (!stall.isCurrentUserHold)) {
    showToast(`Stall ${stall.id} is temporarily held for another vendor payment.`, true);
    if (appState.voiceEnabled) speakText(`Stall ${stall.id} is temporarily held.`);
    return;
  }

  // Stall is available: Select it
  appState.selectedStall = stall;
  renderStallsGrid();
  renderStallDetailSidebar(stall);

  if (appState.voiceEnabled) {
    speakText(`Selected Stall ${stall.id}. Daily fee is ₹${stall.price}.`);
  }
}

function renderStallDetailSidebar(stall) {
  const emptyState = document.getElementById("sidebarEmptyState");
  const activeState = document.getElementById("sidebarActiveState");

  emptyState.classList.add("hidden");
  activeState.classList.remove("hidden");

  document.getElementById("detailStallId").innerText = stall.id;
  const statusEl = document.getElementById("detailStallStatus");
  statusEl.className = `status-pill status-${stall.status}`;
  statusEl.innerText = stall.status.toUpperCase();

  const zoneNames = {
    VEG: "Shed A (Fresh Vegetables)",
    FRUIT: "Shed B (Seasonal Fruits)",
    LEAFY: "Shed C (Leafy Greens & Herbs)"
  };
  document.getElementById("detailZoneName").innerText = zoneNames[stall.zone] || "General Zone";
  document.getElementById("detailStallSize").innerText = stall.size;
  document.getElementById("detailStallShelter").innerText = stall.shelter;
  document.getElementById("detailStallCategory").innerText = stall.category;
  document.getElementById("detailStallPrice").innerText = `₹${stall.price} / day`;
  updateRentalEstimate();

  const timerBox = document.getElementById("reservationTimerBox");
  if (stall.status === "reserved" && stall.reservedUntil) {
    timerBox.classList.remove("hidden");
    startHoldTimer(stall.reservedUntil);
  } else {
    timerBox.classList.add("hidden");
    clearInterval(appState.holdTimerInterval);
  }
}

function clearSelectedStall() {
  appState.selectedStall = null;
  document.getElementById("sidebarEmptyState").classList.remove("hidden");
  document.getElementById("sidebarActiveState").classList.add("hidden");
  clearInterval(appState.holdTimerInterval);
  renderStallsGrid();
}

function startHoldTimer(targetTimestamp) {
  clearInterval(appState.holdTimerInterval);
  const countdownEl = document.getElementById("timerCountdown");

  function updateTimer() {
    const remainingMs = targetTimestamp - Date.now();
    if (remainingMs <= 0) {
      clearInterval(appState.holdTimerInterval);
      countdownEl.innerText = "00:00";
      cleanExpiredHolds();
      renderStallsGrid();
      clearSelectedStall();
      showToast("Hold reservation expired.", true);
      return;
    }
    const minutes = Math.floor(remainingMs / 60000);
    const seconds = Math.floor((remainingMs % 60000) / 1000);
    countdownEl.innerText = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  updateTimer();
  appState.holdTimerInterval = setInterval(updateTimer, 1000);
}

function cleanExpiredHolds() {
  const now = Date.now();
  let modified = false;
  appState.stalls.forEach(s => {
    if (s.status === "reserved" && s.reservedUntil && s.reservedUntil < now) {
      s.status = "available";
      s.occupant = null;
      delete s.reservedUntil;
      delete s.isCurrentUserHold;
      modified = true;
    }
  });
  if (modified) saveStateToStorage();
}

// -------------------------------------------------------------------------
// 8. BOOKING & PAYMENT WORKFLOW
// -------------------------------------------------------------------------
const RENTAL_PLANS = {
  1: { months: 1, days: 30, rate: 120, label: "1 Month" },
  6: { months: 6, days: 180, rate: 110, label: "6 Months" },
  12: { months: 12, days: 365, rate: 100, label: "12 Months" }
};

function getSelectedRentalPlan() {
  const select = document.getElementById("rentalPlanSelect");
  const selected = select ? select.value : appState.selectedRentalPlan;
  const plan = RENTAL_PLANS[selected] || RENTAL_PLANS[1];
  appState.selectedRentalPlan = selected;
  return plan;
}

function rentalAmounts(stall, plan) {
  const baseRate = Number(stall?.price ?? 120);
  // Rental duration and payment frequency are separate choices.
  const dailyRate = Math.round(Number(plan.rate) * (baseRate / 120));
  const contractTotal = dailyRate * plan.days;
  return { dailyRate, contractTotal, firstPayment: contractTotal, dueNow: contractTotal };
}

function updateRentalEstimate() {
  const plan = getSelectedRentalPlan();
  const stall = appState.selectedStall;
  const amounts = rentalAmounts(stall, plan);
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.innerText = value; };

  // Keep the dropdown price in sync with the currently selected stall.
  const select = document.getElementById("rentalPlanSelect");
  if (select) {
    Object.entries(RENTAL_PLANS).forEach(([key, tier]) => {
      const option = select.querySelector(`option[value="${key}"]`);
      if (!option) return;
      const tierAmounts = rentalAmounts(stall, tier);
      const saving = key === "1" ? "" : key === "6" ? " (Save more)" : " (Best value)";
      option.textContent = `${tier.label} · ₹${tierAmounts.dailyRate}/day${saving}`;
    });
  }

  set("rentalDailyRate", `₹${amounts.dailyRate}`);
  set("rentalContractTotal", `₹${amounts.contractTotal.toLocaleString("en-IN")}`);
  set("rentalFirstPayment", `₹${amounts.firstPayment.toLocaleString("en-IN")}`);
  set("rentalPayNowLabel", "Full amount if paid in advance");
}

function addMonths(date, months) {
  const result = new Date(date);
  const day = result.getDate();
  result.setDate(1);
  result.setMonth(result.getMonth() + months);
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
  result.setDate(Math.min(day, lastDay));
  return result;
}

function syncActiveRentalStalls() {
  const now = new Date();
  const expired = appState.rentals.filter(r => new Date(`${r.endDate}T23:59:59`) < now && r.status !== "PENDING_CASH");
  expired.forEach(r => {
    const stall = appState.stalls.find(s => s.id === r.stallId);
    if (stall && stall.rentalRef === r.ref) {
      stall.status = "available";
      stall.occupant = null;
      delete stall.rentalRef;
    }
    r.status = "EXPIRED";
  });
  appState.rentals.forEach(r => {
    const stall = appState.stalls.find(s => s.id === r.stallId);
    if (!stall) return;
    if (r.status === "ACTIVE") {
      stall.status = "occupied";
      stall.occupant = r.vendorName;
      stall.rentalRef = r.ref;
    } else if (r.status === "PENDING_CASH") {
      // Cash requests hold the stall, but do not occupy/confirm it until a supervisor verifies payment.
      stall.status = "reserved";
      stall.occupant = null;
      stall.rentalRef = r.ref;
    }
  });
  saveStateToStorage();
}

function initiateStallBooking() {
  if (!appState.currentUser || appState.currentUser.role !== 'vendor') {
    showToast("Please log in as a vendor to complete your booking.");
    openLoginModal('vendor');
    return;
  }

  if (!appState.selectedStall) {
    showToast("Please tap on an available stall first.", true);
    return;
  }

  const existingBooking = appState.bookings.find(b =>
    b.vendorPhone === appState.currentUser.phone &&
    ["CONFIRMED", "PENDING_CASH"].includes(b.status) &&
    b.date === new Date().toISOString().split("T")[0]
  );
  if (existingBooking) {
    showToast(`You already have an active booking (${existingBooking.ref}). Cancel it before booking another stall.`, true);
    return;
  }

  const activeRental = appState.rentals.find(r => r.vendorPhone === appState.currentUser.phone && ["ACTIVE", "PENDING_CASH"].includes(r.status));
  if (activeRental) {
    showToast(`You already have an active allocation (${activeRental.ref}) for ${activeRental.stallId}.`, true);
    return;
  }

  // Lock stall into "reserved" hold for 5 minutes
  const stall = appState.stalls.find(s => s.id === appState.selectedStall.id);
  if (stall) {
    stall.status = "reserved";
    stall.reservedUntil = Date.now() + 5 * 60 * 1000; // 5 minutes hold
    stall.isCurrentUserHold = true;
    saveStateToStorage();
    renderStallsGrid();
    renderStallDetailSidebar(stall);
  }

  // Open Payment Modal
  const plan = getSelectedRentalPlan();
  const amounts = rentalAmounts(stall, plan);
  const start = new Date();
  const end = plan.months === 0 ? new Date(start) : addMonths(start, plan.months);
  appState.pendingRental = { plan, amounts, paymentFrequency: "FULL", startDate: start.toISOString().slice(0, 10), endDate: end.toISOString().slice(0, 10) };
  document.getElementById("payStallId").innerText = stall.id;
  document.getElementById("payRentalPlan").innerText = plan.label;
  document.getElementById("payRentalDates").innerText = `${plan.days} ${plan.days === 1 ? "day" : "days"} · ${appState.pendingRental.startDate} to ${appState.pendingRental.endDate}`;
  document.getElementById("payDailyRate").innerText = `₹${amounts.dailyRate}/day`;
  document.getElementById("payContractTotal").innerText = `₹${amounts.contractTotal.toLocaleString("en-IN")}`;
  document.getElementById("payAmount").innerText = `₹${amounts.contractTotal.toLocaleString("en-IN")}`;
  const payNowLabel = document.getElementById("payNowLabel");
  if (payNowLabel) payNowLabel.innerText = "Pay now (full amount):";
  document.querySelectorAll('input[name="paymentFrequency"]').forEach(input => { input.checked = input.value === "FULL"; });
  document.querySelectorAll('.payment-frequency-panel .pay-option').forEach((option, index) => option.classList.toggle("selected", index === 0));
  selectPaymentFrequency("FULL");
  selectPaymentMode("UPI");
  openModal("modalPayment");

  if (appState.voiceEnabled) {
    speakText(`Proceeding to payment for Stall ${stall.id}. Total fee is ₹${stall.price}.`);
  }
}

function selectPaymentFrequency(frequency, element) {
  const pending = appState.pendingRental;
  if (!pending) return;
  pending.paymentFrequency = frequency === "DAILY" ? "DAILY" : "FULL";
  pending.amounts.dueNow = pending.paymentFrequency === "DAILY"
    ? pending.amounts.dailyRate
    : pending.amounts.contractTotal;

  document.querySelectorAll('.payment-frequency-panel .pay-option').forEach(option => option.classList.remove("selected"));
  if (element) element.classList.add("selected");
  else {
    const radio = document.querySelector(`input[name="paymentFrequency"][value="${pending.paymentFrequency}"]`);
    if (radio && radio.closest(".pay-option")) radio.closest(".pay-option").classList.add("selected");
  }
  document.querySelectorAll('input[name="paymentFrequency"]').forEach(input => { input.checked = input.value === pending.paymentFrequency; });

  const daily = pending.paymentFrequency === "DAILY";
  const amountText = `₹${pending.amounts.dueNow.toLocaleString("en-IN")}`;
  const label = document.getElementById("payNowLabel");
  if (label) label.innerText = daily ? "Pay now (1 day's rent):" : "Pay now (full amount):";
  document.getElementById("payAmount").innerText = amountText;
  const note = document.getElementById("paymentFrequencyNote");
  if (note) note.innerText = daily
    ? `Pay ₹${pending.amounts.dailyRate.toLocaleString("en-IN")} now and pay the same daily rent each day during the ${pending.plan.label.toLowerCase()} agreement. Daily collection is manual in this project demo.`
    : `Pay the complete contract value of ₹${pending.amounts.contractTotal.toLocaleString("en-IN")} now. No further rent payment is due for this agreement period.`;
  const upiInstruction = document.getElementById("upiPaymentInstruction");
  if (upiInstruction) upiInstruction.innerText = daily
    ? "Scan this QR code to pay one day's rent. Further daily rent must be paid each day."
    : "Scan this QR code to pay the full rental amount in advance.";
  const cashInstruction = document.getElementById("cashPaymentInstruction");
  if (cashInstruction) cashInstruction.innerText = daily
    ? `Pay ₹${pending.amounts.dueNow.toLocaleString("en-IN")} for one day's rent at the supervisor counter. Further daily rent must be paid each day. Your stall stays on hold until the supervisor verifies this payment.`
    : `Pay ₹${pending.amounts.dueNow.toLocaleString("en-IN")} as the full rental amount at the supervisor counter. Your stall stays on hold until the supervisor verifies this payment.`;
}

function selectPaymentMode(mode, element) {
  appState.pendingPaymentMethod = mode;
  document.querySelectorAll("#paymentModeOptions .pay-option").forEach(opt => opt.classList.remove("selected"));
  if (element) {
    element.classList.add("selected");
  } else {
    const radio = document.querySelector(`input[name="payMode"][value="${mode}"]`);
    if (radio && radio.closest(".pay-option")) radio.closest(".pay-option").classList.add("selected");
  }

  const upiBox = document.getElementById("upiPaymentBox");
  const cashBox = document.getElementById("cashPaymentBox");

  if (mode === "UPI") {
    upiBox.classList.remove("hidden");
    cashBox.classList.add("hidden");
  } else {
    upiBox.classList.add("hidden");
    cashBox.classList.remove("hidden");
  }
}

function confirmPaymentAndFinalize(mode) {
  const stall = appState.stalls.find(s => s.id === appState.selectedStall?.id);
  const pending = appState.pendingRental;
  if (!stall || !pending) return;
  if (stall.status !== "reserved" || !stall.isCurrentUserHold) {
    showToast("This stall is no longer held for you. Please choose another available stall.", true);
    closeModal("modalPayment");
    clearSelectedStall();
    renderStallsGrid();
    return;
  }

  const rentalRef = `MM-R-${Date.now().toString().slice(-8)}`;
  const isCash = mode === "CASH";
  const rental = {
    ref: rentalRef,
    stallId: stall.id,
    vendorName: appState.currentUser.name,
    vendorPhone: appState.currentUser.phone,
    planMonths: pending.plan.months,
    planDays: pending.plan.days,
    planLabel: pending.plan.label,
    dailyRate: pending.amounts.dailyRate,
    contractTotal: pending.amounts.contractTotal,
    monthlyDue: pending.amounts.dueNow,
    amountPaidInitially: pending.amounts.dueNow,
    paymentFrequency: pending.paymentFrequency || "FULL",
    startDate: pending.startDate,
    endDate: pending.endDate,
    mode,
    status: isCash ? "PENDING_CASH" : "ACTIVE",
    createdAt: new Date().toISOString()
  };
  appState.rentals.unshift(rental);
  // A cash selection is only a request. Keep the stall on hold until the supervisor confirms receipt.
  stall.status = isCash ? "reserved" : "occupied";
  stall.occupant = isCash ? null : appState.currentUser.name;
  stall.rentalRef = rentalRef;
  delete stall.reservedUntil;
  delete stall.isCurrentUserHold;
  saveStateToStorage();
  closeModal("modalPayment");

  document.getElementById("successStallId").innerText = stall.id;
  document.getElementById("successVendorName").innerText = appState.currentUser.name;
  const successBadge = document.getElementById("successPayStatus");
  successBadge.innerText = isCash ? "PAYMENT PENDING SUPERVISOR APPROVAL" : (pending.paymentFrequency === "DAILY" ? "FIRST DAY PAID (DEMO)" : "FULL RENT PAID (DEMO)");
  successBadge.className = isCash ? "chip chip-live" : "chip chip-verified";
  document.getElementById("successBookingRef").innerText = rentalRef;
  document.getElementById("successModalTitle").innerText = isCash ? "Cash Payment Request Submitted" : "Stall Rental Request Created!";
  document.getElementById("successModalSub").innerText = isCash
    ? "Your stall is on hold. Visit the mandi supervisor counter and pay in cash. The allocation is confirmed only after the supervisor verifies your payment."
    : "Your selected stall and rental period are recorded in this project demo.";
  openModal("modalSuccess");
  appState.pendingRental = null;
  clearSelectedStall();
  updateHeroMetrics();
  if (appState.voiceEnabled) speakText("Stall rental request created successfully!");
}

// -------------------------------------------------------------------------
// 9. VENDOR DASHBOARD LOGIC
// -------------------------------------------------------------------------
function renderVendorDashboard() {
  if (!appState.currentUser || appState.currentUser.role !== 'vendor') {
    navigateTo('home');
    openLoginModal('vendor');
    return;
  }

  const u = appState.currentUser;
  document.getElementById("dashVendorAvatar").innerText = u.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
  document.getElementById("dashVendorName").innerText = u.name;
  document.getElementById("dashVendorPhone").innerText = `+91 ${u.phone}`;
  document.getElementById("dashVendorCat").innerText = u.category || "Vegetable Farmer";

  // Check active booking for this user
  const userBookings = appState.bookings.filter(b => b.vendorPhone === u.phone);
  const activePass = userBookings.find(b => b.status === "CONFIRMED" || b.status === "PENDING_CASH");

  const passContainer = document.getElementById("activePassContent");
  const noPassContainer = document.getElementById("noActivePassContent");

  if (activePass) {
    passContainer.classList.remove("hidden");
    noPassContainer.classList.add("hidden");

    document.getElementById("ticketBookingRef").innerText = activePass.ref;
    document.getElementById("ticketStallId").innerText = activePass.stallId;
    document.getElementById("ticketDate").innerText = activePass.date;
    const payBadge = document.getElementById("ticketPayStatus");
    payBadge.innerText = activePass.status === "CONFIRMED" ? `PAID (${activePass.mode})` : "PAY CASH AT GATE";
    payBadge.style.background = activePass.status === "CONFIRMED" ? "#27ae60" : "#e67e22";
  } else {
    passContainer.classList.add("hidden");
    noPassContainer.classList.remove("hidden");
  }

  // Render the vendor's long-term stall allocation.
  const rental = appState.rentals.find(r => r.vendorPhone === u.phone && ["ACTIVE", "PENDING_CASH"].includes(r.status));
  const rentalContent = document.getElementById("myRentalContent");
  const rentalBadge = document.getElementById("rentalStatusBadge");
  if (rental) {
    rentalBadge.innerText = rental.status === "ACTIVE" ? "ACTIVE ALLOCATION" : "AWAITING CASH VERIFICATION";
    rentalContent.innerHTML = `
      <div class="my-rental-grid">
        <div><span>Assigned stall</span><strong>${rental.stallId}</strong></div>
        <div><span>Rental plan</span><strong>${rental.planLabel}</strong></div>
        <div><span>Daily rent</span><strong>₹${rental.dailyRate}</strong></div>
        <div><span>Contract value</span><strong>₹${rental.contractTotal.toLocaleString("en-IN")}</strong></div>
        <div><span>${rental.paymentFrequency === "DAILY" ? "Daily rent (paid each day)" : "Paid in advance"}</span><strong>₹${Number(rental.monthlyDue || 0).toLocaleString("en-IN")}</strong></div>
        <div><span>Valid until</span><strong>${rental.endDate}</strong></div>
      </div>
      <div class="rental-reference">Agreement reference: <strong>${rental.ref}</strong> · Payment: ${rental.mode} · Frequency: ${rental.paymentFrequency === "DAILY" ? "Daily" : "Full advance"}</div>
      <p class="rental-plan-note">Demo allocation only. In a real mandi, the supervisor must approve the agreement, collect rent and enforce renewal/cancellation rules.</p>`;
  } else {
    rentalBadge.innerText = "NO ACTIVE RENTAL";
    rentalContent.innerText = "You do not have an active stall rental yet. Choose a 1-month, 6-month, or 12-month agreement, then select full advance or daily rent payment.";
  }

  // Render Table History
  const tbody = document.getElementById("vendorHistoryTableBody");
  tbody.innerHTML = "";

  if (userBookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding: 20px;">No booking history available yet.</td></tr>`;
  } else {
    userBookings.forEach(b => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${b.ref}</strong></td>
        <td><span class="badge-accent">${b.stallId}</span></td>
        <td>${b.date}</td>
        <td>₹${b.amount}</td>
        <td><span class="chip ${b.status === 'CONFIRMED' ? 'chip-verified' : 'chip-live'}">${b.status}</span></td>
      `;
      tbody.appendChild(tr);
    });
  }
}

function cancelCurrentBooking() {
  if (!confirm("Are you sure you want to cancel today's stall booking? Your spot will be made available to other vendors.")) {
    return;
  }

  const u = appState.currentUser;
  const activeIndex = appState.bookings.findIndex(b => b.vendorPhone === u.phone && (b.status === "CONFIRMED" || b.status === "PENDING_CASH"));

  if (activeIndex !== -1) {
    const booking = appState.bookings[activeIndex];
    const stall = appState.stalls.find(s => s.id === booking.stallId);
    if (stall) {
      stall.status = "available";
      stall.occupant = null;
    }
    appState.bookings.splice(activeIndex, 1);
    saveStateToStorage();
    showToast(`Booking ${booking.ref} cancelled successfully.`);
    renderVendorDashboard();
    renderStallsGrid();
  }
}

// -------------------------------------------------------------------------
// 10. ADMIN DASHBOARD LOGIC
// -------------------------------------------------------------------------
function renderAdminDashboard() {
  if (!appState.currentUser || appState.currentUser.role !== 'admin') {
    navigateTo('home');
    openLoginModal('admin');
    return;
  }

  // Update KPI Metrics
  const total = appState.stalls.length;
  const available = appState.stalls.filter(s => s.status === 'available').length;
  const reserved = appState.stalls.filter(s => s.status === 'reserved').length;
  const occupied = appState.stalls.filter(s => s.status === 'occupied').length;

  document.getElementById("metricTotalStalls").innerText = total;
  document.getElementById("metricAvailableStalls").innerText = available;
  document.getElementById("metricReservedStalls").innerText = reserved;
  document.getElementById("metricOccupiedStalls").innerText = occupied;

  // Revenue calculation
  let totalRev = 0;
  let upiRev = 0;
  let cashRev = 0;
  appState.bookings.forEach(b => {
    if (b.status === "CONFIRMED") {
      totalRev += b.amount;
      if (b.mode === "UPI") upiRev += b.amount;
      else cashRev += b.amount;
    }
  });
  // Count the first-month payment for rental agreements only after supervisor verification.
  const todayKey = new Date().toISOString().slice(0, 10);
  appState.rentals.forEach(r => {
    const createdDay = r.verifiedAt ? r.verifiedAt.slice(0, 10) : (r.createdAt || "").slice(0, 10);
    if (r.status === "ACTIVE" && createdDay === todayKey) {
      const paidAmount = Number(r.monthlyDue || 0);
      totalRev += paidAmount;
      if ((r.mode || "").startsWith("CASH")) cashRev += paidAmount;
      else upiRev += paidAmount;
    }
  });

  document.getElementById("metricTotalRevenue").innerText = `₹${totalRev.toLocaleString("en-IN")}`;
  document.getElementById("metricPaymentSplit").innerText = `UPI: ₹${upiRev.toLocaleString("en-IN")} | Cash: ₹${cashRev.toLocaleString("en-IN")}`;

  // Render Tabs
  renderAdminStallsTable();
  renderAdminReservationsTable();
  renderAdminVendorsTable();
}

function switchAdminTab(tabName, btnEl) {
  document.querySelectorAll(".admin-tabs .tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".admin-tab-pane").forEach(p => p.classList.remove("active"));

  if (btnEl) btnEl.classList.add("active");
  const targetPane = document.getElementById(`adminTab-${tabName}`);
  if (targetPane) targetPane.classList.add("active");
}

function renderAdminStallsTable() {
  const tbody = document.getElementById("adminStallsTableBody");
  tbody.innerHTML = "";

  appState.stalls.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${s.id}</strong></td>
      <td>${s.zone}</td>
      <td>${s.size}</td>
      <td>₹${s.price}</td>
      <td><span class="status-pill status-${s.status}">${s.status.toUpperCase()}</span></td>
      <td>${s.occupant || '—'}</td>
      <td>
        <button class="btn-sm btn-outline-danger" onclick="adminDeleteStall('${s.id}')">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function searchStallsTable() {
  const query = document.getElementById("stallSearchInput").value.toLowerCase();
  const rows = document.querySelectorAll("#adminStallsTableBody tr");
  rows.forEach(r => {
    const text = r.innerText.toLowerCase();
    r.style.display = text.includes(query) ? "" : "none";
  });
}

function renderAdminReservationsTable() {
  const tbody = document.getElementById("adminReservationsTableBody");
  tbody.innerHTML = "";

  appState.bookings.forEach(b => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><code>${b.ref}</code></td>
      <td>${b.vendorName}</td>
      <td>${b.vendorPhone}</td>
      <td><span class="badge-accent">${b.stallId}</span></td>
      <td>₹${b.amount}</td>
      <td><strong>${b.mode}</strong></td>
      <td><span class="chip ${b.status === 'CONFIRMED' ? 'chip-verified' : 'chip-live'}">${b.status}</span></td>
      <td>
        ${b.status === 'PENDING_CASH' ? `<button class="btn-sm btn-primary" onclick="adminQuickConfirmCash('${b.ref}')">Confirm Cash</button>` : '✓ Verified'}
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Long-term rental cash requests also appear in the supervisor's existing reservations table.
  appState.rentals.forEach(r => {
    const tr = document.createElement("tr");
    const pending = r.status === "PENDING_CASH";
    tr.innerHTML = `
      <td><code>${r.ref}</code></td>
      <td>${r.vendorName}</td>
      <td>${r.vendorPhone}</td>
      <td><span class="badge-accent">${r.stallId}</span></td>
      <td>₹${Number(r.monthlyDue || 0).toLocaleString("en-IN")} (${r.paymentFrequency === "DAILY" ? "daily" : "full advance"})</td>
      <td><strong>${pending ? "CASH - PENDING" : (r.mode || "UPI")}</strong></td>
      <td><span class="chip ${pending ? 'chip-live' : 'chip-verified'}">${pending ? "PENDING CASH" : r.status}</span></td>
      <td>${pending ? `<button class="btn-sm btn-primary" onclick="adminQuickConfirmRentalCash('${r.ref}')">Confirm Cash</button>` : '✓ Verified'}</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAdminVendorsTable() {
  const tbody = document.getElementById("adminVendorsTableBody");
  tbody.innerHTML = "";

  appState.vendors.forEach(v => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><code>${v.id}</code></td>
      <td><strong>${v.name}</strong></td>
      <td>+91 ${v.phone}</td>
      <td><span class="cat-pill">${v.category}</span></td>
      <td>${v.mandi}</td>
      <td>${v.regDate}</td>
      <td>${v.bookingsCount || 0} bookings</td>
    `;
    tbody.appendChild(tr);
  });
}

function openAddStallModal() {
  openModal("modalAddStall");
}

function handleAdminAddStall(e) {
  e.preventDefault();
  const id = document.getElementById("newStallId").value.trim().toUpperCase();
  const zone = document.getElementById("newStallZone").value;
  const size = document.getElementById("newStallSize").value.trim();
  const price = parseInt(document.getElementById("newStallPrice").value);

  if (appState.stalls.some(s => s.id === id)) {
    showToast(`Stall ${id} already exists!`, true);
    return;
  }

  const newStall = {
    id: id,
    zone: zone,
    size: size,
    price: price,
    status: "available",
    occupant: null,
    shelter: "Standard Mandi Shed",
    category: zone === 'VEG' ? "Fresh Produce" : (zone === 'FRUIT' ? "Fruits" : "Leafy Vegetables")
  };

  appState.stalls.push(newStall);
  saveStateToStorage();
  closeModal("modalAddStall");
  renderAdminDashboard();
  renderStallsGrid();
  showToast(`Stall ${id} created successfully.`);
}

function adminDeleteStall(stallId) {
  if (!confirm(`Are you sure you want to delete stall ${stallId}?`)) return;
  appState.stalls = appState.stalls.filter(s => s.id !== stallId);
  saveStateToStorage();
  renderAdminDashboard();
  renderStallsGrid();
  showToast(`Stall ${stallId} deleted.`);
}

function openCashPaymentModal() {
  const selectEl = document.getElementById("adminPendingResSelect");
  selectEl.innerHTML = "";

  const pendingBookings = appState.bookings.filter(b => b.status === "PENDING_CASH");
  const pendingRentals = appState.rentals.filter(r => r.status === "PENDING_CASH");
  if (pendingBookings.length === 0 && pendingRentals.length === 0) {
    showToast("No pending cash reservations found.");
    return;
  }

  pendingBookings.forEach(b => {
    const opt = document.createElement("option");
    opt.value = `booking:${b.ref}`;
    opt.innerText = `${b.ref} | ${b.vendorName} (Stall ${b.stallId} - ₹${b.amount})`;
    selectEl.appendChild(opt);
  });
  pendingRentals.forEach(r => {
    const opt = document.createElement("option");
    opt.value = `rental:${r.ref}`;
    opt.innerText = `${r.ref} | ${r.vendorName} (Stall ${r.stallId} - ₹${r.monthlyDue} ${r.paymentFrequency === "DAILY" ? "daily rent" : "full advance"})`;
    selectEl.appendChild(opt);
  });

  openModal("modalAdminCash");
}

function handleAdminCashReceipt(e) {
  e.preventDefault();
  const selected = document.getElementById("adminPendingResSelect").value;
  if (selected.startsWith("rental:")) adminQuickConfirmRentalCash(selected.slice(7));
  else adminQuickConfirmCash(selected.replace(/^booking:/, ""));
  closeModal("modalAdminCash");
}

function adminQuickConfirmCash(ref) {
  const booking = appState.bookings.find(b => b.ref === ref);
  if (booking) {
    booking.status = "CONFIRMED";
    booking.mode = "CASH (VERIFIED)";
    const stall = appState.stalls.find(s => s.id === booking.stallId);
    if (stall) {
      stall.status = "occupied";
    }
    saveStateToStorage();
    renderAdminDashboard();
    renderStallsGrid();
    showToast(`Cash payment verified for ${ref}. Entry receipt issued.`);
  }
}

function adminQuickConfirmRentalCash(ref) {
  const rental = appState.rentals.find(r => r.ref === ref && r.status === "PENDING_CASH");
  if (!rental) {
    showToast("This cash request is no longer pending.", true);
    return;
  }
  if (!confirm(`Confirm that ₹${Number(rental.monthlyDue || 0).toLocaleString("en-IN")} cash (${rental.paymentFrequency === "DAILY" ? "one day's rent" : "full advance"}) was received from ${rental.vendorName} for ${rental.stallId}?`)) return;

  rental.status = "ACTIVE";
  rental.mode = "CASH (VERIFIED)";
  rental.verifiedAt = new Date().toISOString();
  rental.verifiedBy = appState.currentUser?.name || "Supervisor";
  const stall = appState.stalls.find(s => s.id === rental.stallId);
  if (stall) {
    stall.status = "occupied";
    stall.occupant = rental.vendorName;
    stall.rentalRef = rental.ref;
  }
  saveStateToStorage();
  renderAdminDashboard();
  renderStallsGrid();
  showToast(`Cash payment verified for ${ref}. Stall allocation confirmed.`);
}

// -------------------------------------------------------------------------
// 11. AUTHENTICATION & REGISTRATION HANDLERS
// -------------------------------------------------------------------------
let loginRoleState = "vendor";

function switchLoginRole(role) {
  loginRoleState = role;
  const vendorTab = document.getElementById("loginTabVendor");
  const adminTab = document.getElementById("loginTabAdmin");
  const vendorForm = document.getElementById("formVendorLogin");
  const adminForm = document.getElementById("formAdminLogin");
  const otpSec = document.getElementById("otpSection");

  otpSec.classList.add("hidden");

  if (role === 'vendor') {
    vendorTab.classList.add("active");
    adminTab.classList.remove("active");
    vendorForm.classList.remove("hidden");
    adminForm.classList.add("hidden");
  } else {
    adminTab.classList.add("active");
    vendorTab.classList.remove("active");
    adminForm.classList.remove("hidden");
    vendorForm.classList.add("hidden");
  }
}

function handleVendorLogin(e) {
  e.preventDefault();
  const phone = document.getElementById("loginMobile").value.trim();
  if (!/^\d{10}$/.test(phone)) {
    showToast("Please enter a valid 10-digit mobile number.", true);
    return;
  }
  document.getElementById("otpSection").classList.remove("hidden");
  showToast("OTP sent to your phone: 1234");
  if (appState.voiceEnabled) speakText("OTP sent. Enter 4 digits to verify.");
}

function verifyOtpAndLogin() {
  const phone = document.getElementById("loginMobile").value.trim();
  const otp = Array.from(document.querySelectorAll(".otp-digit")).map(input => input.value.trim()).join("");
  if (!/^\d{10}$/.test(phone)) {
    showToast("Enter a valid 10-digit mobile number first.", true);
    return;
  }
  if (otp !== "1234") {
    showToast("Incorrect demo OTP. Use 1234.", true);
    return;
  }
  let vendor = appState.vendors.find(v => v.phone === phone);
  if (!vendor) {
    vendor = {
      id: `V-${Date.now().toString().slice(-8)}` ,
      name: `Vendor (${phone.substring(6)})`,
      phone: phone,
      category: "Vegetables",
      mandi: "Mir Alam Mandi, Hyderabad",
      regDate: new Date().toISOString().split("T")[0],
      bookingsCount: 0
    };
    appState.vendors.push(vendor);
  }

  appState.currentUser = { role: "vendor", ...vendor };
  saveStateToStorage();
  closeModal("modalLogin");
  renderApp();
  showToast(`Welcome back, ${vendor.name}!`);
  navigateTo('vendor-dashboard');
}

function handleAdminLogin(e) {
  e.preventDefault();
  const username = document.getElementById("adminUser").value.trim();
  const pass = document.getElementById("adminPass").value;
  if (username === "admin" && pass === "mandi123") {
    appState.currentUser = { role: "admin", name: "Mandi Supervisor (Officer 04)" };
    saveStateToStorage();
    closeModal("modalLogin");
    renderApp();
    showToast("Supervisor Portal Authenticated.");
    navigateTo('admin-dashboard');
  } else {
    showToast("Invalid supervisor credentials. Check the demo login details.", true);
  }
}

function handleVendorRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const cat = document.getElementById("regCategory").value;
  const mandi = document.getElementById("regMandi").value;

  if (!name || !/^\d{10}$/.test(phone)) {
    showToast("Enter your name and a valid 10-digit mobile number.", true);
    return;
  }
  if (appState.vendors.some(v => v.phone === phone)) {
    showToast("This mobile number is already registered. Please log in.", true);
    return;
  }

  const newVendor = {
    id: `V-${Date.now().toString().slice(-8)}` ,
    name: name,
    phone: phone,
    category: cat,
    mandi: mandi,
    regDate: new Date().toISOString().split("T")[0],
    bookingsCount: 0
  };

  appState.vendors.push(newVendor);
  appState.currentUser = { role: "vendor", ...newVendor };
  saveStateToStorage();
  closeModal("modalRegister");
  renderApp();
  showToast(`Registration complete! Welcome ${name}.`);
  navigateTo('booking');
}

function handleLogout() {
  appState.currentUser = null;
  saveStateToStorage();
  renderApp();
  navigateTo('home');
  showToast("Logged out successfully.");
}

// -------------------------------------------------------------------------
// 12. UI HELPERS & TOASTS
// -------------------------------------------------------------------------
function renderApp() {
  applyLanguageTranslations();
  updateAuthHeaderUI();
  updateHeroMetrics();
}

function updateAuthHeaderUI() {
  const authNav = document.getElementById("authNavButtons");
  const userPill = document.getElementById("userProfilePill");

  if (appState.currentUser) {
    authNav.classList.add("hidden");
    userPill.classList.remove("hidden");
    const initial = appState.currentUser.name ? appState.currentUser.name[0].toUpperCase() : "U";
    document.getElementById("userAvatar").innerText = initial;
    document.getElementById("navUserName").innerText = appState.currentUser.name;
    userPill.onclick = () => {
      if (appState.currentUser.role === 'admin') navigateTo('admin-dashboard');
      else navigateTo('vendor-dashboard');
    };
  } else {
    authNav.classList.remove("hidden");
    userPill.classList.add("hidden");
  }
}

function updateHeroMetrics() {
  const available = appState.stalls.filter(s => s.status === 'available').length;
  const reserved = appState.stalls.filter(s => s.status === 'reserved').length;
  const occupied = appState.stalls.filter(s => s.status === 'occupied').length;

  const hAvail = document.getElementById("heroAvailableStalls");
  const hRes = document.getElementById("heroReservedStalls");
  const hOcc = document.getElementById("heroOccupiedStalls");

  if (hAvail) hAvail.innerText = available;
  if (hRes) hRes.innerText = reserved;
  if (hOcc) hOcc.innerText = occupied;
}

function openLoginModal(defaultRole = 'vendor') {
  switchLoginRole(defaultRole);
  openModal("modalLogin");
}

function openRegisterModal() {
  openModal("modalRegister");
}

function openModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.remove("hidden");
}

function closeModal(modalId) {
  const m = document.getElementById(modalId);
  if (m) m.classList.add("hidden");
}

function showToast(message, isError = false) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${isError ? 'toast-error' : ''}`;
  toast.innerHTML = `<span>${isError ? '⚠️' : '✓'}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
