/* Complete Full-Syllabus Notes for Bihar Board (BSEB) Class 12 Physics — All 14 Chapters
 * Strictly separated English & Hindi covering every NCERT/BSEB topic thoroughly.
 */
(function () {
  "use strict";
  const FULL_PHY = {
    "phy-1": [
      {
        h: "1. Electric Charge & Coulomb's Law (वैद्युत आवेश व कूलॉम का नियम)",
        pointsEn: [
          "Properties of Charge: Additive, Conserved (total charge of isolated system stays constant), Quantized (q = ±ne, where e = 1.6 × 10⁻¹⁹ C), and Relativistically Invariant (does not change with speed).",
          "Charging Methods: Friction (rubbing glass with silk), Conduction (direct contact), and Induction (charging without physical contact).",
          "Coulomb's Law: F = (1 / 4πε₀) · (q₁q₂ / r²) along the line joining the charges. In a medium of dielectric constant K: F_m = F_vacuum / K."
        ],
        pointsHi: [
          "आवेश के गुण: योज्यता, संरक्षण (विलगित निकाय में कुल आवेश नियत), क्वांटमीकरण (q = ±ne, e = 1.6 × 10⁻¹⁹ C) व निश्चरता।",
          "आवेशन की विधियां: घर्षण द्वारा, चालन (संपर्क) द्वारा, और प्रेरण (बिना संपर्क) द्वारा।",
          "कूलॉम का नियम: F = (1/4πε₀)(q₁q₂/r²)। K परावैद्युतांक माध्यम में बल F_m = F₀ / K हो जाता है।"
        ]
      },
      {
        h: "2. Electric Field, Dipole & Gauss's Law (वैद्युत क्षेत्र, द्विध्रुव व गॉस का नियम)",
        pointsEn: [
          "Electric Field Intensity: E = F / q₀ (vector, SI unit: N/C or V/m). Field lines start at +, end at −, never form closed loops, and NEVER intersect.",
          "Electric Dipole: Two equal & opposite charges separated by 2a. Dipole moment p = q × 2a (directed −q → +q). Torque τ = pE sin θ. Axial E = 2kp/r³, Equatorial E = kp/r³ (Axial = 2 × Equatorial).",
          "Electric Flux & Gauss's Law: Φ = ∮ E⃗·dS⃗ = q_enclosed / ε₀. Applications: (a) Infinite wire: E = λ / (2πε₀r). (b) Infinite plane sheet: E = σ / (2ε₀). (c) Charged spherical shell: Inside E = 0, Outside E = kQ/r²."
        ],
        pointsHi: [
          "वैद्युत क्षेत्र की तीव्रता: E = F/q₀ (मात्रक N/C या V/m)। क्षेत्र रेखाएं कभी एक-दूसरे को नहीं काटतीं।",
          "वैद्युत द्विध्रुव: p = q × 2a (−q से +q)। बल आघूर्ण τ = pE sin θ। अक्षीय E = 2 × निरक्षीय E।",
          "गॉस का प्रमेय: Φ = q_enclosed / ε₀। अनुप्रयोग: अनंत तार (λ/2πε₀r), अनंत चादर (σ/2ε₀), खोखला गोला (अंदर E = 0, बाहर kQ/r²)।"
        ]
      }
    ],
    "phy-2": [
      {
        h: "1. Electrostatic Potential & Equipotential Surfaces (विभव व समविभव पृष्ठ)",
        pointsEn: [
          "Electric Potential: Work done per unit positive test charge bringing it from infinity to a point: V = W/q₀ = kq/r (scalar, unit: Volt = J/C). Relation: E = −dV/dr.",
          "Potential due to Dipole: V = kp cos θ / r². On equatorial line (θ = 90°), V = 0 even though E ≠ 0!",
          "Equipotential Surface: Same potential everywhere; work done moving charge along it is ZERO; electric field lines are always perpendicular to it; two equipotential surfaces never intersect."
        ],
        pointsHi: [
          "वैद्युत विभव: एकांक धन आवेश को अनंत से लाने में किया गया कार्य V = W/q₀ = kq/r (अदिश, मात्रक वोल्ट)। संबंध E = −dV/dr।",
          "द्विध्रुव विभव: निरक्षीय रेखा पर V = 0 होता है जबकि E ≠ 0।",
          "समविभव पृष्ठ पर किया गया कार्य शून्य होता है और वैद्युत क्षेत्र रेखाएं सदैव लंबवत होती हैं।"
        ]
      },
      {
        h: "2. Capacitance, Dielectrics & Energy Stored (धारिता व संधारित्र)",
        pointsEn: [
          "Capacitance: C = Q / V (unit: Farad). Isolated sphere: C = 4πε₀R. Parallel plate capacitor: C = ε₀A / d (with dielectric K: C = Kε₀A / d; with slab thickness t: C = ε₀A / [d − t(1 − 1/K)]).",
          "Combinations: Series (1/C_s = 1/C₁ + 1/C₂ — same charge Q). Parallel (C_p = C₁ + C₂ — same voltage V).",
          "Energy Stored: U = ½CV² = Q²/(2C) = ½QV. Energy density u = ½ε₀E²."
        ],
        pointsHi: [
          "धारिता C = Q/V (मात्रक फैरड)। समानांतर प्लेट संधारित्र: C = ε₀A/d। परावैद्युत पट्टी (t) रखने पर C = ε₀A/[d − t(1 − 1/K)]।",
          "श्रेणीक्रम: 1/C_s = 1/C₁ + 1/C₂। समानांतर क्रम: C_p = C₁ + C₂।",
          "संचित ऊर्जा: U = ½CV² = Q²/(2C)। ऊर्जा घनत्व u = ½ε₀E²।"
        ]
      }
    ],
    "phy-3": [
      {
        h: "1. Drift Velocity, Ohm's Law & Temperature Dependence",
        pointsEn: [
          "Electric Current: I = Q/t = n e A v_d, where drift velocity v_d = (eE/m)τ (τ = relaxation time).",
          "Ohm's Law: V = IR (vector form: J⃗ = σE⃗). Resistance R = ρL/A, resistivity ρ = m/(ne²τ). Stretching a wire n times makes its resistance n² times!",
          "Temperature Effect: Metals have positive α (R increases with T). Semiconductors (Si, Ge) have negative α (R decreases with T). Alloys like Manganin/Constantan have very small α."
        ],
        pointsHi: [
          "अपवाह वेग v_d = (eE/m)τ और धारा I = neAv_d।",
          "ओम का नियम: V = IR। प्रतिरोध R = ρL/A। तार को n गुना खींचने पर प्रतिरोध n² गुना हो जाता है।",
          "ताप बढ़ने पर धातुओं का प्रतिरोध बढ़ता है, जबकि अर्द्धचालकों (Si, Ge) का घटता है।"
        ]
      },
      {
        h: "2. Kirchhoff's Laws, Wheatstone Bridge & Potentiometer",
        pointsEn: [
          "Kirchhoff's Laws: First Law (KCL/Junction): ΣI = 0 (charge conservation). Second Law (KVL/Loop): ΣΔV = 0 (energy conservation).",
          "Wheatstone Bridge: Balanced when I_g = 0 ⇒ P/Q = R/S. Meter Bridge works on the same Wheatstone bridge principle.",
          "Potentiometer: Works on V ∝ l (for uniform wire carrying constant current). Preferred over voltmeter because at null point it draws zero current from the cell."
        ],
        pointsHi: [
          "किरचॉफ नियम: KCL (ΣI = 0, आवेश संरक्षण), KVL (ΣΔV = 0, ऊर्जा संरक्षण)।",
          "व्हीटस्टोन सेतु संतुलन: P/Q = R/S (I_g = 0)। मीटर सेतु इसी सिद्धांत पर कार्य करता है।",
          "विभवमापी (V ∝ l) वोल्टमीटर से श्रेष्ठ है क्योंकि संतुलन पर यह कोई धारा नहीं लेता।"
        ]
      }
    ],
    "phy-4": [
      {
        h: "1. Biot-Savart Law & Ampere's Circuital Law",
        pointsEn: [
          "Biot-Savart Law: dB = (μ₀/4π)(I dl sin θ / r²). Circular coil center: B = μ₀NI/(2R). Infinite straight wire: B = μ₀I/(2πr).",
          "Ampere's Circuital Law: ∮ B⃗·dl⃗ = μ₀ I_enclosed. Inside long solenoid: B = μ₀nI (uniform). Inside toroid: B = μ₀NI/(2πr)."
        ],
        pointsHi: [
          "बायो-सावर्ट नियम: dB = (μ₀/4π)(I dl sin θ / r²)। वृत्ताकार कुंडली के केंद्र पर B = μ₀NI/(2R)।",
          "एम्पियर नियम: ∮ B·dl = μ₀I। परिनालिका के अंदर B = μ₀nI (एकसमान)।"
        ]
      },
      {
        h: "2. Lorentz Force & Moving Coil Galvanometer",
        pointsEn: [
          "Lorentz Force: F⃗ = q(E⃗ + v⃗ × B⃗). Magnetic force F = qvB sin θ does ZERO work (perpendicular to v⃗). Circular path radius r = mv/(qB), period T = 2πm/(qB) (independent of velocity!).",
          "Force between two parallel current wires: F/L = (μ₀I₁I₂)/(2πd) (Attractive for same direction, Repulsive for opposite).",
          "Galvanometer Conversion: To Ammeter → connect small Shunt S = (I_g G)/(I − I_g) in PARALLEL. To Voltmeter → connect high resistance R = (V/I_g) − G in SERIES."
        ],
        pointsHi: [
          "लॉरेंज बल: F = q(E + v × B)। चुंबकीय बल कोई कार्य नहीं करता। वृत्ताकार पथ की त्रिज्या r = mv/(qB)।",
          "समान दिशा की धारा वाले दो समानांतर तार आकर्षित होते हैं, विपरीत दिशा वाले प्रतिकर्षित।",
          "गैल्वेनोमीटर → एमीटर: समानांतर में छोटा शंट S। वोल्टमीटर: श्रेणी में उच्च प्रतिरोध R।"
        ]
      }
    ],
    "phy-5": [
      {
        h: "1. Bar Magnet & Earth's Magnetism",
        pointsEn: [
          "Magnetic Dipole Moment: M = m × 2l (SI unit: A·m² or J/T). Magnetic field lines form CLOSED continuous loops (N→S outside, S→N inside). Magnetic monopoles do NOT exist.",
          "Earth's 3 Magnetic Elements: Declination (θ), Dip/Inclination (δ — 0° at equator, 90° at poles), Horizontal component (B_H = B cos δ, B_V = B sin δ, tan δ = B_V/B_H)."
        ],
        pointsHi: [
          "चुंबकीय द्विध्रुव आघूर्ण M = m × 2l। चुंबकीय रेखाएं बंद वक्र बनाती हैं। एकल ध्रुव संभव नहीं।",
          "पृथ्वी के 3 चुंबकीय अवयव: दिक्पात कोण, नमन कोण (भूमध्य पर 0°, ध्रुव पर 90°), क्षैतिज घटक B_H।"
        ]
      },
      {
        h: "2. Magnetic Materials Classification",
        pointsEn: [
          "Diamagnetic (Bi, Cu, Au, H₂O): weakly repelled, χ small negative, μ_r < 1, independent of temperature.",
          "Paramagnetic (Al, Na, O₂, Pt): weakly attracted, χ small positive, obeys Curie's Law (χ ∝ 1/T).",
          "Ferromagnetic (Fe, Co, Ni): strongly attracted, χ very large positive, forms domains; becomes paramagnetic above Curie temperature."
        ],
        pointsHi: [
          "प्रतिचुंबकीय (Bi, Cu, जल): कमजोर प्रतिकर्षण, χ ऋणात्मक।",
          "अनुचुंबकीय (Al, Na, O₂): कमजोर आकर्षण, χ धनात्मक (क्यूरी नियम χ ∝ 1/T)।",
          "लौहचुंबकीय (Fe, Co, Ni): प्रबल आकर्षण, क्यूरी ताप से ऊपर अनुचुंबकीय बन जाता है।"
        ]
      }
    ],
    "phy-6": [
      {
        h: "1. Faraday's Laws, Lenz's Law & Motional EMF",
        pointsEn: [
          "Magnetic Flux: Φ = B·A cos θ (SI unit: Weber = T·m²).",
          "Faraday's Laws: Changing flux induces EMF proportional to rate of change: e = −N(dΦ/dt). Negative sign represents Lenz's Law (energy conservation).",
          "Motional EMF: Conductor of length l moving perpendicular to B with speed v develops e = Blv."
        ],
        pointsHi: [
          "चुंबकीय फ्लक्स Φ = BA cos θ (मात्रक वेबर)।",
          "फैराडे-लेंज नियम: e = −N(dΦ/dt)। ऋण चिह्न लेंज के नियम (ऊर्जा संरक्षण) को दर्शाता है।",
          "गतिक विद्युत वाहक बल: e = Blv।"
        ]
      },
      {
        h: "2. Self & Mutual Induction",
        pointsEn: [
          "Self Induction: e = −L(dI/dt). Solenoid inductance: L = μ₀n²Al. Energy stored in inductor: U = ½LI². Unit: Henry (H).",
          "Mutual Induction: e₂ = −M(dI₁/dt). Basis of Transformers. Eddy currents heat up bulk metal cores — reduced by lamination."
        ],
        pointsHi: [
          "स्वप्रेरण: e = −L(dI/dt), ऊर्जा U = ½LI², मात्रक हेनरी।",
          "अन्योन्य प्रेरण: ट्रांसफॉर्मर का सिद्धांत। पटलित क्रोड द्वारा भंवर धाराएं घटाई जाती हैं।"
        ]
      }
    ],
    "phy-7": [
      {
        h: "1. AC Parameters & LCR Series Circuit",
        pointsEn: [
          "Peak vs RMS: I_rms = I₀/√2 ≈ 0.707 I₀, V_rms = V₀/√2. Average AC over a full cycle is ZERO.",
          "Pure R: V & I in phase. Pure L (X_L = ωL): V leads I by 90°. Pure C (X_C = 1/ωC): V lags I by 90°.",
          "Series LCR: Z = √[R² + (X_L − X_C)²]. Resonance when X_L = X_C ⇒ f₀ = 1/[2π√(LC)], Z = R (min), I = max, cos φ = 1."
        ],
        pointsHi: [
          "I_rms = I₀/√2 ≈ 0.707 I₀। पूर्ण चक्र में औसत AC मान शून्य होता है।",
          "शुद्ध प्रेरक में V आगे (90°), संधारित्र में V पीछे (90°)।",
          "अनुनाद पर X_L = X_C, Z न्यूनतम (= R), धारा अधिकतम, शक्ति गुणांक cos φ = 1।"
        ]
      },
      {
        h: "2. Power in AC & Transformer",
        pointsEn: [
          "Average Power: P = V_rms I_rms cos φ. Power factor cos φ = R/Z. Pure L or C draws Wattless Current (cos 90° = 0 ⇒ P = 0).",
          "Transformer: Mutual induction device (AC only!). V_s/V_p = N_s/N_p = I_p/I_s. Losses: Copper, Eddy current, Hysteresis, Flux leakage."
        ],
        pointsHi: [
          "औसत शक्ति P = V_rms I_rms cos φ। शुद्ध L या C में वाटहीन धारा (P = 0)।",
          "ट्रांसफॉर्मर केवल AC पर कार्य करता है: V_s/V_p = N_s/N_p = I_p/I_s।"
        ]
      }
    ],
    "phy-8": [
      {
        h: "1. Displacement Current & EM Wave Properties",
        pointsEn: [
          "Maxwell's Displacement Current: I_d = ε₀ (dΦ_E/dt) — bridges the gap inside a charging capacitor.",
          "EM Waves: Transverse waves with mutually perpendicular E⃗, B⃗ & direction of propagation. Speed in vacuum c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s, E₀/B₀ = c."
        ],
        pointsHi: [
          "विस्थापन धारा I_d = ε₀(dΦ_E/dt)।",
          "EM तरंगें अनुप्रस्थ होती हैं; E, B व संचरण दिशा परस्पर लंबवत। चाल c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s।"
        ]
      },
      {
        h: "2. Electromagnetic Spectrum & Uses",
        pointsEn: [
          "Order of increasing frequency (decreasing λ): Radio → Microwave → Infrared → Visible → UV → X-ray → Gamma ray.",
          "Uses: Radio (communication), Micro (radar/ovens), IR (night vision/remote), UV (sterilization), X-ray (bone imaging), Gamma (cancer radiotherapy)."
        ],
        pointsHi: [
          "आवृत्ति का बढ़ता क्रम: रेडियो → माइक्रोवेव → अवरक्त → दृश्य → पराबैंगनी → X-किरण → गामा किरण।",
          "उपयोग: माइक्रोवेव (रडार), अवरक्त (रिमोट), X-किरण (हड्डी जांच), गामा (कैंसर उपचार)।"
        ]
      }
    ],
    "phy-9": [
      {
        h: "1. Reflection, Refraction & TIR",
        pointsEn: [
          "Mirror Formula: 1/f = 1/v + 1/u, m = −v/u. Snell's Law: μ = sin i / sin r = c / v.",
          "Total Internal Reflection (TIR): Occurs when light goes Denser → Rarer with i > i_c (sin i_c = 1/μ). Applications: Mirage, Sparkling of diamond, Optical fibres."
        ],
        pointsHi: [
          "दर्पण सूत्र: 1/f = 1/v + 1/u। स्नेल नियम: μ = sin i / sin r।",
          "पूर्ण आंतरिक परावर्तन (TIR): सघन से विरल, i > i_c। उपयोग: मरीचिका, हीरे की चमक, ऑप्टिकल फाइबर।"
        ]
      },
      {
        h: "2. Lenses, Prism & Optical Instruments",
        pointsEn: [
          "Lens Maker's Formula: 1/f = (μ − 1)(1/R₁ − 1/R₂). Power P = 1/f (Dioptre). Combination in contact: P = P₁ + P₂.",
          "Prism Formula: μ = sin[(A + δ_m)/2] / sin(A/2). Dispersion splits white light (violet bends most, red least).",
          "Compound Microscope: M = −(L/f_o)(1 + D/f_e). Astronomical Telescope: M = f_o / f_e, length L = f_o + f_e."
        ],
        pointsHi: [
          "लेंस मेकर सूत्र: 1/f = (μ − 1)(1/R₁ − 1/R₂)। क्षमता P = 1/f (डायोप्टर)।",
          "प्रिज्म सूत्र: μ = sin[(A + δ_m)/2] / sin(A/2)। बैंगनी का विचलन सर्वाधिक, लाल का न्यूनतम।",
          "संयुक्त सूक्ष्मदर्शी व खगोलीय दूरदर्शी (M = f_o/f_e)।"
        ]
      }
    ],
    "phy-10": [
      {
        h: "1. Huygens' Principle & Interference (YDSE)",
        pointsEn: [
          "Every point on a wavefront acts as a source of secondary wavelets spreading out at speed of light.",
          "Young's Double Slit Experiment (YDSE): Fringe width β = λD/d (same for bright & dark fringes). Coherent sources are essential for sustained interference."
        ],
        pointsHi: [
          "हाइगेन्स सिद्धांत: तरंगाग्र का प्रत्येक बिंदु द्वितीयक तरंगिका का स्रोत होता है।",
          "यंग द्वि-स्लिट प्रयोग: फ्रिंज चौड़ाई β = λD/d। कला-संबद्ध स्रोत आवश्यक।"
        ]
      },
      {
        h: "2. Diffraction & Polarization",
        pointsEn: [
          "Diffraction: Bending of light around sharp edges/slits; central maximum width = 2λD/a (brightest, other maxima fade quickly).",
          "Polarization: Proves light is TRANSVERSE. Brewster's Law: μ = tan i_p. Malus's Law: I = I₀ cos² θ."
        ],
        pointsHi: [
          "विवर्तन: किनारों पर प्रकाश का मुड़ना; केंद्रीय उच्चिष्ठ चौड़ाई = 2λD/a।",
          "ध्रुवण प्रकाश की अनुप्रस्थ प्रकृति सिद्ध करता है। ब्रूस्टर नियम μ = tan i_p, मैलस नियम I = I₀ cos² θ।"
        ]
      }
    ],
    "phy-11": [
      {
        h: "1. Photoelectric Effect & Einstein's Equation",
        pointsEn: [
          "Einstein's Equation: hν = φ₀ + K_max = hν₀ + eV₀. Instantaneous process (no time lag).",
          "Intensity controls photoelectric CURRENT (number of electrons). Frequency controls kinetic energy & STOPPING POTENTIAL."
        ],
        pointsHi: [
          "आइंस्टीन समीकरण: hν = φ₀ + K_max = hν₀ + eV₀। यह तात्कालिक प्रक्रिया है।",
          "तीव्रता धारा को और आवृत्ति निरोधी विभव/गतिज ऊर्जा को नियंत्रित करती है।"
        ]
      },
      {
        h: "2. Matter Waves (de Broglie)",
        pointsEn: [
          "de Broglie wavelength: λ = h/p = h/(mv) = h/√(2mK). For accelerated electron: λ = 12.27 / √V Å."
        ],
        pointsHi: [
          "डी-ब्रोगली तरंगदैर्ध्य: λ = h/p = h/(mv)। त्वरित इलेक्ट्रॉन के लिए λ = 12.27 / √V Å।"
        ]
      }
    ],
    "phy-12": [
      {
        h: "1. Bohr's Model of Hydrogen Atom",
        pointsEn: [
          "Postulates: (1) Electrons revolve in stable non-radiating orbits. (2) Angular momentum quantized: L = mvr = nh/(2π). (3) Emission/absorption occurs as hν = E₂ − E₁.",
          "Orbit radius r_n = 0.529 n² Å. Orbit energy E_n = −13.6 / n² eV (Ground state n=1: −13.6 eV)."
        ],
        pointsHi: [
          "बोर मॉडल: L = mvr = nh/(2π)। कक्षा त्रिज्या r_n = 0.529 n² Å, ऊर्जा E_n = −13.6 / n² eV।"
        ]
      },
      {
        h: "2. Hydrogen Spectral Series",
        pointsEn: [
          "Rydberg Formula: 1/λ = R(1/n₁² − 1/n₂²). Lyman (n₁=1, UV), Balmer (n₁=2, Visible), Paschen (n₁=3, IR), Brackett (n₁=4, IR), Pfund (n₁=5, IR)."
        ],
        pointsHi: [
          "रिडबर्ग सूत्र: 1/λ = R(1/n₁² − 1/n₂²)। लाइमन (UV), बामर (दृश्य), पाश्चन/ब्रैकेट/फुंड (IR)।"
        ]
      }
    ],
    "phy-13": [
      {
        h: "1. Nuclear Size, Mass Defect & Binding Energy",
        pointsEn: [
          "Nuclear radius R = R₀A¹ᐟ³ (density is CONSTANT for all nuclei!). 1 amu = 931.5 MeV.",
          "Binding Energy BE = Δm·c². Highest BE/nucleon is for Iron-56 (⁵⁶Fe ≈ 8.8 MeV) — most stable nucleus."
        ],
        pointsHi: [
          "नाभिक त्रिज्या R = R₀A¹ᐟ³ (घनत्व सभी नाभिकों का समान)। 1 u = 931.5 MeV।",
          "⁵⁶Fe की प्रति न्यूक्लिऑन बंधन ऊर्जा सर्वाधिक (~8.8 MeV) होती है।"
        ]
      },
      {
        h: "2. Fission, Fusion & Radioactivity",
        pointsEn: [
          "Fission: Heavy nucleus splits (²³⁵U → nuclear reactors). Fusion: Light nuclei combine (H → He in Sun & stars).",
          "Decay Law: N = N₀e⁻ˡᵗ, Half-life T₁/₂ = 0.693/λ. Mean life τ = 1/λ."
        ],
        pointsHi: [
          "विखंडन (²³⁵U, परमाणु रिएक्टर) व संलयन (सूर्य व तारों की ऊर्जा)।",
          "अर्द्ध-आयु T₁/₂ = 0.693/λ।"
        ]
      }
    ],
    "phy-14": [
      {
        h: "1. Intrinsic, Extrinsic Semiconductors & Diodes",
        pointsEn: [
          "Intrinsic (pure Si, Ge): n_e = n_h. Extrinsic: n-type (pentavalent P, As, Sb — majority e⁻) and p-type (trivalent B, Al, In — majority holes).",
          "p-n Junction: Forms depletion region & barrier potential (Si ≈ 0.7 V, Ge ≈ 0.3 V). Forward bias conducts easily; Reverse bias blocks current → used as Rectifier (AC→DC)."
        ],
        pointsHi: [
          "नैज (शुद्ध Si, Ge) व बाह्य (n-प्रकार: पंचसंयोजक, p-प्रकार: त्रिसंयोजक)।",
          "p-n संधि: अवक्षय परत व विभव प्राचीर। अग्र अभिनति में चालन, पश्च अभिनति में अवरोध → दिष्टकारी (AC→DC)।"
        ]
      },
      {
        h: "2. Logic Gates (Boolean Algebra)",
        pointsEn: [
          "Basic Gates: OR (Y = A + B), AND (Y = A · B), NOT (Y = Ā).",
          "Universal Gates: NAND (NOT of AND) & NOR (NOT of OR) — ANY digital logic circuit can be built using only NAND or only NOR gates."
        ],
        pointsHi: [
          "मूल गेट: OR (A+B), AND (A·B), NOT (Ā)।",
          "सार्वत्रिक गेट: NAND और NOR — इनसे कोई भी अन्य लॉजिक गेट बनाया जा सकता है।"
        ]
      }
    ]
  };

  (window.PHYSICS_DATA || []).forEach(ch => {
    if (FULL_PHY[ch.id]) {
      ch.notes = FULL_PHY[ch.id];
    }
  });
})();
