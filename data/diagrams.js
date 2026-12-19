/* Clean notebook-style inline SVG diagrams for Physics, Chemistry & Biology */
window.DIAGRAMS = {
  gauss_sphere: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gauss Law spherical Gaussian surface">
        <defs><marker id="arrB" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1d4ed8"/></marker></defs>
        <circle cx="210" cy="105" r="78" fill="#dbeafe" fill-opacity="0.35" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="210" cy="105" r="10" fill="#e11d48"/>
        <text x="202" y="109" fill="#fff" font-size="12" font-weight="700">+q</text>
        <line x1="210" y1="105" x2="288" y2="105" stroke="#0f172a" stroke-width="1.8"/>
        <text x="242" y="98" fill="#0f172a" font-size="13" font-family="Noto Sans, Inter, sans-serif">r</text>
        <line x1="288" y1="105" x2="345" y2="105" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arrB)"/>
        <text x="348" y="109" fill="#1d4ed8" font-size="13" font-weight="700">E, dS</text>
        <ellipse cx="288" cy="105" rx="5" ry="13" fill="#1d4ed8" fill-opacity="0.25" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="210" y1="27" x2="210" y2="4" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrB)"/>
        <line x1="132" y1="105" x2="82" y2="105" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrB)"/>
        <line x1="210" y1="183" x2="210" y2="205" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrB)"/>
        <text x="22" y="34" fill="#1e293b" font-size="13" font-family="Noto Sans, Inter, sans-serif">Gaussian Surface (S)</text>
        <text x="22" y="54" fill="#1d4ed8" font-size="12" font-family="Noto Sans, Inter, sans-serif">θ = 0° between E &amp; dS</text>
      </svg>
      <div class="diagram-caption">Fig: Spherical Gaussian surface enclosing point charge +q (Φ = ∮E·dS = q/ε₀)</div>
    </div>`,

  wheatstone: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wheatstone bridge circuit">
        <polygon points="100,110 210,32 320,110 210,188" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="210" y1="32" x2="210" y2="188" stroke="#1d4ed8" stroke-width="2"/>
        <circle cx="210" cy="110" r="18" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="203" y="116" fill="#1d4ed8" font-size="16" font-weight="800">G</text>
        <text x="82" y="114" fill="#0f172a" font-size="13" font-weight="700">A</text>
        <text x="205" y="20" fill="#0f172a" font-size="13" font-weight="700">B</text>
        <text x="328" y="114" fill="#0f172a" font-size="13" font-weight="700">C</text>
        <text x="205" y="208" fill="#0f172a" font-size="13" font-weight="700">D</text>
        <rect x="135" y="55" width="34" height="16" rx="4" transform="rotate(-35 152 63)" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="128" y="55" fill="#b45309" font-size="13" font-weight="700">P</text>
        <rect x="250" y="55" width="34" height="16" rx="4" transform="rotate(35 267 63)" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="275" y="55" fill="#b45309" font-size="13" font-weight="700">Q</text>
        <rect x="135" y="148" width="34" height="16" rx="4" transform="rotate(35 152 156)" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
        <text x="128" y="172" fill="#15803d" font-size="13" font-weight="700">R</text>
        <rect x="250" y="148" width="34" height="16" rx="4" transform="rotate(-35 267 156)" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
        <text x="275" y="172" fill="#15803d" font-size="13" font-weight="700">S</text>
        <text x="148" y="106" fill="#1d4ed8" font-size="11" font-family="Noto Sans, Inter, sans-serif">Ig = 0 (Balanced)</text>
      </svg>
      <div class="diagram-caption">Fig: Balanced Wheatstone Bridge — P / Q = R / S when I_g = 0</div>
    </div>`,

  prism: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Refraction through glass prism">
        <polygon points="210,25 125,175 295,175" fill="#e0f2fe" fill-opacity="0.5" stroke="#0369a1" stroke-width="2.2"/>
        <text x="204" y="48" fill="#0369a1" font-size="14" font-weight="700">A</text>
        <polyline points="40,145 158,116 262,116 378,150" fill="none" stroke="#e11d48" stroke-width="2.5"/>
        <line x1="158" y1="116" x2="295" y2="82" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/>
        <text x="72" y="128" fill="#e11d48" font-size="12" font-family="Noto Sans, Inter, sans-serif">Incident (i)</text>
        <text x="195" y="110" fill="#1e293b" font-size="11" font-family="Noto Sans, Inter, sans-serif">r₁     r₂</text>
        <text x="302" y="124" fill="#e11d48" font-size="12" font-family="Noto Sans, Inter, sans-serif">Emergent (e)</text>
        <text x="260" y="96" fill="#0f172a" font-size="12" font-weight="700">δ = i + e − A</text>
      </svg>
      <div class="diagram-caption">Fig: Prism Refraction — Minimum deviation gives μ = sin((A + δ_m)/2) / sin(A/2)</div>
    </div>`,

  pn_junction: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="p-n junction diode depletion layer">
        <rect x="65" y="38" width="120" height="72" rx="6" fill="#fee2e2" stroke="#be123c" stroke-width="2"/>
        <rect x="185" y="38" width="50" height="72" fill="#f1f5f9" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>
        <rect x="235" y="38" width="120" height="72" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="25" y1="74" x2="65" y2="74" stroke="#0f172a" stroke-width="2.5"/>
        <line x1="355" y1="74" x2="395" y2="74" stroke="#0f172a" stroke-width="2.5"/>
        <text x="108" y="64" fill="#be123c" font-size="14" font-weight="800">p-type</text>
        <text x="90" y="88" fill="#be123c" font-size="12" font-family="Noto Sans, Inter, sans-serif">+ + + (holes)</text>
        <text x="275" y="64" fill="#1d4ed8" font-size="14" font-weight="800">n-type</text>
        <text x="255" y="88" fill="#1d4ed8" font-size="12" font-family="Noto Sans, Inter, sans-serif">− − − (e⁻)</text>
        <text x="165" y="132" fill="#334155" font-size="12" font-weight="700">Depletion Region (Barrier V_B)</text>
        <text x="190" y="66" fill="#be123c" font-size="11">⊖</text>
        <text x="218" y="66" fill="#1d4ed8" font-size="11">⊕</text>
        <text x="190" y="92" fill="#be123c" font-size="11">⊖</text>
        <text x="218" y="92" fill="#1d4ed8" font-size="11">⊕</text>
      </svg>
      <div class="diagram-caption">Fig: p–n Junction Diode showing depletion layer &amp; barrier potential (Si ≈ 0.7V, Ge ≈ 0.3V)</div>
    </div>`,

  daniell_cell: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Daniell electrochemical cell">
        <rect x="48" y="68" width="110" height="96" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
        <rect x="262" y="68" width="110" height="96" rx="8" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>
        <rect x="75" y="42" width="18" height="95" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
        <rect x="327" y="42" width="18" height="95" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
        <path d="M122,92 L122,52 L298,52 L298,92" fill="none" stroke="#fef08a" stroke-width="12" stroke-linecap="round"/>
        <path d="M122,92 L122,52 L298,52 L298,92" fill="none" stroke="#a16207" stroke-width="1.5"/>
        <polyline points="84,42 84,18 336,18 336,42" fill="none" stroke="#1e293b" stroke-width="2"/>
        <circle cx="210" cy="18" r="13" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
        <text x="205" y="23" fill="#1e293b" font-size="13" font-weight="800">V</text>
        <text x="150" y="14" fill="#e11d48" font-size="11" font-weight="700">e⁻ →</text>
        <text x="64" y="182" fill="#0f172a" font-size="11" font-weight="700">Zn Anode (−)</text>
        <text x="275" y="182" fill="#78350f" font-size="11" font-weight="700">Cu Cathode (+)</text>
        <text x="174" y="48" fill="#713f12" font-size="11" font-weight="700">Salt Bridge (KCl)</text>
        <text x="72" y="154" fill="#0369a1" font-size="11">ZnSO₄ (aq)</text>
        <text x="285" y="154" fill="#0369a1" font-size="11">CuSO₄ (aq)</text>
      </svg>
      <div class="diagram-caption">Fig: Daniell Cell — E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V</div>
    </div>`,

  dna_helix: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA double helix base pairing">
        <path d="M40,45 Q110,125 180,45 T320,45 T390,95" fill="none" stroke="#15803d" stroke-width="4"/>
        <path d="M40,105 Q110,25 180,105 T320,105 T390,55" fill="none" stroke="#1d4ed8" stroke-width="4"/>
        <line x1="75" y1="75" x2="75" y2="75" stroke="#b45309" stroke-width="3"/>
        <line x1="110" y1="54" x2="110" y2="96" stroke="#e11d48" stroke-width="2.5"/>
        <line x1="145" y1="62" x2="145" y2="88" stroke="#b45309" stroke-width="2.5"/>
        <line x1="215" y1="62" x2="215" y2="88" stroke="#e11d48" stroke-width="2.5"/>
        <line x1="250" y1="54" x2="250" y2="96" stroke="#b45309" stroke-width="2.5"/>
        <line x1="285" y1="64" x2="285" y2="86" stroke="#e11d48" stroke-width="2.5"/>
        <text x="16" y="42" fill="#15803d" font-size="12" font-weight="800">5′</text>
        <text x="16" y="116" fill="#1d4ed8" font-size="12" font-weight="800">3′</text>
        <text x="102" y="138" fill="#1e293b" font-size="12" font-family="Noto Sans, Inter, sans-serif">A = T (2 H-bonds)   |   G ≡ C (3 H-bonds)</text>
        <text x="195" y="25" fill="#15803d" font-size="12" font-weight="700">Pitch = 3.4 nm (10 bp/turn)</text>
      </svg>
      <div class="diagram-caption">Fig: Watson &amp; Crick B-DNA Double Helix (Antiparallel 5′→3′ and 3′→5′ strands)</div>
    </div>`,

  embryo_sac: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="7-celled 8-nucleate embryo sac">
        <ellipse cx="210" cy="102" rx="72" ry="86" fill="#dcfce7" fill-opacity="0.55" stroke="#15803d" stroke-width="2.4"/>
        <!-- Antipodals -->
        <circle cx="182" cy="40" r="10" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>
        <circle cx="210" cy="36" r="10" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>
        <circle cx="238" cy="40" r="10" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>
        <text x="292" y="42" fill="#15803d" font-size="12" font-weight="700">3 Antipodals (Chalazal end)</text>
        <!-- Polar nuclei -->
        <circle cx="198" cy="102" r="9" fill="#fef08a" stroke="#b45309" stroke-width="1.6"/>
        <circle cx="222" cy="102" r="9" fill="#fef08a" stroke="#b45309" stroke-width="1.6"/>
        <text x="292" y="106" fill="#b45309" font-size="12" font-weight="700">2 Polar Nuclei (Central Cell)</text>
        <!-- Egg apparatus -->
        <circle cx="184" cy="164" r="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>
        <circle cx="236" cy="164" r="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>
        <circle cx="210" cy="152" r="12" fill="#fecaca" stroke="#be123c" stroke-width="1.8"/>
        <text x="292" y="156" fill="#be123c" font-size="12" font-weight="700">Egg Cell (n)</text>
        <text x="292" y="174" fill="#1d4ed8" font-size="12" font-weight="700">2 Synergids (Micropylar end)</text>
        <text x="18" y="106" fill="#1e293b" font-size="12" font-family="Noto Sans, Inter, sans-serif">7-celled, 8-nucleate</text>
      </svg>
      <div class="diagram-caption">Fig: Mature Angiosperm Embryo Sac (Polygonum type)</div>
    </div>`,

  antibody: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Y-shaped Antibody H2L2 structure">
        <!-- Heavy chains -->
        <path d="M185,172 L185,96 L132,42" fill="none" stroke="#1d4ed8" stroke-width="9" stroke-linecap="round"/>
        <path d="M235,172 L235,96 L288,42" fill="none" stroke="#1d4ed8" stroke-width="9" stroke-linecap="round"/>
        <!-- Light chains -->
        <line x1="158" y1="88" x2="112" y2="42" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
        <line x1="262" y1="88" x2="308" y2="42" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
        <!-- Disulfide bonds -->
        <line x1="189" y1="112" x2="231" y2="112" stroke="#e11d48" stroke-width="2.5"/>
        <line x1="189" y1="122" x2="231" y2="122" stroke="#e11d48" stroke-width="2.5"/>
        <text x="20" y="42" fill="#e11d48" font-size="12" font-weight="700">Antigen-binding site</text>
        <text x="315" y="42" fill="#15803d" font-size="12" font-weight="700">Light chain (L)</text>
        <text x="255" y="145" fill="#1d4ed8" font-size="12" font-weight="700">Heavy chain (H)</text>
        <text x="148" y="135" fill="#e11d48" font-size="11" font-weight="700">S-S</text>
      </svg>
      <div class="diagram-caption">Fig: Structure of an Antibody Molecule (H₂L₂) — Disulfide bonds link chains</div>
    </div>`,

  pcr: `
    <div class="diagram-card">
      <svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PCR 3 steps">
        <rect x="12" y="28" width="120" height="82" rx="12" fill="#fee2e2" stroke="#be123c" stroke-width="2"/>
        <text x="72" y="55" text-anchor="middle" fill="#be123c" font-size="13" font-weight="800">1. Denaturation</text>
        <text x="72" y="76" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">94°C – 96°C</text>
        <text x="72" y="96" text-anchor="middle" fill="#475569" font-size="11">DNA strands separate</text>
        <text x="142" y="74" fill="#1e293b" font-size="18" font-weight="800">→</text>
        <rect x="150" y="28" width="120" height="82" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        <text x="210" y="55" text-anchor="middle" fill="#b45309" font-size="13" font-weight="800">2. Annealing</text>
        <text x="210" y="76" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">50°C – 60°C</text>
        <text x="210" y="96" text-anchor="middle" fill="#475569" font-size="11">Primers bind to ends</text>
        <text x="280" y="74" fill="#1e293b" font-size="18" font-weight="800">→</text>
        <rect x="288" y="28" width="120" height="82" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
        <text x="348" y="55" text-anchor="middle" fill="#15803d" font-size="13" font-weight="800">3. Extension</text>
        <text x="348" y="76" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">72°C (Taq pol.)</text>
        <text x="348" y="96" text-anchor="middle" fill="#475569" font-size="11">~1 billion copies!</text>
      </svg>
      <div class="diagram-caption">Fig: Polymerase Chain Reaction (PCR) — 30 cycles amplify DNA ~10⁹ times</div>
    </div>`
};
