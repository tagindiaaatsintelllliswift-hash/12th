/* =====================================================================
   BSEB 12th Mock Test Catalog — 60 Distinct Mock Tests
   Organized by Question Type: 1-Mark (20) | 2-Mark (20) | 5-Mark (15) | Full Paper (5)
   Includes expanded extra 2-mark & 5-mark pools so tests feel fresh & varied.
   ===================================================================== */
(function () {
  "use strict";

  // Extra 2-Mark Short Answers (added on top of window.PYQ_BANK[*].shorts)
  const EXTRA_SHORTS = {
    physics: [
      {
        qEn: "What is drift velocity? Write its relation with electric current.",
        qHi: "अपवाह वेग (Drift velocity) क्या है? इसका विद्युत धारा से संबंध लिखें।",
        aEn: "The average steady velocity acquired by free electrons in a conductor under an external electric field is drift velocity (v_d). Relation: I = n e A v_d.",
        aHi: "बाह्य वैद्युत क्षेत्र में मुक्त इलेक्ट्रॉनों द्वारा प्राप्त औसत वेग को अपवाह वेग (v_d) कहते हैं। संबंध: I = n e A v_d।"
      },
      {
        qEn: "Define electric flux and state its SI unit.",
        qHi: "वैद्युत फ्लक्स की परिभाषा एवं SI मात्रक लिखें।",
        aEn: "Total number of electric field lines passing normally through a surface is electric flux: Φ = E·S cos θ. SI unit: N·m²/C (or V·m).",
        aHi: "किसी सतह से लंबवत गुजरने वाली कुल वैद्युत क्षेत्र रेखाओं की संख्या को वैद्युत फ्लक्स कहते हैं। मात्रक: N·m²/C।"
      },
      {
        qEn: "What are eddy currents? How can they be minimized?",
        qHi: "भंवर धाराएं क्या हैं? इन्हें कैसे कम किया जाता है?",
        aEn: "Circulating currents induced inside bulk conductors due to changing magnetic flux are eddy currents. They are minimized by using laminated soft-iron cores.",
        aHi: "परिवर्ती चुंबकीय फ्लक्स के कारण चालक के भीतर उत्पन्न चक्रीय धाराओं को भंवर धाराएं कहते हैं। पटलित क्रोड से इन्हें कम करते हैं।"
      },
      {
        qEn: "State Brewster's Law of polarization.",
        qHi: "ध्रुवण का ब्रूस्टर नियम लिखें।",
        aEn: "When unpolarized light strikes a transparent medium at the polarizing angle (i_p), reflected light is completely plane polarized and μ = tan i_p.",
        aHi: "जब प्रकाश ध्रुवण कोण (i_p) पर आपतित होता है, तो परावर्तित प्रकाश पूर्णतः समतल ध्रुवित होता है: μ = tan i_p।"
      },
      {
        qEn: "What is mass defect and binding energy of a nucleus?",
        qHi: "नाभिक की द्रव्यमान क्षति एवं बंधन ऊर्जा से क्या तात्पर्य है?",
        aEn: "Mass defect (Δm) is the difference between the sum of masses of nucleons and the actual mass of the nucleus. Binding energy ΔE = Δm·c².",
        aHi: "न्यूक्लिऑनों के कुल द्रव्यमान व नाभिक के वास्तविक द्रव्यमान के अंतर को द्रव्यमान क्षति कहते हैं। बंधन ऊर्जा ΔE = Δm·c²।"
      },
      {
        qEn: "Why do two equipotential surfaces never intersect?",
        qHi: "दो समविभव पृष्ठ कभी एक-दूसरे को क्यों नहीं काटते?",
        aEn: "If they intersected, there would be two different values of electric potential at the same point, which is physically impossible.",
        aHi: "यदि वे काटते, तो एक ही बिंदु पर वैद्युत विभव के दो अलग-अलग मान होते, जो असंभव है।"
      }
    ],
    chemistry: [
      {
        qEn: "What is Raoult's Law for volatile liquids?",
        qHi: "वाष्पशील द्रवों के लिए राउल्ट का नियम लिखें।",
        aEn: "The partial vapour pressure of each volatile component in a solution is directly proportional to its mole fraction: P_A = P°_A x_A.",
        aHi: "किसी विलयन में प्रत्येक वाष्पशील घटक का आंशिक वाष्प दाब उसके मोल अंश के समानुपाती होता है: P_A = P°_A x_A।"
      },
      {
        qEn: "Define Molarity and Molality with their formulas.",
        qHi: "मोलरता और मोललता की परिभाषा व सूत्र लिखें।",
        aEn: "Molarity (M) = moles of solute / volume of solution (L). Molality (m) = moles of solute / mass of solvent (kg).",
        aHi: "मोलरता (M) = विलेय के मोल / विलयन का आयतन (L)। मोललता (m) = विलेय के मोल / विलायक का द्रव्यमान (kg)।"
      },
      {
        qEn: "What is Lanthanoid Contraction?",
        qHi: "लैंथेनॉइड संकुचन क्या है?",
        aEn: "The steady decrease in atomic and ionic radii of lanthanoids with increasing atomic number due to poor shielding by 4f electrons.",
        aHi: "4f इलेक्ट्रॉनों के कमजोर परिरक्षण प्रभाव के कारण परमाणु क्रमांक बढ़ने के साथ त्रिज्या का लगातार घटना लैंथेनॉइड संकुचन है।"
      },
      {
        qEn: "Explain the Lucas Test for distinguishing 1°, 2°, and 3° alcohols.",
        qHi: "1°, 2° तथा 3° ऐल्कोहॉल में अंतर हेतु ल्यूकास परीक्षण लिखें।",
        aEn: "With Lucas reagent (anhydrous ZnCl₂ + conc. HCl): 3° alcohol gives immediate turbidity, 2° gives turbidity in ~5 min, 1° shows no turbidity at room temp.",
        aHi: "ल्यूकास अभिकर्मक (ZnCl₂ + HCl) के साथ 3° तुरंत धुंधलापन देता है, 2° लगभग 5 मिनट में, और 1° कमरे के ताप पर नहीं।"
      },
      {
        qEn: "What are Zwitter ions?",
        qHi: "ज़्विटर आयन (Zwitter ion) क्या होते हैं?",
        aEn: "In aqueous solution, an amino acid forms a dipolar ion carrying both positive (−NH₃⁺) and negative (−COO⁻) charges simultaneously, called a Zwitter ion.",
        aHi: "जलीय विलयन में अमीनो अम्ल द्विध्रुवीय आयन (−NH₃⁺ और −COO⁻) बनाता है, जिसे ज़्विटर आयन कहते हैं।"
      },
      {
        qEn: "Write the reaction for Hoffmann Bromamide degradation.",
        qHi: "हॉफमैन ब्रोमाइड निम्नीकरण अभिक्रिया लिखें।",
        aEn: "Amide reacts with Br₂ and alcoholic/aqueous NaOH to give a primary amine with ONE carbon less: R-CONH₂ + Br₂ + 4NaOH → R-NH₂ + Na₂CO₃ + 2NaBr + 2H₂O.",
        aHi: "ऐमाइड की Br₂ व NaOH से अभिक्रिया द्वारा एक कम कार्बन वाला प्राथमिक ऐमीन बनता है।"
      }
    ],
    biology: [
      {
        qEn: "What is Colostrum? Why is it essential for a newborn?",
        qHi: "कोलोस्ट्रम क्या है? यह नवजात के लिए क्यों आवश्यक है?",
        aEn: "The yellowish first milk produced after delivery is colostrum. It is rich in IgA antibodies, providing natural passive immunity to the newborn.",
        aHi: "प्रसव के बाद प्रारंभिक पीले दूध को कोलोस्ट्रम कहते हैं। इसमें IgA एंटीबॉडी भरपूर होते हैं जो नवजात को प्रतिरक्षा देते हैं।"
      },
      {
        qEn: "What is Apomixis and Polyembryony?",
        qHi: "असंगजनन (Apomixis) और बहुभ्रूणता (Polyembryony) क्या हैं?",
        aEn: "Apomixis is seed formation without fertilization. Polyembryony is the presence of more than one embryo in a single seed (e.g., Citrus, Mango).",
        aHi: "बिना निषेचन बीज बनना असंगजनन है। एक ही बीज में एक से अधिक भ्रूण होना बहुभ्रूणता (नींबू, आम) है।"
      },
      {
        qEn: "Define Innate immunity vs Acquired immunity.",
        qHi: "सहज प्रतिरक्षा और उपार्जित प्रतिरक्षा में अंतर बताएं।",
        aEn: "Innate immunity is non-specific and present from birth (skin, tears, stomach HCl). Acquired immunity is pathogen-specific and develops after infection or vaccination.",
        aHi: "सहज प्रतिरक्षा जन्म से मौजूद होती है (त्वचा, आंसू)। उपार्जित प्रतिरक्षा रोग या टीकाकरण के बाद विकसित होती है।"
      },
      {
        qEn: "What is BOD (Biochemical Oxygen Demand)?",
        qHi: "BOD (जैव रासायनिक ऑक्सीजन मांग) क्या है?",
        aEn: "Amount of oxygen consumed by bacteria to oxidize organic matter in 1 liter of water. Higher BOD indicates MORE polluted water.",
        aHi: "1 लीटर जल के कार्बनिक पदार्थों के अपघटन हेतु जीवाणुओं द्वारा आवश्यक ऑक्सीजन को BOD कहते हैं। अधिक BOD = अधिक प्रदूषण।"
      },
      {
        qEn: "What is Red Data Book?",
        qHi: "रेड डेटा बुक क्या है?",
        aEn: "A catalog maintained by IUCN listing rare, endangered, and threatened species of plants and animals for global conservation.",
        aHi: "IUCN द्वारा जारी वह पुस्तक जिसमें संकटग्रस्त व विलुप्तप्राय जीवों और पौधों की सूची होती है।"
      },
      {
        qEn: "Define Eutrophication.",
        qHi: "सुपोषण (Eutrophication) की परिभाषा लिखें।",
        aEn: "Natural aging of a lake due to nutrient enrichment (nitrates & phosphates), causing excessive algal bloom and depletion of dissolved oxygen.",
        aHi: "नाइट्रेट व फॉस्फेट बढ़ने से झील में अत्यधिक शैवाल वृद्धि और ऑक्सीजन की कमी को सुपोषण कहते हैं।"
      }
    ]
  };

  // Extra 5-Mark Long Answers (unique topics to enrich the 15 × 5-Mark Mock Tests)
  const EXTRA_LONGS = {
    physics: [
      {
        id: "xl-phy-1", subject: "physics", titleEn: "Prism Formula Derivation", titleHi: "प्रिज्म सूत्र की उत्पत्ति",
        year: "2023, 2019", diagram: "prism",
        qEn: "Derive the Prism Formula μ = sin[(A + δ_m)/2] / sin(A/2) for minimum deviation of a light ray through a triangular glass prism.",
        qHi: "त्रिभुजाकार कांच के प्रिज्म के लिए न्यूनतम विचलन की स्थिति में प्रिज्म सूत्र μ = sin[(A + δ_m)/2] / sin(A/2) की उत्पत्ति करें।",
        steps: [
          { label: "Step 1 · Geometry & Angle Relations", en: "For prism angle A, angles of refraction r₁ and r₂ satisfy r₁ + r₂ = A. Deviation angle δ = (i + e) − A.", hi: "प्रिज्म कोण A के लिए r₁ + r₂ = A तथा कुल विचलन कोण δ = (i + e) − A होता है।" },
          { label: "Step 2 · Minimum Deviation Condition", en: "At minimum deviation (δ = δ_m), i = e and r₁ = r₂ = r. Therefore 2r = A ⇒ r = A/2, and δ_m = 2i − A ⇒ i = (A + δ_m)/2.", hi: "न्यूनतम विचलन पर i = e व r₁ = r₂ = r। अतः r = A/2 और i = (A + δ_m)/2।" },
          { label: "Step 3 · Snell's Law", en: "Substituting into μ = sin i / sin r gives μ = sin[(A + δ_m)/2] / sin(A/2). Hence proved!", hi: "स्नेल के नियम μ = sin i / sin r में मान रखने पर: μ = sin[(A + δ_m)/2] / sin(A/2)।" }
        ]
      },
      {
        id: "xl-phy-2", subject: "physics", titleEn: "LCR Series Resonance Circuit", titleHi: "LCR श्रेणी अनुनादी परिपथ",
        year: "2022, 2018",
        qEn: "Derive the impedance (Z) and resonant frequency (f₀) of a series LCR AC circuit using a phasor diagram.",
        qHi: "फेजर आरेख द्वारा श्रेणी LCR प्रत्यावर्ती धारा परिपथ की प्रतिबाधा (Z) और अनुनादी आवृत्ति (f₀) ज्ञात करें।",
        steps: [
          { label: "Step 1 · Voltage Phasors", en: "V_R is in phase with I, V_L leads I by 90°, and V_C lags I by 90°. Net reactive voltage is (V_L − V_C).", hi: "V_R धारा के समान कला में है, V_L धारा से 90° आगे व V_C 90° पीछे होता है।" },
          { label: "Step 2 · Impedance Formula", en: "By Pythagoras theorem: V² = V_R² + (V_L − V_C)² = I²[R² + (X_L − X_C)²] ⇒ Z = √[R² + (X_L − X_C)²].", hi: "पाइथागोरस प्रमेय से: Z = √[R² + (X_L − X_C)²]।" },
          { label: "Step 3 · Resonance Condition", en: "At resonance, X_L = X_C ⇒ ωL = 1/(ωC) ⇒ f₀ = 1 / [2π√(LC)]. Impedance is minimum (= R) and current is maximum.", hi: "अनुनाद पर X_L = X_C ⇒ f₀ = 1 / [2π√(LC)]। इस स्थिति में धारा अधिकतम होती है।" }
        ]
      }
    ],
    chemistry: [
      {
        id: "xl-chem-1", subject: "chemistry", titleEn: "First-Order Integrated Rate Law", titleHi: "प्रथम कोटि अभिक्रिया का समाकलित वेग समीकरण",
        year: "2023, 2020",
        qEn: "Derive the integrated rate equation and half-life expression for a First-Order chemical reaction. Show that t₁/₂ is independent of initial concentration.",
        qHi: "प्रथम कोटि की अभिक्रिया के लिए समाकलित वेग समीकरण तथा अर्द्ध-आयुकाल का सूत्र स्थापित करें और सिद्ध करें कि t₁/₂ प्रारंभिक सांद्रता से स्वतंत्र है।",
        steps: [
          { label: "Step 1 · Differential Equation", en: "For R → P, Rate = −d[R]/dt = k[R]. Rearranging: d[R]/[R] = −k dt.", hi: "अभिक्रिया R → P के लिए −d[R]/dt = k[R] ⇒ d[R]/[R] = −k dt।" },
          { label: "Step 2 · Integration", en: "Integrating from t = 0 ([R]₀) to t ([R]): ln([R]₀/[R]) = kt ⇒ k = (2.303 / t) log([R]₀ / [R]).", hi: "समाकलन करने पर: k = (2.303 / t) log([R]₀ / [R]) प्राप्त होता है।" },
          { label: "Step 3 · Half-Life Derivation", en: "At t = t₁/₂, [R] = [R]₀ / 2. Thus t₁/₂ = (2.303 / k) log(2) = (2.303 × 0.3010)/k = 0.693 / k. Clearly independent of [R]₀!", hi: "t = t₁/₂ पर [R] = [R]₀/2 रखने पर: t₁/₂ = 0.693 / k। यह [R]₀ पर निर्भर नहीं करता।" }
        ]
      },
      {
        id: "xl-chem-2", subject: "chemistry", titleEn: "Contact Process for H₂SO₄", titleHi: "संपर्क विधि द्वारा H₂SO₄ का निर्माण",
        year: "2022, 2017",
        qEn: "Explain the manufacture of Sulphuric Acid (H₂SO₄) by the Contact Process with chemical equations, catalyst, and optimum conditions.",
        qHi: "संपर्क विधि द्वारा सल्फ्यूरिक अम्ल (H₂SO₄) के औद्योगिक निर्माण की रासायनिक अभिक्रियाएं, उत्प्रेरक एवं शर्तें लिखें।",
        steps: [
          { label: "Step 1 · Burning & Oxidation", en: "S + O₂ → SO₂. Then 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = −196.6 kJ/mol (reversible & exothermic).", hi: "पहले S + O₂ → SO₂, फिर 2SO₂ + O₂ ⇌ 2SO₃ (ΔH = −196.6 kJ/mol, ऊष्माक्षेपी)।" },
          { label: "Step 2 · Conditions & Catalyst", en: "Catalyst: V₂O₅ (Vanadium pentoxide). Temperature: 720 K. Pressure: 2 bar.", hi: "उत्प्रेरक: V₂O₅, ताप: 720 K, दाब: 2 bar।" },
          { label: "Step 3 · Oleum Formation & Dilution", en: "SO₃ is absorbed in conc. H₂SO₄ to form Oleum (H₂S₂O₇), then diluted carefully with water: H₂S₂O₇ + H₂O → 2H₂SO₄.", hi: "SO₃ को सांद्र H₂SO₄ में अवशोषित कर ओलियम (H₂S₂O₇) बनाते हैं और फिर जल मिलाकर 2H₂SO₄ प्राप्त करते हैं।" }
        ]
      }
    ],
    biology: [
      {
        id: "xl-bio-1", subject: "biology", titleEn: "Structure of Human Antibody (H₂L₂)", titleHi: "एंटीबॉडी अणु की संरचना (H₂L₂)",
        year: "2023, 2020", diagram: "antibody",
        qEn: "Describe the structure of a typical Antibody molecule (H₂L₂) and name the five types of immunoglobulins with one function each.",
        qHi: "एंटीबॉडी अणु (H₂L₂) की संरचना का वर्णन करें तथा पाँच प्रकार के इम्यूनोग्लोबुलिन के नाम एवं कार्य लिखें।",
        steps: [
          { label: "Step 1 · Y-Shaped H₂L₂ Structure", en: "Each antibody consists of 4 polypeptide chains: 2 Heavy (H) chains and 2 Light (L) chains linked by disulfide (−S−S−) bonds, forming a Y-shape with two antigen-binding sites at the variable tips.", hi: "प्रत्येक एंटीबॉडी 2 भारी (H) और 2 हल्की (L) पॉलीपेप्टाइड श्रृंखलाओं से बना होता है जो डाइसल्फाइड (−S−S−) बंधों से जुड़ी होती हैं।" },
          { label: "Step 2 · Five Classes (GAMED)", en: "IgG (most abundant, crosses placenta), IgA (colostrum/saliva, mucosal immunity), IgM (first antibody formed in infection), IgE (allergic reactions), IgD (B-cell receptor).", hi: "IgG (प्लेसेंटा पार करता है), IgA (कोलोस्ट्रम में), IgM (प्रथम प्रतिरक्षा), IgE (एलर्जी में), IgD (B-कोशिका ग्राही)।" }
        ]
      },
      {
        id: "xl-bio-2", subject: "biology", titleEn: "Human Insulin (Humulin) & Gene Therapy", titleHi: "कृत्रिम मानव इंसुलिन (ह्युमुलिन) एवं जीन चिकित्सा",
        year: "2022, 2018",
        qEn: "Explain how genetically engineered human insulin (Humulin) was produced by Eli Lilly, and describe the first clinical Gene Therapy (ADA deficiency).",
        qHi: "एली लिली द्वारा आनुवंशिक रूप से निर्मित मानव इंसुलिन (ह्युमुलिन) की विधि एवं प्रथम जीन चिकित्सा (ADA की कमी) को समझाएं।",
        steps: [
          { label: "Step 1 · Pro-insulin vs Mature Insulin", en: "Mature insulin has two chains (A & B) linked by disulfide bridges. Pro-insulin has an extra C-peptide which is removed during maturation.", hi: "परिपक्व इंसुलिन में A व B श्रृंखलाएं डाइसल्फाइड बंध से जुड़ी होती हैं; प्रो-इंसुलिन में अतिरिक्त C-पेप्टाइड होता है।" },
          { label: "Step 2 · Eli Lilly Synthesis (1983)", en: "Two DNA sequences for human insulin chains A and B were inserted separately into E. coli plasmids. Extracted chains were combined chemically using disulfide bonds to form functional Humulin.", hi: "एली लिली ने A व B श्रृंखलाओं के DNA को अलग-अलग ई. कोलाई में डालकर बनाया और फिर डाइसल्फाइड बंधों से जोड़ा।" },
          { label: "Step 3 · Gene Therapy (1990)", en: "Given to a 4-year-old girl lacking Adenosine Deaminase (ADA). Functional ADA cDNA was introduced into her lymphocytes via retroviral vector and infused back.", hi: "1990 में ADA की कमी वाली बच्ची के लिम्फोसाइट्स में रेट्रोवायरस द्वारा क्रियाशील ADA जीन डाला गया।" }
        ]
      }
    ]
  };

  function getMcqPool(sub) {
    const subs = sub === "pcb" ? ["physics", "chemistry", "biology"] : [sub];
    const pool = [];
    subs.forEach(s => {
      (window.PYQ_BANK?.[s]?.mcqs || []).forEach(m => pool.push({ ...m, subject: s }));
    });
    return pool;
  }

  function getShortPool(sub) {
    const subs = sub === "pcb" ? ["physics", "chemistry", "biology"] : [sub];
    const pool = [];
    subs.forEach(s => {
      (window.PYQ_BANK?.[s]?.shorts || []).forEach(q => pool.push({ ...q, subject: s }));
      (EXTRA_SHORTS[s] || []).forEach(q => pool.push({ ...q, subject: s }));
    });
    return pool;
  }

  function getLongPool(sub) {
    const subs = sub === "pcb" ? ["physics", "chemistry", "biology"] : [sub];
    const allChapters = [
      ...(window.PHYSICS_DATA || []),
      ...(window.CHEMISTRY_DATA || []),
      ...(window.BIOLOGY_DATA || [])
    ];
    const pool = [];
    subs.forEach(s => {
      allChapters
        .filter(c => c.subject === s && c.longQuestions && c.longQuestions.length)
        .forEach(c => {
          c.longQuestions.forEach(lq => {
            pool.push({
              ...lq,
              subject: s,
              titleEn: c.titleEn,
              titleHi: c.titleHi,
              diagram: c.diagram || null
            });
          });
        });
      (EXTRA_LONGS[s] || []).forEach(xl => pool.push(xl));
    });
    return pool;
  }

  // Deterministic coprime-stride selection so every Set N gets a UNIQUE exact-length set
  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function pickDistinct(pool, count, setNum, seed) {
    if (!pool.length) return [];
    const len = pool.length;
    const start = (setNum + seed) % len;
    let step = (setNum * 2 - 1) % len;
    if (step <= 0) step = 1;
    while (gcd(step, len) !== 1) step = (step % len) + 1;
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(pool[(start + i * step) % len]);
    }
    return out;
  }

  // Build exactly 60 Distinct Mock Tests!
  const MOCK_TESTS = [];
  let counter = 1;
  const pad = n => String(n).padStart(2, "0");

  // 1) 20 × 1-Mark Objective Mock Tests (5 Phy + 5 Chem + 5 Bio + 5 PCB Mix)
  ["physics", "chemistry", "biology", "pcb"].forEach((sub, si) => {
    for (let s = 1; s <= 5; s++) {
      const qCount = sub === "pcb" ? 15 : 10;
      MOCK_TESTS.push({
        id: `mt-${pad(counter)}`,
        code: `MT-${pad(counter)}`,
        type: "1mark",
        subject: sub,
        setNum: s,
        titleEn: `${sub === "pcb" ? "PCB Mix" : sub[0].toUpperCase() + sub.slice(1)} · 1-Mark Objective Set ${s}`,
        titleHi: `${sub === "pcb" ? "PCB मिक्स" : sub === "physics" ? "भौतिकी" : sub === "chemistry" ? "रसायन" : "जीव विज्ञान"} · 1-अंक वस्तुनिष्ठ सेट ${s}`,
        qCount,
        totalMarks: qCount,
        durationMin: qCount,
        seed: 7 + si * 5 + s
      });
      counter++;
    }
  });

  // 2) 20 × 2-Mark Short Answer Mock Tests (5 Phy + 5 Chem + 5 Bio + 5 PCB Mix)
  ["physics", "chemistry", "biology", "pcb"].forEach((sub, si) => {
    for (let s = 1; s <= 5; s++) {
      const qCount = sub === "pcb" ? 6 : 5;
      MOCK_TESTS.push({
        id: `mt-${pad(counter)}`,
        code: `MT-${pad(counter)}`,
        type: "2mark",
        subject: sub,
        setNum: s,
        titleEn: `${sub === "pcb" ? "PCB Mix" : sub[0].toUpperCase() + sub.slice(1)} · 2-Mark Short Set ${s}`,
        titleHi: `${sub === "pcb" ? "PCB मिक्स" : sub === "physics" ? "भौतिकी" : sub === "chemistry" ? "रसायन" : "जीव विज्ञान"} · 2-अंक लघु उत्तरीय सेट ${s}`,
        qCount,
        totalMarks: qCount * 2,
        durationMin: qCount * 3,
        seed: 11 + si * 4 + s
      });
      counter++;
    }
  });

  // 3) 15 × 5-Mark Long Answer Mock Tests (4 Phy + 4 Chem + 4 Bio + 3 PCB Mix)
  const longPlan = [
    ["physics", 4], ["chemistry", 4], ["biology", 4], ["pcb", 3]
  ];
  longPlan.forEach(([sub, sets], si) => {
    for (let s = 1; s <= sets; s++) {
      const qCount = sub === "pcb" ? 3 : 2;
      MOCK_TESTS.push({
        id: `mt-${pad(counter)}`,
        code: `MT-${pad(counter)}`,
        type: "5mark",
        subject: sub,
        setNum: s,
        titleEn: `${sub === "pcb" ? "PCB Mix" : sub[0].toUpperCase() + sub.slice(1)} · 5-Mark Long Set ${s}`,
        titleHi: `${sub === "pcb" ? "PCB मिक्स" : sub === "physics" ? "भौतिकी" : sub === "chemistry" ? "रसायन" : "जीव विज्ञान"} · 5-अंक दीर्घ उत्तरीय सेट ${s}`,
        qCount,
        totalMarks: qCount * 5,
        durationMin: qCount * 10,
        seed: 13 + si * 3 + s
      });
      counter++;
    }
  });

  // 4) 5 × Full Mixed Board Paper Mock Tests (Section A + B + C combined!)
  ["physics", "chemistry", "biology", "pcb", "pcb"].forEach((sub, idx) => {
    const labelIdx = idx + 1;
    MOCK_TESTS.push({
      id: `mt-${pad(counter)}`,
      code: `MT-${pad(counter)}`,
      type: "full",
      subject: sub,
      setNum: labelIdx,
      titleEn: `Full Board Paper ${labelIdx} · ${sub === "pcb" ? "PCB Grand Mix" : sub[0].toUpperCase() + sub.slice(1)}`,
      titleHi: `पूर्ण बोर्ड मॉडल पेपर ${labelIdx} · ${sub === "pcb" ? "PCB ग्रैंड मिक्स" : sub === "physics" ? "भौतिकी" : sub === "chemistry" ? "रसायन" : "जीव विज्ञान"}`,
      qCount: 12, // 8×1m + 3×2m + 1×5m = 19 marks practice set
      totalMarks: 8 + 6 + 5,
      durationMin: 25,
      seed: 19 + idx * 7
    });
    counter++;
  });

  window.MOCK_TESTS = MOCK_TESTS;
  window.buildMockTestQuestions = function (test) {
    if (test.type === "1mark") {
      return {
        type: "1mark",
        items: pickDistinct(getMcqPool(test.subject), test.qCount, test.setNum, test.seed)
      };
    }
    if (test.type === "2mark") {
      return {
        type: "2mark",
        items: pickDistinct(getShortPool(test.subject), test.qCount, test.setNum, test.seed)
      };
    }
    if (test.type === "5mark") {
      return {
        type: "5mark",
        items: pickDistinct(getLongPool(test.subject), test.qCount, test.setNum, test.seed)
      };
    }
    // Full Mixed Board Paper: 8 MCQs (1m) + 3 Shorts (2m) + 1 Long (5m)
    return {
      type: "full",
      mcqs: pickDistinct(getMcqPool(test.subject), 8, test.setNum, test.seed),
      shorts: pickDistinct(getShortPool(test.subject), 3, test.setNum, test.seed),
      longs: pickDistinct(getLongPool(test.subject), 1, test.setNum, test.seed)
    };
  };
})();
