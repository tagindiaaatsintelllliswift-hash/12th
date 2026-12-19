/* Bihar Board (BSEB) Class 12 Chemistry — Complete 16 Chapters
 * Physical, Inorganic & Organic Chemistry with handwritten notes, equations, long answers & Hindi/English videos
 */
window.CHEMISTRY_DATA = [
  {
    id: "chem-1", subject: "chemistry", num: 1, unit: "Physical Chemistry", marks: "4 Marks",
    titleEn: "The Solid State", titleHi: "ठोस अवस्था",
    summaryEn: "Crystalline vs amorphous solids, unit cells (SC, BCC, FCC), packing efficiency & point defects.",
    summaryHi: "क्रिस्टलीय एवं अक्रिस्टलीय ठोस, एकक कोष्ठिका (SC, BCC, FCC), संकुलन क्षमता एवं बिंदु दोष।",
    formulas: [
      "Density of unit cell: d = (Z × M) / (a³ × N_A)",
      "Packing Efficiency: SC = 52.4% | BCC = 68% | FCC/HCP = 74%",
      "Number of atoms (Z): SC = 1, BCC = 2, FCC = 4"
    ],
    notes: [{ h: "Handwritten Key Notes", pointsEn: ["Schottky defect: equal cations & anions missing (density decreases, e.g., NaCl, KCl).", "Frenkel defect: ion moves to interstitial site (density unchanged, e.g., AgBr, ZnS). AgBr shows BOTH defects!"], pointsHi: ["शॉटकी दोष में घनत्व घटता है (NaCl, KCl)। फ्रेंकल दोष में घनत्व अपरिवर्तित रहता है (ZnS, AgBr)। AgBr दोनों दोष दर्शाता है!"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Solid State Full Chapter (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Solid+State+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "The Solid State One-Shot (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Solid+State+One+Shot+English" }
    ]
  },
  {
    id: "chem-2", subject: "chemistry", num: 2, unit: "Physical Chemistry", marks: "5 Marks",
    titleEn: "Solutions", titleHi: "विलयन",
    summaryEn: "Molarity, molality, Raoult's law, ideal/non-ideal solutions, colligative properties & van 't Hoff factor.",
    summaryHi: "मोलरता, मोललता, राउल्ट का नियम, अणुसंख्य गुणधर्म एवं वान्ट हॉफ गुणांक।",
    formulas: [
      "Molarity (M) = n / V(L)   |   Molality (m) = n / W_solvent(kg)",
      "Raoult's Law: P = P°_A x_A + P°_B x_B",
      "RLVP: (P° − P) / P° = x_B",
      "ΔT_b = i K_b m   |   ΔT_f = i K_f m   |   Osmotic Pressure: π = iCRT"
    ],
    notes: [{ h: "Important Exam Points", pointsEn: ["Molality (m) and mole fraction (x) are temperature-independent; Molarity (M) changes with temperature.", "Osmotic pressure method is best for measuring molar mass of polymers/proteins."], pointsHi: ["मोललता और मोल अंश ताप पर निर्भर नहीं करते, जबकि मोलरता ताप के साथ बदलती है।"] }],
    longQuestions: [
      {
        year: "2024, 2020, 2017", marks: 5,
        qEn: "State Raoult's Law for solutions containing non-volatile solute. Derive the relation between relative lowering of vapour pressure and molar mass of solute.",
        qHi: "अवाष्पशील विलेय युक्त विलयन के लिए राउल्ट का नियम लिखें तथा वाष्प दाब के आपेक्षिक अवनमन से विलेय का मोलर द्रव्यमान ज्ञात करने का सूत्र स्थापित करें।",
        steps: [
          { label: "Step 1 · Raoult's Law Statement", en: "At constant temperature, the partial vapour pressure of a volatile component in a solution is directly proportional to its mole fraction in the solution: P_A = P°_A · x_A.", hi: "स्थिर ताप पर किसी विलयन में वाष्पशील घटक का आंशिक वाष्प दाब उसके मोल अंश के समानुपाती होता है: P_A = P°_A · x_A।" },
          { label: "Step 2 · Relative Lowering of Vapour Pressure (RLVP)", en: "For a non-volatile solute B in solvent A, total vapour pressure P_s = P_A = P°_A x_A. Since x_A + x_B = 1 ⇒ x_A = 1 − x_B. Therefore P_s = P°_A(1 − x_B) ⇒ (P°_A − P_s) / P°_A = x_B = n_B / (n_A + n_B).", hi: "अवाष्पशील विलेय B के लिए P_s = P°_A x_A = P°_A(1 − x_B)। पुनर्व्यवस्थित करने पर: (P°_A − P_s)/P°_A = x_B।" },
          { label: "Step 3 · Molar Mass Derivation", en: "For dilute solutions, n_B ≪ n_A, so (P°_A − P_s)/P°_A ≈ n_B / n_A = (W_B / M_B) / (W_A / M_A). Solving for M_B: M_B = [W_B × M_A × P°_A] / [W_A × (P°_A − P_s)].", hi: "तनु विलयन के लिए n_B ≪ n_A, अतः विलेय का मोलर द्रव्यमान: M_B = (W_B × M_A × P°_A) / [W_A × (P°_A − P_s)]।" }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Solutions & Colligative Properties (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Chapter+2+Solutions+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Solutions & Raoult's Law (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Solutions+One+Shot+English" }
    ]
  },
  {
    id: "chem-3", subject: "chemistry", num: 3, unit: "Physical Chemistry", marks: "5 Marks",
    titleEn: "Electrochemistry", titleHi: "वैद्युत रसायन",
    summaryEn: "Galvanic/Daniell cell, Nernst equation, conductance, Kohlrausch's law & Faraday's electrolysis laws.",
    summaryHi: "गैल्वेनिक सेल, नेर्नस्ट समीकरण, चालकता, कोलराउश का नियम एवं फैराडे के विद्युत अपघटन नियम।",
    formulas: [
      "Nernst Equation (298 K): E_cell = E°_cell − (0.0591 / n) log Q",
      "Gibbs Energy: ΔG° = −n F E°_cell  (F = 96500 C/mol)",
      "Faraday's First Law: W = Z × I × t = (E × I × t) / 96500",
      "Kohlrausch Law: Λ°_m(NaCl) = λ°(Na⁺) + λ°(Cl⁻)"
    ],
    notes: [{ h: "Handwritten Notes", pointsEn: ["Anode = Oxidation (negative in galvanic cell). Remember: 'LOAN' — Left, Oxidation, Anode, Negative.", "Molar conductivity Λ_m increases on dilution for both strong and weak electrolytes."], pointsHi: ["LOAN ट्रिक: बाईं ओर (Left), ऑक्सीकरण (Oxidation), एनोड (Anode), ऋणात्मक (Negative)। तनुता बढ़ाने पर मोलर चालकता बढ़ती है।"] }],
    diagram: "daniell_cell",
    longQuestions: [
      {
        year: "2025, 2022, 2019", marks: 5,
        qEn: "State Faraday's first and second laws of electrolysis. Also explain the Daniell cell with its electrode reactions and Nernst equation.",
        qHi: "फैराडे के विद्युत अपघटन के प्रथम एवं द्वितीय नियम लिखें। साथ ही डेनियल सेल की अभिक्रियाएं एवं नेर्नस्ट समीकरण समझाएं।",
        steps: [
          { label: "Step 1 · Faraday's Two Laws", en: "First Law: Mass (W) deposited at any electrode is directly proportional to charge (Q = It) passed: W = ZIt, where Z = Electrochemical Equivalent. Second Law: When same charge passes through different electrolytes in series, masses deposited are proportional to their chemical equivalents: W₁/W₂ = E₁/E₂.", hi: "प्रथम नियम: इलेक्ट्रोड पर निक्षेपित द्रव्यमान प्रवाहित आवेश के समानुपाती होता है (W = ZIt)। द्वितीय नियम: समान आवेश प्रवाहित करने पर W₁/W₂ = E₁/E₂।" },
          { label: "Step 2 · Daniell Cell Reactions", en: "Anode (Oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻. Cathode (Reduction): Cu²⁺(aq) + 2e⁻ → Cu(s). Overall: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Standard EMF: E°_cell = 0.34 − (−0.76) = 1.10 V.", hi: "एनोड (ऑक्सीकरण): Zn → Zn²⁺ + 2e⁻। कैथोड (अपचयन): Cu²⁺ + 2e⁻ → Cu। मानक EMF = 1.10 V।" },
          { label: "Step 3 · Nernst Equation", en: "At 298 K (n = 2): E_cell = 1.10 − (0.0591 / 2) log([Zn²⁺] / [Cu²⁺]). Salt bridge (KCl in agar-agar) completes the circuit and maintains electrical neutrality.", hi: "298 K पर नेर्नस्ट समीकरण: E_cell = 1.10 − (0.0591/2) log([Zn²⁺]/[Cu²⁺])। लवण सेतु (KCl) परिपथ पूर्ण करता है।" }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Electrochemistry One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Electrochemistry+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Electrochemistry & Nernst Equation (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Electrochemistry+One+Shot+English" }
    ]
  },
  {
    id: "chem-4", subject: "chemistry", num: 4, unit: "Physical Chemistry", marks: "5 Marks",
    titleEn: "Chemical Kinetics", titleHi: "रासायनिक बलगतिकी",
    summaryEn: "Rate of reaction, order vs molecularity, integrated rate laws (zero & 1st order), Arrhenius equation.",
    summaryHi: "अभिक्रिया की दर, कोटि व आण्विकता में अंतर, प्रथम कोटि अभिक्रिया एवं आर्हीनियस समीकरण।",
    formulas: [
      "Zero Order: k = ([R]₀ − [R]) / t   |   t₁/₂ = [R]₀ / (2k)",
      "First Order: k = (2.303 / t) log([R]₀ / [R])   |   t₁/₂ = 0.693 / k",
      "Arrhenius Equation: k = A e^(−E_a / RT)"
    ],
    notes: [{ h: "Order vs Molecularity", pointsEn: ["Order can be 0, fraction, or integer (experimental). Molecularity is ALWAYS a positive whole number (theoretical, for elementary steps only)."], pointsHi: ["अभिक्रिया की कोटि शून्य या भिन्नात्मक हो सकती है (प्रायोगिक)। आण्विकता सदैव पूर्ण संख्या होती है (सैद्धांतिक)।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Chemical Kinetics One-Shot (Hindi)", channel: "Disha Science Classes", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Chemical+Kinetics+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Chemical Kinetics Full Chapter (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Chemical+Kinetics+One+Shot+English" }
    ]
  },
  {
    id: "chem-5", subject: "chemistry", num: 5, unit: "Physical Chemistry", marks: "4 Marks",
    titleEn: "Surface Chemistry", titleHi: "पृष्ठ रसायन",
    summaryEn: "Physisorption vs chemisorption, Freundlich isotherm, catalysis, colloids, Tyndall effect & Hardy-Schulze rule.",
    summaryHi: "अधिशोषण, उत्प्रेरण, कोलाइड, टिंडल प्रभाव, ब्राउनी गति एवं हार्डी-शुल्जे नियम।",
    formulas: ["Freundlich Adsorption Isotherm: x / m = k · P^(1/n)"],
    notes: [{ h: "High-Yield Rules", pointsEn: ["Hardy-Schulze Rule: Greater the valence of coagulating ion, greater is its coagulating power (Al³⁺ > Mg²⁺ > Na⁺ for negative sols)."], pointsHi: ["हार्डी-शुल्जे नियम: स्कंदन करने वाले आयन की संयोजकता जितनी अधिक होगी, उसकी स्कंदन क्षमता उतनी ही अधिक होगी।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Surface Chemistry One-Shot (Hindi)", channel: "Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Surface+Chemistry+Hindi+Bihar+Board" },
      { lang: "en", title: "Surface Chemistry Colloids (English)", channel: "Magnet Brains", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Surface+Chemistry+One+Shot+English" }
    ]
  },
  {
    id: "chem-6", subject: "chemistry", num: 6, unit: "Inorganic Chemistry", marks: "3 Marks",
    titleEn: "General Principles of Isolation of Elements", titleHi: "तत्वों के निष्कर्षण के सिद्धांत एवं प्रक्रम",
    summaryEn: "Ores & minerals, froth flotation, roasting vs calcination, smelting & electrolytic refining.",
    summaryHi: "अयस्क, फेन प्लवन विधि, भर्जन व निस्तापन, प्रगलन एवं शोधन।",
    formulas: ["Roasting (with O₂): 2ZnS + 3O₂ → 2ZnO + 2SO₂", "Calcination (no air): ZnCO₃ → ZnO + CO₂"],
    notes: [{ h: "Common Ores (BSEB MCQs)", pointsEn: ["Iron: Haematite (Fe₂O₃), Magnetite (Fe₃O₄). Aluminium: Bauxite (Al₂O₃·2H₂O). Copper: Copper pyrites (CuFeS₂). Zinc: Zinc blende (ZnS)."], pointsHi: ["लोहा: हेमाटाइट (Fe₂O₃)। एल्युमिनियम: बॉक्साइट। तांबा: कॉपर पाइराइट। जस्ता: जिंक ब्लेंड।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Metallurgy One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Metallurgy+Hindi+Bihar+Board" },
      { lang: "en", title: "Isolation of Elements (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Metallurgy+One+Shot+English" }
    ]
  },
  {
    id: "chem-7", subject: "chemistry", num: 7, unit: "Inorganic Chemistry", marks: "8 Marks",
    titleEn: "The p-Block Elements", titleHi: "p-ब्लॉक के तत्व",
    summaryEn: "Groups 15, 16, 17, 18 — Haber process (NH₃), Ostwald process (HNO₃), Contact process (H₂SO₄), interhalogens & noble gases.",
    summaryHi: "वर्ग 15, 16, 17, 18 — हैबर विधि (NH₃), ऑस्टवाल्ड विधि (HNO₃), संपर्क विधि (H₂SO₄) एवं उत्कृष्ट गैसें।",
    formulas: ["Haber Process: N₂ + 3H₂ ⇌ 2NH₃ (ΔH = −92.4 kJ/mol, Fe catalyst, 200 atm, 700 K)", "Contact Process: 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅ catalyst)"],
    notes: [{ h: "Repeated Board Facts", pointsEn: ["Highest electronegativity: Fluorine (F). Highest electron gain enthalpy: Chlorine (Cl).", "Order of acidic strength of HF, HCl, HBr, HI: HF < HCl < HBr < HI (bond length increases)."], pointsHi: ["सर्वाधिक विद्युतऋणात्मकता: F। सर्वाधिक इलेक्ट्रॉन लब्धि एन्थैल्पी: Cl। अम्लीय क्रम: HF < HCl < HBr < HI।"] }],
    longQuestions: [
      {
        year: "2024, 2021, 2016", marks: 5,
        qEn: "Describe the manufacture of Ammonia (NH₃) by Haber's process with conditions, chemical equation, and uses. Why is NH₃ basic and soluble in water?",
        qHi: "हैबर विधि द्वारा अमोनिया (NH₃) के औद्योगिक निर्माण का सिद्धांत, समीकरण, आवश्यक शर्तें और उपयोग लिखें।",
        steps: [
          { label: "Step 1 · Principle & Equation", en: "Dry N₂ and H₂ gases in 1:3 volume ratio combine reversibly: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92.4 kJ/mol. It is an exothermic reaction with decrease in moles (4 → 2).", hi: "शुष्क N₂ व H₂ (1:3 अनुपात) की अभिक्रिया से अमोनिया बनता है: N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ/mol (ऊष्माक्षेपी)।" },
          { label: "Step 2 · Le Chatelier Optimum Conditions", en: "Temperature: ~700 K (optimum, not too low so rate stays fast). Pressure: 200 atm (high pressure favors forward reaction). Catalyst: Finely divided Iron (Fe) with Molybdenum (Mo) / K₂O + Al₂O₃ promoter.", hi: "ताप: ~700 K, दाब: 200 atm, उत्प्रेरक: लोहा (Fe) और वर्धक: मोलिब्डेनम (Mo)।" },
          { label: "Step 3 · Basic Nature & Uses", en: "NH₃ is a Lewis base due to the lone pair of electrons on nitrogen, and highly soluble in water due to intermolecular H-bonding. Used in fertilizers (urea, ammonium sulphate) and nitric acid production.", hi: "नाइट्रोजन पर एकाकी इलेक्ट्रॉन युग्म के कारण NH₃ क्षारीय (लुईस क्षार) है तथा H-बंध के कारण जल में अत्यधिक घुलनशील है।" }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "p-Block Elements One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+p+Block+Elements+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "p-Block Elements Full Revision (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+p+Block+Elements+One+Shot+English" }
    ]
  },
  {
    id: "chem-8", subject: "chemistry", num: 8, unit: "Inorganic Chemistry", marks: "5 Marks",
    titleEn: "The d- and f-Block Elements", titleHi: "d- एवं f-ब्लॉक के तत्व",
    summaryEn: "Transition metals characteristics, variable oxidation states, colored ions, KMnO₄, K₂Cr₂O₇ & lanthanoid contraction.",
    summaryHi: "संक्रमण तत्वों के गुण, रंगीन आयन, चुंबकीय आघूर्ण एवं लैंथेनॉइड संकुचन।",
    formulas: ["Magnetic Moment (spin-only): μ = √[n(n + 2)] BM  (n = unpaired electrons)"],
    notes: [{ h: "Why d-Block Forms Colored Ions?", pointsEn: ["Due to d–d electron transitions in partially filled d-orbitals. Zn²⁺, Cd²⁺, Sc³⁺ are colorless because their d-orbital is completely filled (d¹⁰) or empty (d⁰)."], pointsHi: ["अपूर्ण d-कक्षक के कारण d–d संक्रमण से रंगीन आयन बनते हैं। Zn²⁺ (d¹⁰) रंगहीन होता है।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "d and f Block One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+d+and+f+Block+Elements+Hindi+Bihar+Board" },
      { lang: "en", title: "d and f Block Elements (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+d+and+f+Block+One+Shot+English" }
    ]
  },
  {
    id: "chem-9", subject: "chemistry", num: 9, unit: "Inorganic Chemistry", marks: "3 Marks",
    titleEn: "Coordination Compounds", titleHi: "उपसहसंयोजन यौगिक",
    summaryEn: "Werner's theory, ligands, IUPAC naming, Valence Bond Theory (VBT), Crystal Field Theory (CFT) & isomerism.",
    summaryHi: "वर्नर सिद्धांत, लिगैंड, IUPAC नामकरण, संयोजी बंध सिद्धांत (VBT) एवं समावयवता।",
    formulas: ["Example: K₄[Fe(CN)₆] → Potassium hexacyanidoferrate(II) (Fe oxidation state = +2)"],
    notes: [{ h: "Key Tips", pointsEn: ["Strong field ligands (CN⁻, CO, en) cause pairing of electrons (low-spin/inner orbital complex). Weak field ligands (F⁻, Cl⁻, H₂O) give high-spin complexes."], pointsHi: ["प्रबल लिगैंड (CN⁻, CO) इलेक्ट्रॉनों का युग्मन कराते हैं।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Coordination Compounds One-Shot (Hindi)", channel: "Disha Science Classes", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Coordination+Compounds+Hindi+Bihar+Board" },
      { lang: "en", title: "Coordination Compounds IUPAC & VBT (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Coordination+Compounds+One+Shot+English" }
    ]
  },
  {
    id: "chem-10", subject: "chemistry", num: 10, unit: "Organic Chemistry", marks: "4 Marks",
    titleEn: "Haloalkanes and Haloarenes", titleHi: "हैलोऐल्केन तथा हैलोऐरीन",
    summaryEn: "SN1 vs SN2 mechanisms, Sandmeyer, Wurtz, Fittig reactions, DDT & chloroform.",
    summaryHi: "SN1 व SN2 क्रियाविधि, सैंडमायर, वुर्ट्ज व फिटिग अभिक्रियाएं।",
    formulas: ["SN1 reactivity: 3° > 2° > 1° (2 steps, carbocation) | SN2 reactivity: 1° > 2° > 3° (1 step, inversion)"],
    notes: [{ h: "Why Haloarenes are Less Reactive?", pointsEn: ["1) Resonance gives partial double bond character to C–X bond. 2) sp² carbon holds electrons more tightly than sp³."], pointsHi: ["अनुनाद के कारण C–X बंध में आंशिक द्वि-बंध गुण आ जाता है, इसलिए हैलोऐरीन कम क्रियाशील होते हैं।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Haloalkanes & Haloarenes One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Haloalkanes+and+Haloarenes+Hindi+Bihar+Board" },
      { lang: "en", title: "SN1 vs SN2 & Haloalkanes (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Haloalkanes+and+Haloarenes+One+Shot+English" }
    ]
  },
  {
    id: "chem-11", subject: "chemistry", num: 11, unit: "Organic Chemistry", marks: "4 Marks",
    titleEn: "Alcohols, Phenols and Ethers", titleHi: "ऐल्कोहॉल, फीनॉल एवं ईथर",
    summaryEn: "Lucas test (1°/2°/3°), Reimer-Tiemann, Kolbe's reaction, Williamson ether synthesis.",
    summaryHi: "ल्यूकास परीक्षण, राइमर-टीमन, कोल्बे अभिक्रिया एवं विलियमसन ईथर संश्लेषण।",
    formulas: ["Lucas Test (ZnCl₂ + conc. HCl): 3° immediate turbidity | 2° ~5 min | 1° no turbidity at room temp."],
    notes: [{ h: "Key Named Reactions", pointsEn: ["Reimer-Tiemann: Phenol + CHCl₃ + NaOH → Salicylaldehyde.", "Kolbe's Reaction: Phenol + NaOH + CO₂ + H⁺ → Salicylic acid."], pointsHi: ["राइमर-टीमन: फीनॉल → सैलिसिलैल्डिहाइड। कोल्बे अभिक्रिया: फीनॉल → सैलिसिलिक अम्ल।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Alcohols Phenols & Ethers (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Alcohols+Phenols+and+Ethers+Hindi+Bihar+Board" },
      { lang: "en", title: "Alcohols Phenols Ethers One-Shot (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Alcohols+Phenols+and+Ethers+One+Shot+English" }
    ]
  },
  {
    id: "chem-12", subject: "chemistry", num: 12, unit: "Organic Chemistry", marks: "6 Marks",
    titleEn: "Aldehydes, Ketones and Carboxylic Acids", titleHi: "ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल",
    summaryEn: "Aldol condensation, Cannizzaro reaction, Tollens' & Fehling's tests, Rosenmund & Clemmensen reductions.",
    summaryHi: "एल्डॉल संघनन, कैनिजारो अभिक्रिया, टॉलेंस व फेलिंग परीक्षण।",
    formulas: ["Tollens' Test: Aldehyde gives Silver Mirror (Ag↓); Ketone does NOT respond."],
    notes: [{ h: "Board Favorite Distinction", pointsEn: ["Aldol Condensation needs α-Hydrogen (e.g., CH₃CHO). Cannizzaro Reaction happens when NO α-Hydrogen is present (e.g., HCHO, C₆H₅CHO)."], pointsHi: ["एल्डॉल संघनन के लिए α-हाइड्रोजन जरूरी है (CH₃CHO)। कैनिजारो बिना α-हाइड्रोजन वालों में होती है (HCHO, C₆H₅CHO)।"] }],
    longQuestions: [
      {
        year: "2023, 2020, 2018", marks: 5,
        qEn: "Write chemical equations and explain: (a) Aldol Condensation, (b) Cannizzaro Reaction, and (c) How will you distinguish between Aldehyde and Ketone using Tollens' test?",
        qHi: "रासायनिक समीकरण सहित समझाएं: (क) एल्डॉल संघनन, (ख) कैनिजारो अभिक्रिया, एवं (ग) टॉलेंस परीक्षण द्वारा ऐल्डिहाइड व कीटोन में अंतर।",
        steps: [
          { label: "Step 1 · Aldol Condensation", en: "Two molecules of aldehyde/ketone having at least one α-hydrogen condense in presence of dilute NaOH to form β-hydroxy aldehyde (aldol), which on heating loses H₂O to give α,β-unsaturated aldehyde: 2CH₃CHO —(dil. NaOH)→ CH₃CH(OH)CH₂CHO —(Δ, −H₂O)→ CH₃CH=CHCHO (But-2-enal).", hi: "α-हाइड्रोजन युक्त ऐल्डिहाइड के 2 अणु तनु NaOH की उपस्थिति में जुड़कर एल्डॉल बनाते हैं और गर्म करने पर जल निकलने से असंतृप्त ऐल्डिहाइड बनता है।" },
          { label: "Step 2 · Cannizzaro Reaction", en: "Aldehydes lacking α-hydrogen (like HCHO, C₆H₅CHO) undergo self-oxidation and reduction (disproportionation) with concentrated NaOH: 2HCHO + conc. NaOH → CH₃OH (methanol) + HCOONa (sodium formate).", hi: "जिन ऐल्डिहाइड में α-हाइड्रोजन नहीं होता वे सांद्र NaOH के साथ ऑक्सीकरण व अपचयन दोनों दर्शाते हैं: 2HCHO + NaOH → CH₃OH + HCOONa।" },
          { label: "Step 3 · Tollens' Reagent Test", en: "When warmed with ammoniacal silver nitrate [Ag(NH₃)₂]⁺OH⁻ (Tollens' reagent), aldehydes reduce Ag⁺ to metallic silver forming a bright Silver Mirror on the test tube wall. Ketones do NOT give this test.", hi: "टॉलेंस अभिकर्मक के साथ गर्म करने पर ऐल्डिहाइड रजत दर्पण (Silver Mirror) देता है, जबकि कीटोन कोई प्रतिक्रिया नहीं देता।" }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Aldehydes Ketones & Acids One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Aldehydes+Ketones+and+Carboxylic+Acids+Hindi+Bihar+Board" },
      { lang: "en", title: "Aldol & Cannizzaro Full Chapter (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Aldehydes+Ketones+One+Shot+English" }
    ]
  },
  {
    id: "chem-13", subject: "chemistry", num: 13, unit: "Organic Chemistry", marks: "4 Marks",
    titleEn: "Amines", titleHi: "ऐमीन",
    summaryEn: "Basicity order of amines, Hoffmann bromamide degradation, Carbylamine test & diazonium salts.",
    summaryHi: "ऐमीन की क्षारीयता, हॉफमैन ब्रोमाइड अभिक्रिया, कार्बिलऐमीन परीक्षण व डाइऐजोनियम लवण।",
    formulas: ["Carbylamine Test (only 1° amines): R-NH₂ + CHCl₃ + 3KOH → R-NC (foul smell) + 3KCl + 3H₂O"],
    notes: [{ h: "Basicity Order in Aqueous Solution", pointsEn: ["For methyl: 2° > 1° > 3° > NH₃. For ethyl: 2° > 3° > 1° > NH₃. (Combined effect of +I, solvation & steric hindrance)."], pointsHi: ["जलीय विलयन में मिथाइल ऐमीन का क्षारीय क्रम: 2° > 1° > 3° > NH₃।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Amines Full Chapter (Hindi)", channel: "Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Amines+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Amines & Named Reactions (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Amines+One+Shot+English" }
    ]
  },
  {
    id: "chem-14", subject: "chemistry", num: 14, unit: "Organic Chemistry", marks: "4 Marks",
    titleEn: "Biomolecules", titleHi: "जैव-अणु",
    summaryEn: "Glucose & fructose structure, amino acids, proteins, vitamins (A/B/C/D/E/K) & DNA/RNA differences.",
    summaryHi: "ग्लूकोज, प्रोटीन, विटामिन (कमी से रोग) एवं DNA व RNA में अंतर।",
    formulas: ["Peptide bond links amino acids (−CO−NH−) | Glycosidic bond links monosaccharides."],
    notes: [{ h: "Vitamins Cheat Sheet", pointsEn: ["Fat-soluble: A, D, E, K. Water-soluble: B, C. Deficiency: A → Night blindness, B₁ → Beri-beri, C → Scurvy, D → Rickets."], pointsHi: ["वसा में घुलनशील: A, D, E, K। जल में घुलनशील: B, C। कमी से रोग: A रतौंधी, B₁ बेरी-बेरी, C स्कर्वी, D रिकेट्स।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Biomolecules One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Biomolecules+Hindi+Bihar+Board" },
      { lang: "en", title: "Biomolecules Carbohydrates & Proteins (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Biomolecules+One+Shot+English" }
    ]
  },
  {
    id: "chem-15", subject: "chemistry", num: 15, unit: "Organic Chemistry", marks: "3 Marks",
    titleEn: "Polymers", titleHi: "बहुलक",
    summaryEn: "Addition vs condensation polymers, Bakelite, Nylon-6,6, Teflon, Buna-S & biodegradable polymers.",
    summaryHi: "योगात्मक व संघनन बहुलक, बैकेलाइट, नायलॉन-6,6, टेफ्लॉन एवं बायोडिग्रेडेबल बहुलक।",
    formulas: ["Nylon-6,6 = Hexamethylenediamine + Adipic acid | Bakelite = Phenol + Formaldehyde"],
    notes: [{ h: "Repeated MCQs", pointsEn: ["Natural rubber monomer: Isoprene. Teflon monomer: Tetrafluoroethene (CF₂=CF₂)."], pointsHi: ["प्राकृतिक रबड़ का एकलक: आइसोप्रीन। टेफ्लॉन का एकलक: टेट्राफ्लोरोएथीन।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Polymers Full Chapter (Hindi)", channel: "Disha Science Classes", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Polymers+Hindi+Bihar+Board" },
      { lang: "en", title: "Polymers One-Shot (English)", channel: "Magnet Brains", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+Polymers+One+Shot+English" }
    ]
  },
  {
    id: "chem-16", subject: "chemistry", num: 16, unit: "Organic Chemistry", marks: "3 Marks",
    titleEn: "Chemistry in Everyday Life", titleHi: "दैनिक जीवन में रसायन",
    summaryEn: "Analgesics, antipyretics, antibiotics, antiseptics vs disinfectants, artificial sweeteners & soaps.",
    summaryHi: "पीड़ाहारी, ज्वरनाशी, प्रतिजैविक, पूतिरोधी व विसंक्रामी तथा कृत्रिम मधुरक।",
    formulas: ["Aspirin = Acetylsalicylic acid (analgesic + antipyretic) | Saccharin ≈ 550× sweeter than sugar"],
    notes: [{ h: "Antiseptic vs Disinfectant", pointsEn: ["0.2% phenol solution is antiseptic (living tissue); 1% phenol solution is disinfectant (non-living surfaces)."], pointsHi: ["0.2% फीनॉल पूतिरोधी (जीवित ऊतक) और 1% फीनॉल विसंक्रामी (निर्जीव सतह) है।"] }],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Chemistry in Everyday Life (Hindi)", channel: "Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+in+Everyday+Life+Hindi+Bihar+Board" },
      { lang: "en", title: "Chemistry in Everyday Life (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Chemistry+in+Everyday+Life+One+Shot+English" }
    ]
  }
];
