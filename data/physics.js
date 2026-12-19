/* Bihar Board (BSEB) Class 12 Physics — Complete 14 Chapters
 * Handwritten notes, formulas, SVG diagrams, fully explained 5-mark long answers, Hindi & English YouTube links
 */
window.PHYSICS_DATA = [
  {
    id: "phy-1", subject: "physics", num: 1, unit: "Unit I · Electrostatics", marks: "8 Marks (Unit)",
    titleEn: "Electric Charges and Fields",
    titleHi: "वैद्युत आवेश तथा क्षेत्र",
    summaryEn: "Coulomb's law, electric field lines, electric dipole, electric flux & Gauss's law applications.",
    summaryHi: "कूलॉम का नियम, वैद्युत क्षेत्र रेखाएं, वैद्युत द्विध्रुव, वैद्युत फ्लक्स एवं गॉस का प्रमेय व अनुप्रयोग।",
    formulas: [
      "Coulomb's Law: F = (1 / 4πε₀) · (q₁q₂ / r²), where 1/4πε₀ = 9 × 10⁹ N·m²C⁻²",
      "Electric Field: E = F / q₀ = (1 / 4πε₀) · (q / r²)  [SI unit: N/C or V/m]",
      "Dipole Moment: p = q × 2a  (direction: −q to +q)",
      "Axial E = (1/4πε₀) · (2p/r³)   |   Equatorial E = (1/4πε₀) · (p/r³)",
      "Torque on dipole: τ = pE sin θ  (Vector: τ⃗ = p⃗ × E⃗)",
      "Gauss's Law: Φ = ∮ E⃗ · dS⃗ = q_enclosed / ε₀"
    ],
    notes: [
      {
        h: "Key Handwritten Concepts (मुख्य बिंदु)",
        pointsEn: [
          "Quantization of charge: q = ±ne, where e = 1.6 × 10⁻¹⁹ C. Charge is always conserved and invariant.",
          "Electric field lines start from positive charge, end at negative charge, never form closed loops, and NEVER intersect each other.",
          "Gauss's Law applies to any closed surface (Gaussian surface) regardless of shape or size; only the charge enclosed inside matters."
        ],
        pointsHi: [
          "आवेश का क्वांटमीकरण: q = ±ne, जहाँ e = 1.6 × 10⁻¹⁹ C होता है। आवेश सदैव संरक्षित रहता है।",
          "वैद्युत क्षेत्र रेखाएं धन आवेश से प्रारंभ होकर ऋण आवेश पर समाप्त होती हैं और कभी एक-दूसरे को नहीं काटतीं।",
          "गॉस का नियम किसी भी आकार की बंद सतह के लिए लागू होता है; केवल सतह के अंदर स्थित कुल आवेश मायने रखता है।"
        ]
      }
    ],
    diagram: "gauss_sphere",
    longQuestions: [
      {
        year: "2024, 2021, 2018",
        marks: 5,
        qEn: "State and prove Gauss's Law in electrostatics. Also derive electric field due to a uniformly charged infinite straight wire.",
        qHi: "स्थिरवैद्युतिकी में गॉस का प्रमेय लिखें एवं सिद्ध करें। इसके द्वारा एकसमान आवेशित अनंत लंबे सीधे तार के कारण वैद्युत क्षेत्र का व्यंजक प्राप्त करें।",
        steps: [
          {
            label: "Step 1 · Statement (कथन)",
            en: "Gauss's Law states that the total electric flux (Φ) passing through any closed surface in vacuum is equal to 1/ε₀ times the net charge (q) enclosed by that surface: Φ = ∮ E⃗ · dS⃗ = q / ε₀.",
            hi: "गॉस के नियम के अनुसार निर्वात में किसी बंद पृष्ठ से गुजरने वाला कुल वैद्युत फ्लक्स (Φ), उस पृष्ठ द्वारा परिबद्ध कुल आवेश (q) का 1/ε₀ गुना होता है: Φ = ∮ E⃗ · dS⃗ = q / ε₀।"
          },
          {
            label: "Step 2 · Proof using Spherical Surface (उत्पत्ति)",
            en: "Consider a point charge +q at the center O of a sphere of radius r. Take a small area element dS on the surface. Electric field E is radially outward, so the angle θ between E⃗ and dS⃗ is 0°. Therefore, dΦ = E dS cos 0° = E dS. Integrating over the whole sphere: Φ = ∮ E dS = E ∮ dS = (1/4πε₀ · q/r²) × (4πr²) = q / ε₀. Hence proved!",
            hi: "त्रिज्या r के एक गोले के केंद्र O पर +q आवेश मान लें। पृष्ठ पर एक छोटा क्षेत्रफल dS लें। वैद्युत क्षेत्र E त्रिज्य रूप से बाहर की ओर है, अतः θ = 0°। इसलिए dΦ = E dS cos 0° = E dS। पूरे गोले पर समाकलन करने पर: Φ = E × 4πr² = (q / 4πε₀r²) × 4πr² = q / ε₀। यही सिद्ध करना था!"
          },
          {
            label: "Step 3 · Infinite Wire Application (अनंत तार का अनुप्रयोग)",
            en: "Take a coaxial cylindrical Gaussian surface of radius r and length L around a wire of linear charge density λ (q = λL). Flux through top & bottom circular faces is ZERO because θ = 90° (cos 90° = 0). Through the curved surface, θ = 0° so Φ = E × (2πrL). By Gauss's Law: E(2πrL) = λL / ε₀ ⇒ E = λ / (2πε₀r). Exam Tip: Draw the cylinder clearly and show E⃗ ⟂ dS⃗ at the ends to earn full 5/5 marks!",
            hi: "रेखीय आवेश घनत्व λ वाले तार के चारों ओर त्रिज्या r व लंबाई L का बेलनाकार गॉसियन पृष्ठ लें (q = λL)। ऊपर और नीचे के वृत्ताकार पृष्ठों से फ्लक्स शून्य है क्योंकि θ = 90°। केवल वक्र पृष्ठ से Φ = E × (2πrL)। गॉस के नियम से: E(2πrL) = λL / ε₀ ⇒ E = λ / (2πε₀r)। परीक्षा टिप: पूरे 5 अंक पाने के लिए बेलन का स्पष्ट चित्र बनाएं।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Electric Charges & Fields Full One-Shot (Hindi)", channel: "PW Bihar Board / Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Chapter+1+Electric+Charges+and+Fields+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Electric Charges & Fields & Gauss Law (English)", channel: "LearnoHub / Magnet Brains", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Chapter+1+Electric+Charges+and+Fields+One+Shot+English" }
    ]
  },
  {
    id: "phy-2", subject: "physics", num: 2, unit: "Unit I · Electrostatics", marks: "8 Marks (Unit)",
    titleEn: "Electrostatic Potential and Capacitance",
    titleHi: "स्थिरवैद्युत विभव तथा धारिता",
    summaryEn: "Electric potential, equipotential surfaces, dipole potential, parallel plate capacitor & energy stored.",
    summaryHi: "वैद्युत विभव, समविभव पृष्ठ, द्विध्रुव विभव, समानांतर प्लेट संधारित्र एवं संचित ऊर्जा।",
    formulas: [
      "Potential: V = W / q₀ = (1/4πε₀) · (q/r)  [Unit: Volt = J/C]",
      "Relation: E = −dV / dr",
      "Dipole Potential: V = (1/4πε₀) · (p cos θ / r²)",
      "Parallel Plate Capacitor: C = ε₀A / d  (with dielectric k: C = kε₀A / d)",
      "Series: 1/C_s = 1/C₁ + 1/C₂   |   Parallel: C_p = C₁ + C₂",
      "Energy Stored: U = ½CV² = Q²/(2C) = ½QV"
    ],
    notes: [
      {
        h: "Handwritten Notes (मुख्य बिंदु)",
        pointsEn: [
          "Equipotential surface has equal potential at every point; work done to move a charge along it is zero, and E is always perpendicular to it.",
          "With a dielectric slab of thickness t (< d) between plates: C = ε₀A / [d − t(1 − 1/k)].",
          "Energy density in electric field: u = ½ ε₀ E²."
        ],
        pointsHi: [
          "समविभव पृष्ठ के प्रत्येक बिंदु पर विभव समान होता है; इस पर आवेश को घुमाने में किया गया कार्य शून्य होता है।",
          "t मोटाई की परावैद्युत पट्टी रखने पर धारिता: C = ε₀A / [d − t(1 − 1/k)]।",
          "वैद्युत क्षेत्र में ऊर्जा घनत्व: u = ½ ε₀ E²।"
        ]
      }
    ],
    longQuestions: [
      {
        year: "2023, 2020, 2017",
        marks: 5,
        qEn: "Derive the expression for the capacitance of a parallel plate capacitor with a dielectric slab of thickness t partially filling the space between the plates.",
        qHi: "समानांतर प्लेट संधारित्र की धारिता का व्यंजक ज्ञात करें जब प्लेटों के बीच t मोटाई की परावैद्युत पट्टी रखी हो।",
        steps: [
          {
            label: "Step 1 · Setup & Electric Fields",
            en: "Let two parallel conducting plates of area A be separated by distance d, carrying charges +Q and −Q (surface density σ = Q/A). Insert a dielectric slab of thickness t (< d) and dielectric constant K. Air thickness is (d − t). Field in air: E₀ = σ / ε₀. Field inside dielectric: E = E₀ / K = σ / (Kε₀).",
            hi: "माना क्षेत्रफल A की दो समानांतर प्लेटें d दूरी पर रखी हैं। उन पर +Q और −Q आवेश हैं (σ = Q/A)। इनके बीच t मोटाई व K परावैद्युतांक की पट्टी रखी है। हवा की मोटाई = (d − t)। हवा में क्षेत्र E₀ = σ/ε₀ और परावैद्युत में E = σ/(Kε₀)।"
          },
          {
            label: "Step 2 · Potential Difference (विभवांतर)",
            en: "Total potential difference V = E₀(d − t) + E·t = (σ/ε₀)(d − t) + (σ/Kε₀)t = (Q / Aε₀) [d − t + t/K] = (Q / Aε₀) [d − t(1 − 1/K)].",
            hi: "कुल विभवांतर V = E₀(d − t) + E·t = (σ/ε₀)[d − t + t/K] = (Q / Aε₀)[d − t(1 − 1/K)]।"
          },
          {
            label: "Step 3 · Capacitance Formula & Special Cases",
            en: "Since C = Q / V, we get C = ε₀A / [d − t(1 − 1/K)]. Special Case 1: If completely filled (t = d), C = Kε₀A / d (capacitance becomes K times!). Special Case 2: If conducting metal slab (K = ∞), C = ε₀A / (d − t).",
            hi: "चूँकि C = Q/V, अतः C = ε₀A / [d − t(1 − 1/K)]। विशेष स्थिति 1: यदि पूरी जगह भर जाए (t = d), तो C = Kε₀A/d। विशेष स्थिति 2: धातु की पट्टी (K = ∞) के लिए C = ε₀A/(d − t)।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Electrostatic Potential & Capacitance One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Chapter+2+Electrostatic+Potential+and+Capacitance+Hindi+Bihar+Board" },
      { lang: "en", title: "Potential & Capacitance Full Revision (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Chapter+2+Electrostatic+Potential+and+Capacitance+One+Shot+English" }
    ]
  },
  {
    id: "phy-3", subject: "physics", num: 3, unit: "Unit II · Current Electricity", marks: "7 Marks (Unit)",
    titleEn: "Current Electricity",
    titleHi: "विद्युत धारा",
    summaryEn: "Drift velocity, Ohm's law, resistivity, Kirchhoff's laws, Wheatstone bridge & potentiometer.",
    summaryHi: "अपवाह वेग, ओम का नियम, प्रतिरोधकता, किरचॉफ के नियम, व्हीटस्टोन सेतु एवं विभवमापी।",
    formulas: [
      "I = n e A v_d   |   Drift velocity: v_d = (eE / m) τ",
      "Ohm's Law: V = IR,   R = ρL / A,   ρ = m / (ne²τ)",
      "Electric Power: P = VI = I²R = V²/R",
      "Balanced Wheatstone Bridge: P / Q = R / S",
      "Kirchhoff's Laws: ΣI = 0 (KCL - charge conservation) | ΣV = 0 (KVL - energy conservation)"
    ],
    notes: [
      {
        h: "Key Exam Points (महत्वपूर्ण बिंदु)",
        pointsEn: [
          "KCL is based on conservation of electric charge; KVL is based on conservation of energy.",
          "Potentiometer is better than voltmeter for measuring EMF because it draws ZERO current at null deflection.",
          "Temperature increase increases resistance of conductors (positive α) and decreases resistance of semiconductors (negative α)."
        ],
        pointsHi: [
          "किरचॉफ का पहला नियम (KCL) आवेश संरक्षण पर और दूसरा नियम (KVL) ऊर्जा संरक्षण पर आधारित है।",
          "विभवमापी वोल्टमीटर से बेहतर है क्योंकि संतुलन बिंदु पर यह सेल से कोई धारा नहीं लेता।",
          "ताप बढ़ने पर चालकों का प्रतिरोध बढ़ता है जबकि अर्द्धचालकों का प्रतिरोध घटता है।"
        ]
      }
    ],
    diagram: "wheatstone",
    longQuestions: [
      {
        year: "2025, 2022, 2019",
        marks: 5,
        qEn: "State Kirchhoff's laws of electrical networks. Using them, derive the balance condition of a Wheatstone bridge (P/Q = R/S).",
        qHi: "किरचॉफ के नियम लिखें। इनकी सहायता से व्हीटस्टोन सेतु के संतुलन की शर्त (P/Q = R/S) प्राप्त करें।",
        steps: [
          {
            label: "Step 1 · Kirchhoff's Two Laws",
            en: "First Law (Junction/KCL): Algebraic sum of currents meeting at any junction is zero (ΣI = 0). Based on charge conservation. Second Law (Loop/KVL): Algebraic sum of potential changes around any closed loop is zero (ΣΔV = 0). Based on energy conservation.",
            hi: "प्रथम नियम (संधि नियम): किसी संधि पर मिलने वाली समस्त धाराओं का बीजगणितीय योग शून्य होता है (ΣI = 0)। यह आवेश संरक्षण पर आधारित है। द्वितीय नियम (पाश नियम): किसी बंद परिपथ में समस्त विभवांतरों का योग शून्य होता है (ΣΔV = 0)। यह ऊर्जा संरक्षण पर आधारित है।"
          },
          {
            label: "Step 2 · Applying KVL to Both Loops",
            en: "In the Wheatstone bridge ABCD, four resistors P, Q, R, S form a diamond with galvanometer G between B and D. At balance condition, no current flows through G (I_g = 0). Therefore, I₁ flows through P & Q, and I₂ flows through R & S. Loop ABDA: −I₁P + I₂R = 0 ⇒ I₁P = I₂R ...(1). Loop BCDB: −I₁Q + I₂S = 0 ⇒ I₁Q = I₂S ...(2).",
            hi: "व्हीटस्टोन सेतु ABCD में संतुलन की अवस्था में गैल्वेनोमीटर से धारा I_g = 0 होती है। अतः P व Q में I₁ तथा R व S में I₂ धारा बहती है। बंद पाश ABDA में KVL लगाने पर: I₁P = I₂R ...(1)। बंद पाश BCDB में: I₁Q = I₂S ...(2)।"
          },
          {
            label: "Step 3 · Dividing Equations",
            en: "Divide eq (1) by eq (2): (I₁P) / (I₁Q) = (I₂R) / (I₂S) ⇒ P / Q = R / S. This is the required Wheatstone bridge balance condition. Using three known resistors, the unknown resistance S = (Q/P)R can be measured accurately!",
            hi: "समीकरण (1) को (2) से भाग देने पर: P / Q = R / S प्राप्त होता है। यही संतुलन की अभीष्ट शर्त है। इस सूत्र से अज्ञात प्रतिरोध S = (Q/P)R निकाला जा सकता है।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Current Electricity & Kirchhoff Laws (Hindi)", channel: "Disha Science Classes", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Current+Electricity+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Current Electricity & Wheatstone Bridge (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Current+Electricity+Wheatstone+Bridge+English" }
    ]
  },
  {
    id: "phy-4", subject: "physics", num: 4, unit: "Unit III · Magnetic Effects", marks: "8 Marks (Unit)",
    titleEn: "Moving Charges and Magnetism",
    titleHi: "गतिमान आवेश और चुंबकत्व",
    summaryEn: "Biot-Savart law, Ampere's circuital law, Lorentz force, cyclotron & moving coil galvanometer.",
    summaryHi: "बायो-सावर्ट नियम, एम्पियर का परिपथीय नियम, लॉरेंज बल, साइक्लोट्रॉन व चल कुंडली गैल्वेनोमीटर।",
    formulas: [
      "Biot-Savart Law: dB = (μ₀ / 4π) · (I dl sin θ / r²)",
      "Circular coil center: B = μ₀NI / (2R)",
      "Lorentz Force: F⃗ = q(E⃗ + v⃗ × B⃗)   |   Magnetic force: F = qvB sin θ",
      "Ampere's Law: ∮ B⃗ · dl⃗ = μ₀ I_enc   |   Solenoid: B = μ₀nI",
      "Galvanometer to Ammeter: Shunt S = (I_g G) / (I − I_g) in parallel",
      "Galvanometer to Voltmeter: High R = (V / I_g) − G in series"
    ],
    notes: [
      {
        h: "Quick Revision Points",
        pointsEn: [
          "Magnetic force does zero work on a moving charge because F⃗ is always perpendicular to velocity v⃗.",
          "Ideal ammeter has zero resistance; ideal voltmeter has infinite resistance."
        ],
        pointsHi: [
          "चुंबकीय बल गतिमान आवेश पर कोई कार्य नहीं करता क्योंकि बल सदैव वेग के लंबवत होता है।",
          "आदर्श एमीटर का प्रतिरोध शून्य और आदर्श वोल्टमीटर का प्रतिरोध अनंत होता है।"
        ]
      }
    ],
    longQuestions: [
      {
        year: "2024, 2019",
        marks: 5,
        qEn: "State Biot-Savart law. Using it, derive the magnetic field at the center and on the axis of a current-carrying circular loop.",
        qHi: "बायो-सावर्ट नियम लिखें। इसके द्वारा धारावाही वृत्ताकार कुंडली के केंद्र एवं अक्ष पर चुंबकीय क्षेत्र ज्ञात करें।",
        steps: [
          {
            label: "Step 1 · Biot-Savart Law",
            en: "Magnetic field dB due to current element I·dl at distance r is directly proportional to I, dl, sin θ and inversely proportional to r²: dB = (μ₀/4π) (I dl sin θ / r²), where μ₀/4π = 10⁻⁷ T·m/A.",
            hi: "किसी धारा अल्पांश I·dl के कारण r दूरी पर चुंबकीय क्षेत्र dB = (μ₀/4π)(I dl sin θ / r²) होता है।"
          },
          {
            label: "Step 2 · Field at Center of Loop",
            en: "For a circular loop of radius R, angle between dl and r is θ = 90° (sin 90° = 1). Integrating around circumference 2πR: B = (μ₀I / 4πR²) × (2πR) = μ₀I / (2R). For N turns: B = μ₀NI / (2R).",
            hi: "वृत्ताकार लूप के केंद्र पर θ = 90° होता है। पूरी परिधि 2πR पर समाकलन करने पर B = μ₀NI / (2R)।"
          },
          {
            label: "Step 3 · Field on Axis at Distance x",
            en: "Using r = √(R² + x²), vertical components dB cos φ cancel out by symmetry. Only axial components dB sin φ add up, where sin φ = R / r. Thus B = ∮ (μ₀I dl / 4πr²)(R/r) = (μ₀I R / 4πr³)(2πR) = μ₀ I R² / [2(R² + x²)³ᐟ²].",
            hi: "अक्ष पर दूरी x पर लंबवत घटक निरस्त हो जाते हैं और केवल अक्षीय घटक जुड़ते हैं। समाकलन करने पर B = μ₀ N I R² / [2(R² + x²)³ᐟ²] प्राप्त होता है।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Moving Charges & Magnetism One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Chapter+4+Moving+Charges+and+Magnetism+Hindi+Bihar+Board" },
      { lang: "en", title: "Biot-Savart Law & Ampere Law (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Moving+Charges+and+Magnetism+One+Shot+English" }
    ]
  },
  {
    id: "phy-5", subject: "physics", num: 5, unit: "Unit III · Magnetic Effects", marks: "8 Marks (Unit)",
    titleEn: "Magnetism and Matter",
    titleHi: "चुंबकत्व एवं द्रव्य",
    summaryEn: "Bar magnet properties, Earth's magnetic elements, diamagnetic, paramagnetic & ferromagnetic materials.",
    summaryHi: "छड़ चुंबक, पृथ्वी के चुंबकीय अवयव, प्रतिचुंबकीय, अनुचुंबकीय व लौहचुंबकीय पदार्थ।",
    formulas: [
      "Magnetic Dipole Moment: M = m × 2l  [SI unit: A·m²]",
      "Earth's field: B_H = B cos δ,   B_V = B sin δ,   tan δ = B_V / B_H",
      "Relation: μ_r = 1 + χ  (Curie's law: χ ∝ 1/T)"
    ],
    notes: [
      {
        h: "Comparison Table Highlights",
        pointsEn: [
          "Diamagnetic (Bi, Cu, Water): weakly repelled, χ is small & negative, independent of temperature.",
          "Paramagnetic (Al, Na, O₂): weakly attracted, χ is small & positive, obeys Curie's Law (χ ∝ 1/T).",
          "Ferromagnetic (Fe, Co, Ni): strongly attracted, χ is very large & positive, loses property above Curie temperature."
        ],
        pointsHi: [
          "प्रतिचुंबकीय (Bi, Cu, जल): कमजोर प्रतिकर्षण, χ ऋणात्मक।",
          "अनुचुंबकीय (Al, Na, O₂): कमजोर आकर्षण, χ धनात्मक व ताप के व्युत्क्रमानुपाती।",
          "लौहचुंबकीय (Fe, Co, Ni): प्रबल आकर्षण, χ बहुत अधिक धनात्मक, क्यूरी ताप से ऊपर अनुचुंबकीय बन जाता है।"
        ]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Magnetism and Matter Full Chapter (Hindi)", channel: "Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Magnetism+and+Matter+Hindi+Bihar+Board" },
      { lang: "en", title: "Magnetism and Matter NCERT (English)", channel: "Magnet Brains", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Magnetism+and+Matter+One+Shot+English" }
    ]
  },
  {
    id: "phy-6", subject: "physics", num: 6, unit: "Unit IV · EMI & AC", marks: "8 Marks (Unit)",
    titleEn: "Electromagnetic Induction",
    titleHi: "वैद्युतचुंबकीय प्रेरण",
    summaryEn: "Faraday's laws, Lenz's law, motional EMF, self-induction, mutual induction & eddy currents.",
    summaryHi: "फैराडे के नियम, लेंज का नियम, गतिक विद्युत वाहक बल, स्वप्रेरण एवं अन्योन्य प्रेरण।",
    formulas: [
      "Faraday-Lenz Law: e = −N (dΦ / dt)",
      "Motional EMF: e = B l v",
      "Self Induction: e = −L (dI/dt)   |   Energy: U = ½ L I²",
      "Solenoid Inductance: L = μ₀ n² A l"
    ],
    notes: [
      {
        h: "Key Handwritten Points",
        pointsEn: [
          "Lenz's Law gives the direction of induced current and is strictly based on conservation of energy.",
          "Self-inductance L has SI unit Henry (H). Eddy currents are reduced by using laminated cores in transformers."
        ],
        pointsHi: [
          "लेंज का नियम प्रेरित धारा की दिशा बताता है और यह ऊर्जा संरक्षण के सिद्धांत पर आधारित है।",
          "स्वप्रेरकत्व का SI मात्रक हेनरी (H) है।"
        ]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Electromagnetic Induction One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Electromagnetic+Induction+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "EMI Faraday & Lenz Law (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Electromagnetic+Induction+One+Shot+English" }
    ]
  },
  {
    id: "phy-7", subject: "physics", num: 7, unit: "Unit IV · EMI & AC", marks: "8 Marks (Unit)",
    titleEn: "Alternating Current",
    titleHi: "प्रत्यावर्ती धारा",
    summaryEn: "RMS values, LCR series circuit, resonance, power factor, AC generator & transformer.",
    summaryHi: "वर्ग माध्य मूल मान, LCR श्रेणी परिपथ, अनुनाद, शक्ति गुणांक एवं ट्रांसफॉर्मर।",
    formulas: [
      "I_rms = I₀ / √2 ≈ 0.707 I₀   |   V_rms = V₀ / √2",
      "X_L = ωL   |   X_C = 1 / (ωC)",
      "Impedance: Z = √[ R² + (X_L − X_C)² ]",
      "Resonant Frequency: f₀ = 1 / [ 2π √(LC) ]",
      "Average Power: P = V_rms I_rms cos φ  (Power factor = R / Z)",
      "Transformer: V_s / V_p = N_s / N_p = I_p / I_s"
    ],
    notes: [
      {
        h: "Exam Favorites",
        pointsEn: [
          "At resonance in LCR circuit: X_L = X_C, Z is minimum (= R), current is maximum, and power factor cos φ = 1.",
          "Transformer works ONLY on AC (mutual induction), never on DC!"
        ],
        pointsHi: [
          "अनुनाद पर X_L = X_C, प्रतिबाधा न्यूनतम (Z = R) तथा धारा अधिकतम होती है।",
          "ट्रांसफॉर्मर केवल AC पर कार्य करता है (अन्योन्य प्रेरण सिद्धांत), DC पर नहीं।"
        ]
      }
    ],
    longQuestions: [
      {
        year: "2023, 2020, 2016",
        marks: 5,
        qEn: "Explain the principle, construction, working, and energy losses of a Transformer with its formula.",
        qHi: "ट्रांसफॉर्मर का सिद्धांत, बनावट, कार्यविधि, सूत्र तथा इसमें होने वाली ऊर्जा हानियों को विस्तार से समझाएं।",
        steps: [
          {
            label: "Step 1 · Principle (सिद्धांत)",
            en: "A transformer is an electrical device used to step up or step down AC voltage. It works on the principle of Mutual Induction: when alternating current changes in the primary coil, changing magnetic flux links with the secondary coil and induces an EMF.",
            hi: "ट्रांसफॉर्मर एक ऐसी युक्ति है जो प्रत्यावर्ती वोल्टेज को बढ़ाती या घटाती है। यह अन्योन्य प्रेरण (Mutual Induction) के सिद्धांत पर कार्य करता है।"
          },
          {
            label: "Step 2 · Construction & Working Formula",
            en: "It consists of a laminated soft-iron core (to reduce eddy currents) with two insulated copper coils: Primary (N_p turns) and Secondary (N_s turns). By Faraday's law: e_p = −N_p(dΦ/dt) and e_s = −N_s(dΦ/dt). Dividing gives: e_s / e_p = N_s / N_p = k (transformation ratio). For an ideal transformer (Input power = Output power): V_s/V_p = N_s/N_p = I_p/I_s.",
            hi: "इसमें पटलित नर्म लोहे के क्रोड पर प्राथमिक (N_p) व द्वितीयक (N_s) कुंडलियां लिपटी होती हैं। फैराडे के नियम से: V_s/V_p = N_s/N_p = I_p/I_s = k (परिणमन अनुपात)। यदि N_s > N_p तो उच्चायी (Step-up), और N_s < N_p तो अपचायी (Step-down) ट्रांसफॉर्मर।"
          },
          {
            label: "Step 3 · Four Main Energy Losses (ऊर्जा हानियाँ)",
            en: "1) Copper loss (I²R heating in coils — reduced by thick copper wires). 2) Eddy current loss (reduced by laminated core). 3) Hysteresis loss (reduced by using soft iron core). 4) Flux leakage (reduced by winding coils closely on the same core).",
            hi: "1) ताम्र हानि (मोटे तार का प्रयोग कर कम करें)। 2) भंवर धारा हानि (पटलित क्रोड का उपयोग करें)। 3) शैथिल्य हानि (नर्म लोहे का क्रोड लें)। 4) फ्लक्स क्षरण (दोनों कुंडलियां एक साथ लपेटें)।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Alternating Current & Transformer (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Alternating+Current+Transformer+Hindi+Bihar+Board" },
      { lang: "en", title: "AC Circuits & LCR Resonance (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Alternating+Current+One+Shot+English" }
    ]
  },
  {
    id: "phy-8", subject: "physics", num: 8, unit: "Unit V · EM Waves", marks: "3 Marks (Unit)",
    titleEn: "Electromagnetic Waves",
    titleHi: "वैद्युतचुंबकीय तरंगें",
    summaryEn: "Displacement current, transverse nature of EM waves, complete EM spectrum & daily life uses.",
    summaryHi: "विस्थापन धारा, वैद्युतचुंबकीय तरंगों के गुण एवं संपूर्ण स्पेक्ट्रम के उपयोग।",
    formulas: [
      "Speed in vacuum: c = 1 / √(μ₀ε₀) = 3 × 10⁸ m/s",
      "Ratio: E₀ / B₀ = c",
      "Order of increasing frequency: Radio < Micro < IR < Visible < UV < X-ray < Gamma"
    ],
    notes: [
      {
        h: "Quick Memory Trick",
        pointsEn: ["R-M-I-V-U-X-G → Remember: Radio Waves have longest wavelength; Gamma Rays have highest frequency & energy."],
        pointsHi: ["रेडियो तरंगों की तरंगदैर्ध्य सबसे अधिक और गामा किरणों की आवृत्ति व ऊर्जा सबसे अधिक होती है।"]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "EM Waves Full Chapter (Hindi)", channel: "Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Electromagnetic+Waves+Hindi+Bihar+Board" },
      { lang: "en", title: "EM Waves & Spectrum (English)", channel: "Magnet Brains", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Electromagnetic+Waves+One+Shot+English" }
    ]
  },
  {
    id: "phy-9", subject: "physics", num: 9, unit: "Unit VI · Optics", marks: "14 Marks (Unit)",
    titleEn: "Ray Optics and Optical Instruments",
    titleHi: "किरण प्रकाशिकी एवं प्रकाशिक यंत्र",
    summaryEn: "Reflection, refraction, total internal reflection, prism formula, lens maker's formula, microscope & telescope.",
    summaryHi: "परावर्तन, अपवर्तन, पूर्ण आंतरिक परावर्तन, प्रिज्म सूत्र, लेंस मेकर सूत्र एवं दूरदर्शी।",
    formulas: [
      "Mirror: 1/f = 1/v + 1/u   |   Lens: 1/f = 1/v − 1/u",
      "Lens Maker's Formula: 1/f = (μ − 1)(1/R₁ − 1/R₂)",
      "Power of Lens: P = 1/f (m)  [Unit: Dioptre, D]",
      "Prism Formula: μ = sin[(A + δ_m)/2] / sin(A/2)",
      "Snell's Law: μ = sin i / sin r   |   Critical Angle: sin i_c = 1 / μ"
    ],
    notes: [
      {
        h: "High-Weightage Unit Tips",
        pointsEn: ["Ray Optics + Wave Optics together carry 14 marks! Never skip Lens Maker's Formula, Prism formula, and Compound Microscope magnification."],
        pointsHi: ["किरण और तरंग प्रकाशिकी मिलकर 14 अंक के हैं! लेंस मेकर सूत्र और प्रिज्म सूत्र जरूर याद रखें।"]
      }
    ],
    diagram: "prism",
    longQuestions: [
      {
        year: "2024, 2022, 2017",
        marks: 5,
        qEn: "Derive the Lens Maker's Formula: 1/f = (μ − 1)(1/R₁ − 1/R₂) for a thin convex lens placed in air.",
        qHi: "पतले उत्तल लेंस के लिए लेंस मेकर सूत्र 1/f = (μ − 1)(1/R₁ − 1/R₂) की उत्पत्ति करें।",
        steps: [
          {
            label: "Step 1 · Refraction at First Surface",
            en: "Consider a thin convex lens of refractive index μ placed in air (μ₁ = 1) with radii of curvature R₁ and R₂. For an object O at distance u, refraction at first spherical surface forms a virtual image I₁ at distance v₁: (μ/v₁) − (1/u) = (μ − 1)/R₁ ...(1).",
            hi: "वायु में रखे μ अपवर्तनांक के पतले उत्तल लेंस के प्रथम पृष्ठ पर अपवर्तन के लिए (वस्तु दूरी u, प्रथम प्रतिबिंब v₁): (μ/v₁) − (1/u) = (μ − 1)/R₁ ...(1)।"
          },
          {
            label: "Step 2 · Refraction at Second Surface",
            en: "I₁ acts as a virtual object for the second surface (medium μ → air 1), forming final image I at distance v: (1/v) − (μ/v₁) = (1 − μ)/R₂ = −(μ − 1)/R₂ ...(2).",
            hi: "I₁ दूसरे पृष्ठ के लिए आभासी वस्तु का कार्य करता है और अंतिम प्रतिबिंब I दूरी v पर बनता है: (1/v) − (μ/v₁) = −(μ − 1)/R₂ ...(2)।"
          },
          {
            label: "Step 3 · Adding (1) & (2) for Final Formula",
            en: "Adding eq (1) and (2), μ/v₁ cancels out: (1/v) − (1/u) = (μ − 1)(1/R₁ − 1/R₂). Since when object is at infinity (u = ∞), image forms at focus (v = f), we get 1/f = (μ − 1)(1/R₁ − 1/R₂). Hence derived!",
            hi: "समीकरण (1) और (2) को जोड़ने पर μ/v₁ कट जाता है: (1/v) − (1/u) = (μ − 1)(1/R₁ − 1/R₂)। यदि u = ∞ हो तो v = f होता है, अतः 1/f = (μ − 1)(1/R₁ − 1/R₂)।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Ray Optics Full One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Ray+Optics+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Ray Optics & Lens Maker Formula (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Ray+Optics+Lens+Maker+Formula+English" }
    ]
  },
  {
    id: "phy-10", subject: "physics", num: 10, unit: "Unit VI · Optics", marks: "14 Marks (Unit)",
    titleEn: "Wave Optics",
    titleHi: "तरंग प्रकाशिकी",
    summaryEn: "Huygens' principle, Young's double slit interference (YDSE), diffraction & polarization (Brewster's law).",
    summaryHi: "हाइगेन्स का सिद्धांत, यंग का द्वि-स्लिट प्रयोग (व्यतिकरण), विवर्तन एवं ध्रुवण (ब्रूस्टर का नियम)।",
    formulas: [
      "Fringe Width (YDSE): β = λD / d",
      "Constructive path diff: Δx = nλ   |   Destructive: Δx = (2n − 1)λ/2",
      "Brewster's Law: μ = tan i_p",
      "Malus's Law: I = I₀ cos² θ"
    ],
    notes: [
      {
        h: "Key Distinctions",
        pointsEn: ["Interference needs coherent sources (constant phase difference); Diffraction is bending of light around sharp edges. Polarization proves light is a TRANSVERSE wave!"],
        pointsHi: ["व्यतिकरण के लिए कला-संबद्ध स्रोत आवश्यक हैं। ध्रुवण यह सिद्ध करता है कि प्रकाश एक अनुप्रस्थ तरंग है!"]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Wave Optics & YDSE (Hindi)", channel: "Disha Science Classes", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Wave+Optics+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Wave Optics Full Chapter (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Wave+Optics+One+Shot+English" }
    ]
  },
  {
    id: "phy-11", subject: "physics", num: 11, unit: "Unit VII · Dual Nature", marks: "4 Marks (Unit)",
    titleEn: "Dual Nature of Radiation and Matter",
    titleHi: "विकिरण तथा द्रव्य की द्वैत प्रकृति",
    summaryEn: "Photoelectric effect, Einstein's photoelectric equation, work function, de Broglie wavelength.",
    summaryHi: "प्रकाश-विद्युत प्रभाव, आइंस्टीन समीकरण, कार्य फलन एवं डी-ब्रोगली तरंगदैर्ध्य।",
    formulas: [
      "Photon Energy: E = hν = hc / λ  (h = 6.626 × 10⁻³⁴ J·s)",
      "Einstein's Equation: hν = φ₀ + K_max  ⇒  K_max = h(ν − ν₀) = eV₀",
      "de Broglie Wavelength: λ = h / p = h / mv = 12.27 / √V Å (for electron)"
    ],
    notes: [
      {
        h: "Quick Notes",
        pointsEn: ["Photoelectric emission is instantaneous. Stopping potential depends on frequency, NOT intensity. Photoelectric current depends on intensity."],
        pointsHi: ["प्रकाश-विद्युत धारा तीव्रता पर निर्भर करती है, जबकि निरोधी विभव आवृत्ति पर निर्भर करता है।"]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Dual Nature One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Dual+Nature+of+Radiation+and+Matter+Hindi+Bihar+Board" },
      { lang: "en", title: "Photoelectric Effect & de Broglie (English)", channel: "Magnet Brains", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Dual+Nature+One+Shot+English" }
    ]
  },
  {
    id: "phy-12", subject: "physics", num: 12, unit: "Unit VIII · Atoms & Nuclei", marks: "6 Marks (Unit)",
    titleEn: "Atoms",
    titleHi: "परमाणु",
    summaryEn: "Rutherford model, Bohr's postulates, hydrogen spectrum (Lyman, Balmer, Paschen series).",
    summaryHi: "रदरफोर्ड मॉडल, बोर की परिकल्पनाएं एवं हाइड्रोजन स्पेक्ट्रम (लाइमन, बामर, पाश्चन)।",
    formulas: [
      "Bohr Quantization: L = mvr = nh / (2π)",
      "Radius: r_n = 0.529 n² Å   |   Energy: E_n = −13.6 / n² eV",
      "Rydberg Formula: 1/λ = R (1/n₁² − 1/n₂²)   [Lyman: UV, Balmer: Visible, Paschen: IR]"
    ],
    notes: [
      {
        h: "Series Cheat Sheet",
        pointsEn: ["n₁=1: Lyman (UV), n₁=2: Balmer (Visible), n₁=3: Paschen (IR), n₁=4: Brackett (IR), n₁=5: Pfund (IR)."],
        pointsHi: ["लाइमन (पराबैंगनी), बामर (दृश्य), पाश्चन/ब्रैकेट/फुंड (अवरक्त)।"]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Atoms & Bohr Model (Hindi)", channel: "Science Sangrah", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Atoms+Bohr+Model+Hindi+Bihar+Board" },
      { lang: "en", title: "Atoms One-Shot (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Atoms+One+Shot+English" }
    ]
  },
  {
    id: "phy-13", subject: "physics", num: 13, unit: "Unit VIII · Atoms & Nuclei", marks: "6 Marks (Unit)",
    titleEn: "Nuclei",
    titleHi: "नाभिक",
    summaryEn: "Nuclear size, mass defect, binding energy, nuclear fission, fusion & radioactivity.",
    summaryHi: "नाभिक का आकार, द्रव्यमान क्षति, बंधन ऊर्जा, नाभिकीय विखंडन एवं संलयन।",
    formulas: [
      "Nuclear Radius: R = R₀ A¹ᐟ³  (R₀ ≈ 1.2 × 10⁻¹⁵ m)",
      "Einstein Mass-Energy: ΔE = Δm · c²  (1 u ≈ 931.5 MeV)",
      "Radioactive Decay: N = N₀ e⁻ˡᵗ   |   Half-life: T₁/₂ = 0.693 / λ"
    ],
    notes: [
      {
        h: "Key Concepts",
        pointsEn: ["Iron-56 (⁵⁶Fe) has maximum binding energy per nucleon (~8.8 MeV). Sun's energy comes from nuclear fusion of hydrogen into helium."],
        pointsHi: ["⁵⁶Fe की प्रति न्यूक्लिऑन बंधन ऊर्जा सर्वाधिक (~8.8 MeV) होती है। सूर्य की ऊर्जा नाभिकीय संलयन से प्राप्त होती है।"]
      }
    ],
    longQuestions: [],
    videos: [
      { lang: "hi", title: "Nuclei Full Chapter (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Nuclei+One+Shot+Hindi+Bihar+Board" },
      { lang: "en", title: "Nuclei & Binding Energy (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Nuclei+One+Shot+English" }
    ]
  },
  {
    id: "phy-14", subject: "physics", num: 14, unit: "Unit IX · Electronic Devices", marks: "7 Marks (Unit)",
    titleEn: "Semiconductor Electronics",
    titleHi: "अर्द्धचालक इलेक्ट्रॉनिकी",
    summaryEn: "Intrinsic/extrinsic semiconductors (p-type, n-type), p-n junction diode, rectifier & logic gates.",
    summaryHi: "नैज व बाह्य अर्द्धचालक (p व n प्रकार), p-n संधि डायोड, दिष्टकारी एवं लॉजिक गेट।",
    formulas: [
      "Mass Action Law: n_e · n_h = n_i²",
      "Boolean Logic Gates: OR (A+B), AND (A·B), NOT (Ā), NAND (overline A·B), NOR (overline A+B)"
    ],
    notes: [
      {
        h: "Universal Logic Gates",
        pointsEn: ["NAND and NOR are Universal Gates because ANY other gate (AND, OR, NOT) can be constructed using only NAND or only NOR gates."],
        pointsHi: ["NAND और NOR को सार्वत्रिक (Universal) लॉजिक गेट कहते हैं क्योंकि इनसे कोई भी अन्य गेट बनाया जा सकता है।"]
      }
    ],
    diagram: "pn_junction",
    longQuestions: [
      {
        year: "2025, 2021, 2018",
        marks: 5,
        qEn: "Explain the formation of a p–n junction diode (depletion region & barrier potential) and how it acts as a Half-Wave and Full-Wave Rectifier.",
        qHi: "p–n संधि डायोड का निर्माण (अवक्षय परत व विभव प्राचीर) तथा इसके अर्द्ध-तरंग एवं पूर्ण-तरंग दिष्टकारी के रूप में कार्य का वर्णन करें।",
        steps: [
          {
            label: "Step 1 · p–n Junction Formation",
            en: "When p-type (majority holes) and n-type (majority electrons) semiconductors are joined together, electrons diffuse from n→p and holes from p→n. They recombine near the junction, leaving behind immobile negative ions on the p-side and positive ions on the n-side. This charge-carrier-free zone is the Depletion Region, which creates a Barrier Potential (Si ≈ 0.7 V, Ge ≈ 0.3 V).",
            hi: "जब p-प्रकार (होल) और n-प्रकार (इलेक्ट्रॉन) अर्द्धचालकों को जोड़ा जाता है, तो विसरण के कारण संधि के पास दोनों मिलकर उदासीन हो जाते हैं। इससे संधि पर आवेश-वाहक रहित अवक्षय परत (Depletion Layer) व विभव प्राचीर (Si ≈ 0.7V) बन जाता है।"
          },
          {
            label: "Step 2 · Forward & Reverse Bias",
            en: "In Forward Bias (p connected to +, n to −), depletion layer shrinks and large current flows. In Reverse Bias (p to −, n to +), depletion layer widens and negligible current flows. This one-way property makes a diode a Rectifier (AC → DC).",
            hi: "अग्र अभिनति (Forward Bias) में डायोड धारा प्रवाहित होने देता है, जबकि पश्च अभिनति (Reverse Bias) में धारा रोक देता है। इसी गुण का उपयोग दिष्टकारी (AC को DC में बदलने) में होता है।"
          },
          {
            label: "Step 3 · Half-Wave vs Full-Wave Rectifier",
            en: "Half-Wave uses 1 diode: conducts only during positive half-cycles (output is pulsating DC). Full-Wave uses 2 diodes with center-tap transformer (or 4 in bridge): D₁ conducts in positive half, D₂ conducts in negative half — giving continuous unidirectional pulsating DC across the load resistor R_L.",
            hi: "अर्द्ध-तरंग दिष्टकारी में 1 डायोड लगता है और केवल धनात्मक अर्द्ध-चक्र में आउटपुट मिलता है। पूर्ण-तरंग दिष्टकारी में 2 डायोड लगते हैं; पहले आधे चक्र में D₁ और दूसरे आधे चक्र में D₂ धारा प्रवाहित करता है, जिससे लगातार एकदिश DC प्राप्त होता है।"
          }
        ]
      }
    ],
    videos: [
      { lang: "hi", title: "Semiconductor & Logic Gates One-Shot (Hindi)", channel: "PW Bihar Board", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Semiconductor+Electronics+Logic+Gates+Hindi+Bihar+Board" },
      { lang: "en", title: "Semiconductors & Rectifier (English)", channel: "LearnoHub", url: "https://www.youtube.com/results?search_query=Class+12+Physics+Semiconductor+Electronics+One+Shot+English" }
    ]
  }
];
