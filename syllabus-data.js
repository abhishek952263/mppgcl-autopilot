window.MPPGCL_SUBJECTS = [
  {
    "id": "power_plant",
    "name": "Power Plant Engineering (पावर प्लांट इंजीनियरिंग)",
    "icon": "🏭",
    "category": "tech",
    "weight": "Very High (MPPGCL Core • 16–20 Marks)",
    "topics": [
      {
        "id": "pp_thermal",
        "title": "Thermal Power Plant & 4 Main Circuits (थर्मल पावर प्लांट के 4 परिपथ)",
        "subtitle": "Coal-Ash, Air-Flue Gas, Feed Water-Steam, ESP & Deaerator",
        "diagram": "thermal_plant",
        "darkMeme": "💀 Thermal Power Plant में 100% कोयला जलाकर सिर्फ़ 35% बिजली मिलती है और 50% Condenser में बर्बाद हो जाती है — बिल्कुल वैसे ही जैसे 4 साल की मेहनत और रातों की नींद बर्बाद करके आख़िर में रिश्तेदार पूछते हैं: 'बेटा, कोई सरकारी नौकरी लगी या अभी भी तैयारी चल रही है?'",
        "reelHook": "🔥 असली कड़वा सच: Coal Plant में जो धुआँ चिमनी से बाहर जाता है, उससे पहले ESP 99% Fly Ash पकड़ लेता है — काश ज़िंदगी में भी कोई ESP होता जो Toxic दोस्तों और Ex की यादों को फ़िल्टर कर देता!",
        "def": "<b>Thermal Power Plant (तापीय विद्युत संयंत्र)</b> वह संयंत्र है जहाँ कोयले (Coal) की रासायनिक ऊर्जा को जलाकर पहले उच्च दाब की भाप (Steam), फिर टरबाइन द्वारा यांत्रिक ऊर्जा और अंत में अल्टरनेटर द्वारा विद्युत ऊर्जा में बदला जाता है। यह <b>Rankine Cycle</b> पर कार्य करता है।",
        "points": [
          "<b>1. Coal & Ash Circuit:</b> Coal Storage → Coal Handling → <b>Pulverizer (Ball/Bowl Mill)</b> कोयले को 70% तक 200-mesh पाउडर बनाता है → Furnace → Bottom Ash & Fly Ash (ESP द्वारा संग्रहण)।",
          "<b>2. Air & Flue Gas Circuit:</b> Atmosphere → FD Fan → Air Preheater → Furnace → Superheater → Economizer → Air Preheater → <b>ESP (Electrostatic Precipitator)</b> → ID Fan → Chimney।",
          "<b>3. Feed Water & Steam Circuit:</b> Condenser → CEP (Condensate Extraction Pump) → LP Heaters → <b>Deaerator</b> → BFP (Boiler Feed Pump) → HP Heaters → Economizer → Boiler → Superheater → HP/IP/LP Turbine → Condenser।",
          "<b>4. Cooling Water Circuit:</b> Condenser का गरम पानी Cooling Tower में वाष्पीकरण द्वारा ठंडा होकर पुनः कंडेंसर में लौटता है (Make-up Water की ज़रूरत पड़ती है)।",
          "<b>Deaerator का कार्य:</b> Feed Water से घुली हुई <b>O₂ और CO₂ गैसें</b> निकालना ताकि बॉयलर ट्यूबों में जंग (Corrosion) व Pitting न हो।"
        ],
        "examples": [
          "MPPGCL के बड़े थर्मल प्लांट्स: <b>श्री सिंगाजी (खंडवा — 2520 MW)</b>, <b>सतपुड़ा (सारनी, बैतूल)</b>, <b>संजय गांधी (बिरसिंहपुर, उमरिया)</b> और <b>अमरकंटक (चचाई, अनूपपुर)</b>।",
          "<b>Pulverized Coal</b> तेज़ी से जलता है क्योंकि कोयले का Surface Area बहुत बढ़ जाता है और कम Excess Air लगती है।"
        ],
        "formulas": [
          "Overall Efficiency: η_overall = η_boiler × η_turbine × η_generator  (लगभग 32% – 38%)",
          "Thermal Efficiency: η_th = η_boiler × η_turbine",
          "Heat Rate = 3600 / η_overall  (kJ/kWh)  [कम Heat Rate = बेहतर प्लांट!]"
        ],
        "trick": "<b>Flue Gas के रास्ते का अचूक कोड — 'B-S-E-A-E-C':</b> <b>B</b>oiler → <b>S</b>uperheater → <b>E</b>conomizer → <b>A</b>ir Preheater → <b>E</b>SP → <b>C</b>himney! (इस क्रम से MPPGCL में सीधे 2 नंबर पक्के हैं!)",
        "examFacts": [
          "थर्मल पावर प्लांट में <b>अधिकतम ऊष्मा हानि (Maximum Heat Loss ~50–55%)</b> हमेशा <b>Condenser</b> में होती है (Chimney में नहीं!)।",
          "<b>ESP (Electrostatic Precipitator)</b> उच्च DC वोल्टेज (30–60 kV) की मदद से Flue Gas से <b>99% Fly Ash</b> हटाता है।",
          "<b>Boiler Feed Pump (BFP)</b> पूरे प्लांट में सबसे अधिक दाब (150–250 bar) पर पानी को बॉयलर में भेजता है।",
          "<b>Coal की गुणवत्ता:</b> भारत के पावर प्लांट्स में मुख्यतः <b>Bituminous / Sub-bituminous Coal</b> (अधिक Ash 35–45%) उपयोग होता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'Maximum Heat Loss' में <b>Chimney</b> टिक कर देते हैं — ग़लत! असली उत्तर हमेशा <b>Condenser</b> है (~50% latent heat loss)।",
          "<b>Trap 2:</b> Flue Gas क्रम में छात्र Economizer को Superheater से पहले रख देते हैं — ग़लत! सबसे गरम गैस पहले <b>Superheater</b> में जाती है, फिर Economizer में।",
          "<b>Trap 3:</b> <b>Deaerator</b> पानी को साफ़ (filter) नहीं करता, बल्कि उसमें घुली <b>Dissolved O₂ & CO₂</b> निकालकर Corrosion रोकता है!"
        ],
        "table": {
          "headers": [
            "उपकरण (Equipment)",
            "स्थान (Location)",
            "मुख्य कार्य (Main Function)"
          ],
          "rows": [
            [
              "Superheater",
              "Furnace के ठीक बाद",
              "Saturated Steam को Superheated बनाना (T↑)"
            ],
            [
              "Economizer",
              "Superheater के बाद",
              "Flue Gas से Feed Water गरम करना (10–12% कोयला बचत)"
            ],
            [
              "Air Preheater",
              "Economizer के बाद",
              "Flue Gas से Combustion Air गरम करना"
            ],
            [
              "ESP",
              "Air Preheater व ID Fan के बीच",
              "Fly Ash को 99% तक रोकना"
            ],
            [
              "Deaerator",
              "LP व HP Heater के बीच",
              "Dissolved O₂ व CO₂ हटाकर Corrosion रोकना"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "Thermal Power Plant में Flue Gas के प्रवाह का सही क्रम क्या है?",
            "opts": [
              "Boiler → Economizer → Superheater → Air Preheater",
              "Boiler → Superheater → Economizer → Air Preheater",
              "Boiler → Air Preheater → Economizer → Superheater",
              "Boiler → ESP → Superheater → Economizer"
            ],
            "ans": 1,
            "exp": "B-S-E-A-E-C: Boiler → Superheater → Economizer → Air Preheater → ESP → Chimney।"
          },
          {
            "q": "तापीय विद्युत संयंत्र (Thermal Power Plant) में सर्वाधिक ऊष्मा की हानि कहाँ होती है?",
            "opts": [
              "Boiler Furnace में",
              "Chimney में",
              "Condenser में",
              "Steam Turbine में"
            ],
            "ans": 2,
            "exp": "Condenser में भाप की गुप्त ऊष्मा (Latent Heat) ठंडे पानी में चली जाती है, जिससे ~50% ऊर्जा नष्ट होती है।"
          },
          {
            "q": "Feed Water से घुली हुई ऑक्सीजन (Dissolved O₂) हटाने के लिए किसका उपयोग किया जाता है?",
            "opts": [
              "Economizer",
              "Deaerator",
              "Superheater",
              "ESP"
            ],
            "ans": 1,
            "exp": "Deaerator पानी को गरम कर घुली O₂ व CO₂ बाहर निकालता है ताकि बॉयलर में जंग (Corrosion) न लगे।"
          }
        ],
        "story": "सोचो घर में चूल्हे पर कोयला जलाकर प्रेशर कुकर में भाप बनानी है। थर्मल पावर प्लांट बस एक विशाल प्रेशर कुकर है! पहले कोयले को आटे जैसा बारीक पीसकर (Pulverizer) जलाते हैं ताकि तेज़ आग लगे। उस आग से Boiler में पानी भाप बनता है, Superheater भाप को एकदम सूखा और सुपर-गरम करता है, फिर भाप Turbine के पंखे को घुमाकर जनरेटर से बिजली बनाती है। काम खत्म होने पर Condenser उस भाप को ठंडा कर दोबारा पानी बना देता है और चिमनी से धुआँ निकलने से पहले ESP उसकी 99% राख पकड़ लेता है!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "pp_rankine",
        "title": "Rankine Cycle, Reheat & Regeneration (रैंकिन चक्र)",
        "subtitle": "Ideal Vapour Power Cycle • Efficiency • Work Ratio • Bleeding • SSC",
        "diagram": "rankine",
        "darkMeme": "💀 Rankine Cycle में Pump Work इतना छोटा (1%) होता है कि सब उसे नज़रअंदाज़ कर देते हैं — ठीक वैसे ही जैसे ग्रुप प्रोजेक्ट में उस बेचारे दोस्त को इग्नोर किया जाता है जिसने असली मेहनत की थी, और सारा क्रेडिट Turbine (Group Leader) ले जाता है!",
        "reelHook": "⚡ Reheating से टरबाइन की ज़िंदगी (Blade Life) बचती है क्योंकि नमी घटती है — लेकिन याद रखना, हर बार Reheat करने से Efficiency बढ़े यह ज़रूरी नहीं! यही पेपर का सबसे बड़ा Trap है।",
        "def": "<b>Rankine Cycle (रैंकिन चक्र)</b> सभी भाप विद्युत संयंत्रों (Steam Power Plants) का मानक आदर्श चक्र है। इसमें <b>2 Reversible Adiabatic (Isentropic)</b> और <b>2 Constant Pressure (Isobaric)</b> प्रक्रम होते हैं।",
        "points": [
          "<b>1–2 (Turbine):</b> Isentropic Expansion (s = C) → W_T = h₁ − h₂।",
          "<b>2–3 (Condenser):</b> Constant Pressure Heat Rejection → Q_out = h₂ − h₃।",
          "<b>3–4 (Feed Pump):</b> Isentropic Compression → W_P = h₄ − h₃ = v_f (P₁ − P₂)।",
          "<b>4–1 (Boiler):</b> Constant Pressure Heat Addition → Q_in = h₁ − h₄।",
          "<b>Reheating:</b> हाई प्रेशर टरबाइन से भाप निकालकर दोबारा गरम करना ⇒ <b>Dryness Fraction (x) बढ़ता है</b>, ब्लेड कटाव (Erosion) घटता है, और Work Output बढ़ता है।",
          "<b>Regeneration (Feed Water Heating / Bleeding):</b> टरबाइन से बीच में थोड़ी भाप निकालकर फीड वॉटर गरम करना ⇒ Mean Temp of Heat Addition बढ़ता है ⇒ <b>Thermal Efficiency बढ़ती है</b> (Carnot के करीब)।"
        ],
        "examples": [
          "MPPGCL के 500 MW / 660 MW यूनिट्स में <b>Reheat + 6 से 8 Regenerative Feed Heaters</b> एक साथ उपयोग होते हैं ताकि कोयले की खपत कम से कम रहे।"
        ],
        "formulas": [
          "W_net = W_T − W_P = (h₁ − h₂) − (h₄ − h₃)",
          "η_Rankine = W_net / Q_in = [(h₁ − h₂) − W_P] / (h₁ − h₄)",
          "Work Ratio (WR) = W_net / W_T  (Rankine में ~0.99, जबकि Gas Turbine में कम ~0.4)",
          "Specific Steam Consumption (SSC) = 3600 / W_net  (kg/kWh)",
          "Pump Work: W_P = v_f × (P_boiler − P_condenser)  [kJ/kg, जब P kPa में हो]"
        ],
        "trick": "<b>दक्षता (η) बढ़ाने का 3-अक्षर मंत्र — 'B↑ C↓ S↑':</b> <b>B</b>oiler Pressure बढ़ाओ, <b>C</b>ondenser Pressure घटाओ, <b>S</b>uperheat बढ़ाओ — तीनों से η बढ़ेगी! <br/>(सावधान: Boiler Pressure बढ़ाने से नमी बढ़ती है, इसलिए Reheat करना पड़ता है!)",
        "examFacts": [
          "Carnot Cycle को Steam Plant में इसलिए नहीं अपनाते क्योंकि गीली भाप को Compress करने में <b>Pump Work बहुत अधिक</b> लगता है और Compressor का आकार विशाल हो जाता है।",
          "<b>Regeneration</b> करने से <b>Efficiency हमेशा बढ़ती है</b>, लेकिन प्रति kg भाप <b>Net Work Output घटता है</b> (SSC बढ़ता है)।",
          "यदि अनंत (Infinite) Feed Water Heaters लगा दें, तो Regenerative Rankine की Efficiency <b>Carnot Cycle के बराबर</b> हो जाती है।"
        ],
        "numericals": [
          {
            "q": "एक Rankine Cycle में Turbine Work = 920 kJ/kg, Pump Work = 20 kJ/kg और Boiler Heat Input = 2700 kJ/kg है। Cycle Efficiency और SSC ज्ञात करें।",
            "given": "W_T = 920 kJ/kg, W_P = 20 kJ/kg, Q_in = 2700 kJ/kg",
            "formula": "W_net = W_T − W_P ;  η = (W_net / Q_in)×100 ;  SSC = 3600 / W_net",
            "sol": "W_net = 920 − 20 = 900 kJ/kg.  η = (900 / 2700)×100 = 33.33%.  SSC = 3600 / 900 = 4 kg/kWh",
            "ans": "η = 33.33% तथा SSC = 4 kg/kWh"
          },
          {
            "q": "Boiler Pressure 50 bar और Condenser Pressure 0.1 bar पर Feed Pump Work निकालें (v_f = 0.001 m³/kg)।",
            "given": "P₁ = 5000 kPa, P₂ = 10 kPa, v_f = 0.001 m³/kg",
            "formula": "W_P = v_f × (P₁ − P₂)",
            "sol": "W_P = 0.001 × (5000 − 10) = 4.99 kJ/kg ≈ 5 kJ/kg",
            "ans": "4.99 kJ/kg"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र समझते हैं कि <b>Regeneration</b> से Work Output बढ़ता है — ग़लत! Regeneration से <b>Efficiency बढ़ती है</b>, लेकिन <b>Work Output घटता है</b> (क्योंकि भाप पहले ही निकाल ली जाती है)।",
          "<b>Trap 2:</b> SSC निकालते समय <b>3600 / W_net</b> में W_net को <b>kJ/kg</b> में ही रखना है (J/kg में नहीं)!"
        ],
        "mcqs": [
          {
            "q": "Rankine Cycle में कौन-कौन से प्रक्रम (Processes) होते हैं?",
            "opts": [
              "2 Isothermal + 2 Isobaric",
              "2 Isentropic + 2 Isobaric",
              "2 Isentropic + 2 Isochoric",
              "2 Adiabatic + 2 Isothermal"
            ],
            "ans": 1,
            "exp": "Rankine Cycle में 2 Isentropic (Turbine & Pump) और 2 Constant Pressure (Boiler & Condenser) प्रक्रम होते हैं।"
          },
          {
            "q": "Steam Power Plant में Regeneration (Feed Water Heating) करने से क्या होता है?",
            "opts": [
              "Efficiency घटती है, Work बढ़ता है",
              "Efficiency बढ़ती है, लेकिन प्रति kg Work घटता है",
              "दोनों घटते हैं",
              "कोई बदलाव नहीं"
            ],
            "ans": 1,
            "exp": "Regeneration से Mean Temp of Heat Addition बढ़ता है जिससे η बढ़ती है, पर Bleeding के कारण प्रति kg Work घटता है।"
          },
          {
            "q": "यदि Rankine Cycle में W_net = 900 kJ/kg हो, तो Specific Steam Consumption (SSC) कितना होगा?",
            "opts": [
              "2 kg/kWh",
              "4 kg/kWh",
              "3.6 kg/kWh",
              "9 kg/kWh"
            ],
            "ans": 1,
            "exp": "SSC = 3600 / W_net = 3600 / 900 = 4 kg/kWh।"
          }
        ],
        "story": "रैंकिन चक्र (Rankine Cycle) बिजली घर की 4-कदम की कहानी है: 1) Pump पानी को धक्का देकर Boiler में भेजता है, 2) Boiler में पानी कोयला खाकर ताक़तवर भाप बनता है, 3) Turbine में भाप अपनी सारी ताक़त देकर बिजली बनाती है और थक जाती है, 4) Condenser उस थकी भाप को ठंडा पानी बनाकर फिर से Pump के हवाले कर देता है। बीच में भाप को फिर गरम करना (Reheat) ब्लेड को जंग/कटाव से बचाता है, और थोड़ी भाप चुराकर फीड वॉटर गरम करना (Regeneration) कोयला बचाता है!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "pp_boilers",
        "title": "Steam Boilers, High-Pressure Boilers, Mountings & Accessories",
        "subtitle": "Fire-Tube vs Water-Tube • Benson, La-Mont, Loeffler • IBR Rules",
        "diagram": "boiler",
        "darkMeme": "💀 Fire-Tube Boiler में आग अंदर और पानी बाहर होता है, Water-Tube में पानी अंदर और आग बाहर — और हम बेरोज़गार इंजीनियर्स में 'अंदर भी आग (टेंशन) है और बाहर से भी समाज की आग है', यानी हम Supercritical Benson Boiler बन चुके हैं, बस Drum (सब्र) गायब है!",
        "reelHook": "🚨 Exam Reality: Benson Boiler में Steam Drum नहीं होता क्योंकि 221.2 bar के ऊपर पानी बिना उबले सीधे भाप बन जाता है — जैसे ज़्यादा प्रेशर पड़ने पर इंसान बिना रोए सीधे 'ठीक है भाई' बोल देता है!",
        "def": "<b>Steam Boiler</b> एक बंद दाब पात्र है जो ईंधन जलाकर पानी को उच्च दाब की भाप में बदलता है। <b>IBR (Indian Boiler Regulation)</b> के अनुसार इसका आयतन <b>22.75 लीटर</b> से अधिक होता है।",
        "points": [
          "<b>Fire-Tube Boiler (Low Pressure < 25 bar):</b> धुआँ ट्यूब के अंदर, पानी बाहर — <b>Cochran</b> (Vertical), <b>Lancashire</b> (2 Fire Tubes), <b>Cornish</b> (1 Fire Tube), <b>Locomotive</b>, <b>Scotch Marine</b>।",
          "<b>Water-Tube Boiler (High Pressure > 80 bar):</b> पानी ट्यूब के अंदर, आग बाहर — <b>Babcock & Wilcox</b> (Natural Circulation, 15° Inclined Tubes), <b>Stirling</b>, <b>La-Mont</b>, <b>Benson</b>, <b>Loeffler</b>, <b>Velox</b>।",
          "<b>High Pressure Forced Circulation Boilers:</b><br/>• <b>Benson:</b> Supercritical (>221.2 bar), Once-Through, <b>कोई Steam Drum नहीं</b> (हल्का, तेज़ स्टार्ट)।<br/>• <b>La-Mont:</b> Centrifugal Pump द्वारा Forced Circulation (130 bar)।<br/>• <b>Loeffler:</b> पहले से सुपरहीटेड भाप द्वारा पानी वाष्पित करना (नमक/Scale रोकने हेतु)।<br/>• <b>Velox:</b> Gas Turbine द्वारा Pressurized Combustion (Supersonic गैस वेग!)।",
          "<b>Boiler Mountings (सुरक्षा हेतु अनिवार्य — 7 मुख्य):</b> Safety Valve, Water Level Indicator (2 नग), Pressure Gauge, Fusible Plug, Blow-off Cock, Feed Check Valve, Steam Stop Valve।",
          "<b>Boiler Accessories (दक्षता हेतु वैकल्पिक):</b> Economizer, Superheater, Air Preheater, Feed Pump, Steam Injector, Steam Separator।"
        ],
        "examples": [
          "<b>Fusible Plug</b> (Gunmetal बॉडी + Tin/Lead का कम गलनांक वाला प्लग) बॉयलर में पानी का स्तर गिरने पर खुद पिघलकर आग बुझा देता है और बॉयलर फटने से बचाता है।"
        ],
        "formulas": [
          "Equivalent Evaporation: m_e = m_a · (h − h_f1) / 2257  (2257 kJ/kg = 100°C पर पानी की गुप्त ऊष्मा)",
          "Factor of Evaporation: F_e = (h − h_f1) / 2257  (हमेशा > 1)",
          "Boiler Efficiency: η_b = [m_a · (h − h_f1)] / (m_f · CV)"
        ],
        "trick": "<b>Fire-Tube रटने की देसी ट्रिक — 'Simple C-C-L-L':</b> <b>S</b>cotch Marine, <b>C</b>ochran, <b>C</b>ornish, <b>L</b>ancashire, <b>L</b>ocomotive — बाक़ी दुनिया के सभी बॉयलर <b>Water-Tube</b> हैं! <br/><b>Mounting vs Accessory:</b> जान बचाए = <b>Mounting</b> | कोयला/पैसा बचाए = <b>Accessory</b>!",
        "examFacts": [
          "<b>Lancashire Boiler</b> में 2 अंदरूनी फायर ट्यूब और <b>Cornish Boiler</b> में केवल 1 फायर ट्यूब होती है।",
          "<b>Feed Check Valve</b> एक Non-Return Valve (NRV) है जो पानी को केवल बॉयलर के अंदर जाने देता है, वापस नहीं आने देता।",
          "<b>Blow-off Cock</b> बॉयलर के सबसे निचले बिंदु पर लगा होता है — कीचड़/तलछट (Mud/Sludge) बाहर निकालने हेतु।",
          "<b>Dead Weight Safety Valve</b> केवल Stationary बॉयलर में और <b>Spring Loaded Safety Valve</b> (Ramsbottom) Locomotive (चलते) बॉयलर में लगता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Steam Injector</b> या <b>Feed Pump</b> को Mounting समझ लेते हैं — ग़लत! ये दोनों <b>Accessories</b> हैं। (जबकि <b>Feed Check Valve</b> एक Mounting है!)",
          "<b>Trap 2:</b> <b>Babcock & Wilcox</b> एक Water-Tube बॉयलर है, लेकिन इसमें <b>Natural Circulation</b> होता है (Forced नहीं!)।",
          "<b>Trap 3:</b> <b>Cornish</b> में 1 और <b>Lancashire</b> में 2 Fire Tubes होती हैं — उल्टा मत करना!"
        ],
        "table": {
          "headers": [
            "High Pressure Boiler",
            "खास पहचान (Exam Keyword)",
            "Circulation"
          ],
          "rows": [
            [
              "Benson Boiler",
              "NO Steam Drum • Supercritical (>221.2 bar)",
              "Forced (Once-through)"
            ],
            [
              "La-Mont Boiler",
              "Centrifugal Pump • ~130 bar",
              "Forced Circulation"
            ],
            [
              "Loeffler Boiler",
              "Superheated steam से पानी उबालना (No Salt Scale)",
              "Forced Circulation"
            ],
            [
              "Velox Boiler",
              "Gas Turbine • Supersonic flue gas velocity",
              "Forced Circulation"
            ],
            [
              "Babcock & Wilcox",
              "15° झुकी हुई Water Tubes • Stationary",
              "Natural Circulation"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "निम्न में से किस बॉयलर में Steam Drum नहीं होता है?",
            "opts": [
              "La-Mont Boiler",
              "Benson Boiler",
              "Loeffler Boiler",
              "Stirling Boiler"
            ],
            "ans": 1,
            "exp": "Benson Boiler Supercritical (>221.2 bar) Once-Through बॉयलर है जिसमें Steam Drum नहीं होता।"
          },
          {
            "q": "निम्न में से कौन-सा Boiler Mounting का उदाहरण है?",
            "opts": [
              "Economizer",
              "Air Preheater",
              "Feed Check Valve",
              "Steam Injector"
            ],
            "ans": 2,
            "exp": "Feed Check Valve सुरक्षा के लिए अनिवार्य Mounting है, जबकि बाकी तीनों Accessories हैं।"
          },
          {
            "q": "Locomotive (रेल इंजन) बॉयलर में किस प्रकार का Safety Valve उपयोग होता है?",
            "opts": [
              "Dead Weight Safety Valve",
              "Lever Safety Valve",
              "Spring Loaded (Ramsbottom) Safety Valve",
              "High Steam Low Water Valve"
            ],
            "ans": 2,
            "exp": "चलते हुए बॉयलर (Locomotive/Marine) में झटकों के कारण Dead Weight काम नहीं करता, इसलिए Spring Loaded Safety Valve लगता है।"
          }
        ],
        "story": "बॉयलर बस दो तरह की केतली हैं: <b>Fire-Tube</b> में आग की नलियां पानी की टंकी के अंदर से गुजरती हैं (कम प्रेशर, जैसे Cochran, Lancashire)। <b>Water-Tube</b> में पानी पतली नलियों के अंदर बहता है और चारों तरफ़ आग होती है (बहुत हाई प्रेशर, जैसे Babcock & Benson)। और <b>Mountings</b> वो बॉडीगार्ड (Safety Valve, Fusible Plug) हैं जिनके बिना बॉयलर फट सकता है, जबकि <b>Accessories</b> (Economizer, Superheater) वो स्मार्ट दोस्त हैं जो कोयला बचाकर दक्षता बढ़ाते हैं!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "pp_steam_turbines",
        "title": "Steam Turbines — Impulse, Reaction, Compounding & Governing",
        "subtitle": "De-Laval, Parsons (R=0.5) • Curtis & Rateau • Nozzle vs Throttle Governing",
        "diagram": "turbine_impulse_reaction",
        "darkMeme": "💀 Impulse Turbine (De-Laval) 30,000 RPM पर पागलों की तरह घूमती है और Compounding से उसकी स्पीड कंट्रोल करनी पड़ती है — ठीक वैसे ही जैसे मोटिवेशन वीडियो देखकर हम पहले दिन 18 घंटे पढ़ने का टाइमटेबल बनाते हैं, और दूसरे दिन Compounding (नींद) सब शांत कर देती है!",
        "reelHook": "⚔️ Impulse = सारा Pressure Drop सिर्फ़ Nozzle में (Moving blade में P=Const) | Reaction (Parsons) = 50% Fixed + 50% Moving! यानी जो सारा काम खुद करे वो Impulse, जो 50-50 बाँटे वो Parsons!",
        "def": "<b>Steam Turbine</b> उच्च दाब की भाप की तापीय ऊर्जा को नोज़ल/ब्लेड्स के माध्यम से गतिज ऊर्जा और फिर रोटर पर यांत्रिक घूर्णी कार्य में परिवर्तित करती है।",
        "points": [
          "<b>Impulse Turbine (De-Laval):</b> पूरा Pressure Drop केवल <b>Nozzle</b> में होता है; Moving Blades में दाब नियत (P = C) रहता है। <b>Degree of Reaction (R) = 0</b>।",
          "<b>Reaction Turbine (Parsons):</b> दाब गिरावट Fixed (Guide) और Moving Blades <b>दोनों</b> में होती है। Parsons के लिए <b>R = 0.5 (50% Reaction)</b> तथा ब्लेड सममित (Symmetrical: α = β₂, θ = φ) होते हैं।",
          "<b>Compounding (रोटर RPM घटाने हेतु):</b><br/>• <b>Velocity Compounding (Curtis):</b> 1 सेट Nozzle + 2–3 सेट Moving Blades (सस्ता, कम दक्षता)।<br/>• <b>Pressure Compounding (Rateau / Zoelly):</b> कई Pressure Stages — प्रत्येक में 1 Nozzle + 1 Moving Blade (अधिक दक्षता)।<br/>• <b>Pressure-Velocity Compounding:</b> दोनों का मिश्रण।",
          "<b>Steam Turbine Governing (स्पीड कंट्रोल):</b> <b>Throttle Governing</b> (छोटी टरबाइन, Part-load पर खराब), <b>Nozzle Control Governing</b> (मध्यम/बड़ी टरबाइन — Part-load पर उत्तम), <b>By-pass Governing</b> (अचानक Overload झेलने हेतु)।"
        ],
        "examples": [
          "बड़े 500 MW थर्मल प्लांट में HP Stage में <b>Impulse</b> और IP/LP Stages में <b>Reaction</b> ब्लेड्स उपयोग होते हैं।"
        ],
        "formulas": [
          "Degree of Reaction: R = Δh_moving / (Δh_fixed + Δh_moving)  [Impulse = 0 ; Parsons = 0.5]",
          "Optimum Blade Speed Ratio (ρ = u/V₁): Impulse = (cos α)/2  |  Parsons Reaction = cos α",
          "Max Blade Efficiency: Impulse = cos²α  |  Parsons Reaction = (2 cos²α) / (1 + cos²α)",
          "Reheat Factor (RF) = Cumulative Enthalpy Drop / Isentropic Enthalpy Drop  (हमेशा > 1, लगभग 1.02–1.06)"
        ],
        "trick": "<b>Compounding का 2-सेकंड कोड — 'Cu-Ve, Ra-Pre':</b> <b>Cu</b>rtis = <b>Ve</b>locity Compounding | <b>Ra</b>teau = <b>Pre</b>ssure Compounding! <br/>और <b>Reheat Factor हमेशा > 1</b> होता है!",
        "examFacts": [
          "<b>Critical Pressure Ratio (Steam Nozzle):</b> Saturated Steam के लिए <b>0.577</b> और Superheated Steam के लिए <b>0.546</b> होता है (इसी पर Maximum Discharge / Choked Flow मिलता है)।",
          "<b>Supersaturated (Metastable) Flow</b> में नोज़ल से भाप का Discharge बढ़ता है और Enthalpy Drop घटता है।",
          "<b>Bleeding</b> का उपयोग Feed Water Heating (Regeneration) के लिए होता है।"
        ],
        "numericals": [],
        "traps": [
          "<b>Trap 1:</b> छात्र Parsons Reaction के लिए R = 1 टिक कर देते हैं — ग़लत! Pure Reaction में R = 1 (Hero's Turbine), लेकिन <b>Parsons Reaction में R = 0.5 (50%)</b> होता है!",
          "<b>Trap 2:</b> <b>Reheat Factor</b> हमेशा <b>1 से बड़ा (> 1)</b> होता है, जबकि Stage Efficiency हमेशा 1 से छोटी होती है।"
        ],
        "mcqs": [
          {
            "q": "Parsons Steam Turbine के लिए Degree of Reaction (R) का मान कितना होता है?",
            "opts": [
              "0",
              "0.5",
              "0.75",
              "1.0"
            ],
            "ans": 1,
            "exp": "Parsons एक 50% Reaction Turbine है जिसमें आधा दाब ड्रॉप Fixed और आधा Moving ब्लेड्स में होता है (R = 0.5)।"
          },
          {
            "q": "Velocity Compounded Impulse Turbine का प्रसिद्ध उदाहरण कौन-सा है?",
            "opts": [
              "Rateau Turbine",
              "Curtis Turbine",
              "Parsons Turbine",
              "Kaplan Turbine"
            ],
            "ans": 1,
            "exp": "ट्रिक Cu-Ve, Ra-Pre: Curtis = Velocity Compounding और Rateau = Pressure Compounding।"
          },
          {
            "q": "Superheated Steam के लिए Nozzle में Critical Pressure Ratio (P₂/P₁) कितना होता है?",
            "opts": [
              "0.528",
              "0.546",
              "0.577",
              "0.680"
            ],
            "ans": 1,
            "exp": "Air = 0.528, Superheated Steam = 0.546, और Dry Saturated Steam = 0.577।"
          }
        ],
        "story": "दो तरह से पंखा घुमाया जा सकता है: अगर आप फूँक मारकर (Nozzle से तेज़ धार) कागज़ की फिरकी घुमाते हैं, तो सारा दबाव पहले ही गति में बदल गया — यही <b>Impulse Turbine (De-Laval)</b> है। लेकिन अगर बगीचे के घूमने वाले फव्वारे (Lawn Sprinkler) की तरह पानी खुद घूमते ब्लेड से बाहर निकलते हुए पीछे धक्का दे, तो वो <b>Reaction Turbine (Parsons — 50% Fixed + 50% Moving)</b> है! स्पीड बहुत ज़्यादा (30,000 RPM) हो जाए तो कई स्टेज लगाकर कंट्रोल करना ही <b>Compounding</b> है।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "formulaOnlyNote": "⚠️ MPPGCL में इस टॉपिक से लंबा न्यूमेरिकल नहीं आता — केवल Impulse (cos²α) और Parsons (R=0.5) के सीधे फ़ॉर्मूले व थ्योरी MCQ पूछे जाते हैं!"
      },
      {
        "id": "pp_condensers",
        "title": "Condensers, Cooling Towers & Boiler Draught (कंडेंसर व ड्राफ्ट)",
        "subtitle": "Surface vs Jet Condenser • Vacuum Efficiency • FD, ID & Balanced Draught",
        "diagram": "condenser",
        "darkMeme": "💀 Surface Condenser में भाप और ठंडा पानी कभी आपस में मिक्स नहीं होते, बस दूर से Heat exchange करके अलग हो जाते हैं — बिल्कुल आजकल के Situationships की तरह, कोई Commitment (Mixing) नहीं, बस ऊर्जा (Heat) खींच ली!",
        "reelHook": "🔥 FD Fan ठंडी हवा धकेलता है (कम बिजली), ID Fan गरम धुआँ खींचता है (ज़्यादा बिजली) — इसलिए बड़े पावर प्लांट्स में Balanced Draught (FD + ID दोनों) लगता है!",
        "def": "<b>Steam Condenser</b> टरबाइन के निकास पर वैक्यूम (Vacuum) बनाकर भाप को शुद्ध पानी (Condensate) में बदलता है। <b>Boiler Draught</b> भट्ठी में हवा के प्रवाह और चिमनी से धुआँ निकालने हेतु बनाया गया दाब अंतर है।",
        "points": [
          "<b>Surface Condenser (Non-Mixing):</b> भाप और कूलिंग वॉटर नहीं मिलते — 100% शुद्ध Condensate दोबारा बॉयलर में जाता है। सभी बड़े थर्मल पावर प्लांट्स में यही उपयोग होता है।",
          "<b>Jet Condenser (Mixing Type):</b> भाप व ठंडा पानी सीधे मिलते हैं — सस्ता है लेकिन Condensate बॉयलर में सीधे उपयोग नहीं हो सकता।",
          "<b>Air Extraction:</b> कंडेंसर में हवा के रिसाव से वैक्यूम गिरता है — इसे <b>Edward Air Pump</b> या <b>Steam Jet Ejector</b> से बाहर निकाला जाता है।",
          "<b>Cooling Tower:</b> <b>Natural Draught (Hyperbolic)</b> — बड़े पावर प्लांट्स में; <b>Mechanical Draught (Forced/Induced)</b>। <b>Approach = Cold Water Temp − WBT</b>, <b>Range = Hot Water Temp − Cold Water Temp</b>।",
          "<b>Draught के प्रकार:</b> Natural (Chimney), Forced (FD Fan — भट्ठी में +ve दाब), Induced (ID Fan — चिमनी के पास, −ve दाब), <b>Balanced Draught (FD + ID दोनों — सर्वश्रेष्ठ!)</b>।"
        ],
        "examples": [
          "थर्मल पावर प्लांट के विशाल Hyperbolic Towers चिमनी नहीं, बल्कि <b>Natural Draught Cooling Towers</b> होते हैं।"
        ],
        "formulas": [
          "Vacuum Efficiency: η_v = Actual Vacuum / Ideal Vacuum = P_vac / (P_baro − P_sat)",
          "Condenser Efficiency: η_c = (t_wo − t_wi) / (t_s − t_wi)",
          "Cooling Tower Range = T_in − T_out  |  Approach = T_out − WBT  (Approach शून्य नहीं हो सकता!)",
          "Max Discharge through Chimney: H_g = H  ⇒  T_g / T_a = 2(m + 1) / m"
        ],
        "trick": "<b>FD vs ID Fan की 1-लाइन ट्रिक:</b> <b>F</b>D = <b>F</b>ront (ठंडी हवा, कम पावर, आग बाहर आने का खतरा) | <b>I</b>D = <b>I</b>nside से बाहर (गरम धुआँ, ज़्यादा पावर) | <b>Balanced = FD + ID</b> (भट्ठी में हल्का सा Negative Pressure)!",
        "examFacts": [
          "कंडेंसर में <b>Air Leakage (हवा का रिसाव)</b> होने से वैक्यूम घटता है, Heat Transfer कम होता है और Condensate का Under-cooling बढ़ता है।",
          "<b>Chimney (Natural Draught)</b> की Thermal Efficiency बहुत कम (<b>< 1%</b>) होती है, और इसमें कोई Moving Part नहीं होता।",
          "Cooling Tower में पानी को न्यूनतम <b>Wet Bulb Temperature (WBT)</b> तक ही ठंडा किया जा सकता है (उससे नीचे कभी नहीं)।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Range</b> और <b>Approach</b> में कंफ्यूज़ हो जाते हैं — याद रखो: <b>Range = पानी का अंतर (T_in − T_out)</b>, <b>Approach = पानी और हवा के WBT का अंतर (T_out − WBT)</b>।",
          "<b>Trap 2:</b> <b>ID Fan</b> हमेशा <b>FD Fan से ज़्यादा Power</b> लेता है क्योंकि उसे गरम (ज़्यादा आयतन वाली) फ्लू गैस खींचनी पड़ती है!"
        ],
        "table": {
          "headers": [
            "तुलना (Parameter)",
            "Forced Draught (FD)",
            "Induced Draught (ID)",
            "Balanced Draught"
          ],
          "rows": [
            [
              "स्थान (Position)",
              "Furnace के पहले",
              "Chimney के पहले",
              "दोनों जगह (FD + ID)"
            ],
            [
              "हवा/गैस का तापमान",
              "ठंडी वायु (कम आयतन)",
              "गरम धुआँ (अधिक आयतन)",
              "मिश्रित"
            ],
            [
              "आवश्यक पावर",
              "कम",
              "अधिक",
              "संतुलित"
            ],
            [
              "भट्ठी में दाब",
              "Positive (> atm)",
              "Negative (< atm)",
              "हल्का Negative (सबसे सुरक्षित)"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "Cooling Tower में पानी को सैद्धांतिक रूप से किस न्यूनतम तापमान तक ठंडा किया जा सकता है?",
            "opts": [
              "Dry Bulb Temp (DBT)",
              "Wet Bulb Temp (WBT)",
              "Dew Point Temp (DPT)",
              "0°C"
            ],
            "ans": 1,
            "exp": "Cooling Tower वाष्पीकरण (Evaporative Cooling) पर कार्य करता है, इसलिए पानी अधिकतम हवा के WBT तक ही ठंडा हो सकता है।"
          },
          {
            "q": "ID Fan को समान मात्रा में गैस संभालने के लिए FD Fan की तुलना में अधिक पावर क्यों लगती है?",
            "opts": [
              "क्योंकि ID Fan छोटा होता है",
              "क्योंकि गरम Flue Gas का Specific Volume अधिक होता है",
              "क्योंकि ID Fan उल्टा घूमता है",
              "क्योंकि धुआँ हल्का होता है"
            ],
            "ans": 1,
            "exp": "गरम फ्लू गैस का आयतन (Volume) ठंडी हवा की तुलना में बहुत अधिक होता है, इसलिए ID Fan को ज़्यादा कार्य करना पड़ता है।"
          },
          {
            "q": "बड़े थर्मल पावर प्लांट्स में किस प्रकार का Condenser उपयोग किया जाता है?",
            "opts": [
              "Low Level Jet",
              "Barometric Jet",
              "Surface Condenser",
              "Ejector Condenser"
            ],
            "ans": 2,
            "exp": "Surface Condenser में शुद्ध Condensate प्राप्त होता है जिसे बिना बर्बाद किए सीधे बॉयलर में पुनः भेजा जाता है।"
          }
        ],
        "story": "टरबाइन के पीछे अगर खुला वातावरण हो तो भाप को बाहर धकेलने में ताकत बर्बाद होती है। <b>Condenser</b> पीछे वैक्यूम (खाली जगह) बनाकर भाप को खींच लेता है और ठंडा करके शुद्ध पानी बना देता है। <b>Surface Condenser</b> में भाप और ठंडा पानी कभी मिक्स नहीं होते (ताकि शुद्ध पानी दोबारा बॉयलर में जाए)। और भट्ठी में ताज़ी हवा अंदर धकेलने वाला <b>FD Fan</b> और धुआँ बाहर खींचने वाला <b>ID Fan</b> मिलकर <b>Balanced Draught</b> बनाते हैं!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "pp_hydro_nuclear",
        "title": "Hydro, Nuclear & Gas Power Plants (जल, परमाणु व गैस संयंत्र)",
        "subtitle": "Penstock, Surge Tank • Moderator, Control Rods, FBR • Brayton Cycle",
        "diagram": "mp_power_map",
        "darkMeme": "💀 Nuclear Reactor में Control Rods (Cadmium/Boron) अतिरिक्त न्यूट्रॉन सोखकर धमाका रोकती हैं — ठीक वैसे ही जैसे पापा की एक घूरती नज़र घर में चल रहे सारे फालतू नाटक और चेन-रिएक्शन को 1 सेकंड में शांत कर देती है!",
        "reelHook": "🚨 Exam Favorite: Fast Breeder Reactor (FBR) में कोई Moderator नहीं होता और Liquid Sodium कूलेंट होता है — यह जितना ईंधन खाता है, उससे ज़्यादा नया ईंधन पैदा कर देता है!",
        "def": "थर्मल के अतिरिक्त <b>Hydroelectric</b> (स्थितिज ऊर्जा → विद्युत), <b>Nuclear</b> (नाभिकीय विखंडन → ऊष्मा → विद्युत) और <b>Gas Turbine</b> (Brayton Cycle) आधुनिक ग्रिड के प्रमुख संयंत्र हैं।",
        "points": [
          "<b>Hydro Power Plant:</b> Reservoir → Dam → Trash Rack → <b>Penstock</b> (हाई प्रेशर स्टील/कंक्रीट पाइप) → <b>Surge Tank</b> (Water Hammer से बचाव) → Turbine → <b>Draft Tube</b> → Tail Race।",
          "<b>Nuclear Reactor के 5 मुख्य अंग:</b><br/>1) <b>Fuel (Fissile):</b> U-235, U-233, Pu-239 (Fertile: U-238, Th-232)।<br/>2) <b>Moderator (न्यूट्रॉन धीमे करने हेतु):</b> Heavy Water (D₂O), Graphite, Light Water, Beryllium।<br/>3) <b>Control Rods (न्यूट्रॉन सोखने हेतु):</b> <b>Cadmium (Cd)</b>, <b>Boron (B)</b>, Hafnium।<br/>4) <b>Coolant:</b> H₂O, D₂O, CO₂, Liquid Sodium (Na — FBR में)।<br/>5) <b>Biological Shielding:</b> Concrete + Lead (रेडिएशन रोकने हेतु)।",
          "<b>Gas Turbine (Brayton Cycle):</b> Compressor + Combustion Chamber + Turbine। <b>Intercooling</b> (Compressor Work घटाता है), <b>Reheating</b> (Turbine Work बढ़ाता है), <b>Regeneration</b> (Efficiency बढ़ाता है)।"
        ],
        "examples": [
          "भारत में <b>PFBR (Prototype Fast Breeder Reactor)</b> कलपक्कम (तमिलनाडु) में है और MP का पहला जल विद्युत केंद्र <b>गांधी सागर (चंबल नदी, 1960)</b> है।"
        ],
        "formulas": [
          "Hydro Power: P = η · ρ · g · Q · H  (Watts)",
          "Brayton Cycle Efficiency: η = 1 − [ 1 / r_p^((γ−1)/γ) ]",
          "Optimum Pressure Ratio (Max Work): r_p = (T_max / T_min)^(γ / [2(γ−1)])"
        ],
        "trick": "<b>Nuclear के 3 पक्के सवाल — 'Mo-DG, Co-BC, FBR-NoMo':</b> <b>Mo</b>derator = <b>D</b>₂O/<b>G</b>raphite | <b>Co</b>ntrol Rod = <b>B</b>oron/<b>C</b>admium | <b>FBR</b> = <b>No</b> Moderator (Liquid Sodium Coolant)!",
        "examFacts": [
          "<b>CANDU (Pressurized Heavy Water Reactor — PHWR)</b> में <b>Natural Uranium</b> ईंधन के रूप में और Heavy Water (D₂O) Moderator व Coolant दोनों के रूप में उपयोग होता है।",
          "<b>Surge Tank</b> को हमेशा Penstock और Turbine के बीच (पावर हाउस के नज़दीक) लगाया जाता है।",
          "Gas Turbine में <b>Work Ratio कम (~0.35–0.45)</b> होता है क्योंकि टरबाइन की 55–65% पावर कंप्रेसर चलाने में खर्च हो जाती है!"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>U-238</b> या <b>Thorium-232</b> को Fissile ईंधन मान लेते हैं — ग़लत! ये <b>Fertile Materials</b> हैं; Fissile केवल <b>U-235, U-233, Pu-239</b> हैं!",
          "<b>Trap 2:</b> Gas Turbine में <b>Intercooling</b> व <b>Reheating</b> से Work Output बढ़ता है, लेकिन <b>Thermal Efficiency घटती है</b> (जब तक Regeneration न लगाया जाए)!"
        ],
        "table": {
          "headers": [
            "Reactor Type",
            "Fuel",
            "Moderator",
            "Coolant"
          ],
          "rows": [
            [
              "PWR / BWR",
              "Enriched Uranium",
              "Ordinary Water (H₂O)",
              "Ordinary Water (H₂O)"
            ],
            [
              "CANDU (PHWR)",
              "Natural Uranium",
              "Heavy Water (D₂O)",
              "Heavy Water (D₂O)"
            ],
            [
              "Gas Cooled (GCR)",
              "Natural Uranium",
              "Graphite",
              "CO₂ / Helium"
            ],
            [
              "Fast Breeder (FBR)",
              "Pu-239 + U-238",
              "NONE (कोई नहीं!)",
              "Liquid Sodium (Na)"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "Nuclear Reactor में तेज़ न्यूट्रॉनों को धीमा (Thermal Neutrons) करने का कार्य कौन करता है?",
            "opts": [
              "Control Rods",
              "Moderator (D₂O / Graphite)",
              "Coolant",
              "Shielding"
            ],
            "ans": 1,
            "exp": "Moderator न्यूट्रॉनों की गति धीमी करता है, जबकि Control Rods (Cd/B) अतिरिक्त न्यूट्रॉन सोखती हैं।"
          },
          {
            "q": "निम्न में से कौन-सा एक Fertile Material (उर्वर पदार्थ) है?",
            "opts": [
              "U-235",
              "Pu-239",
              "Th-232 (थोरियम)",
              "U-233"
            ],
            "ans": 2,
            "exp": "Th-232 और U-238 Fertile Materials हैं जो न्यूट्रॉन सोखकर क्रमशः U-233 और Pu-239 (Fissile) में बदलते हैं।"
          },
          {
            "q": "Hydro Power Plant में Water Hammer से Penstock की सुरक्षा कौन करता है?",
            "opts": [
              "Trash Rack",
              "Surge Tank",
              "Draft Tube",
              "Spillway"
            ],
            "ans": 1,
            "exp": "Surge Tank अचानक वॉल्व बंद होने पर बनने वाली उच्च दाब तरंग (Water Hammer) को सोख लेता है।"
          }
        ],
        "story": "<b>Hydro Plant</b> की कहानी सबसे सीधी है: ऊँचे बाँध में जमा पानी भारी पाइप (<b>Penstock</b>) से गिरकर टरबाइन घुमाता है; अचानक वॉल्व बंद होने पर पाइप न फटे इसलिए ऊपर एक सुरक्षा टंकी (<b>Surge Tank</b>) लगी होती है। <b>Nuclear Plant</b> में कोयले की जगह यूरेनियम (U-235) को तोड़ा जाता है — तेज़ न्यूट्रॉन को धीमा करने वाला <b>Moderator (D₂O/Graphite)</b> और चेन रिएक्शन रोकने वाला ब्रेक <b>Control Rods (Cadmium/Boron)</b> होता है!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "pp_economics",
        "title": "Power Plant Economics — Load, Demand & Diversity Factors (संयंत्र अर्थशास्त्र)",
        "subtitle": "Load Curve • Load Factor • Diversity Factor (>1) • Base vs Peak Load",
        "diagram": "thermal_plant",
        "darkMeme": "💀 Diversity Factor हमेशा 1 से बड़ा (> 1) होता है क्योंकि सब लोग एक ही समय पर सारा लोड नहीं चलाते — ठीक वैसे ही जैसे कॉलेज के सारे दोस्त एक साथ नोट्स नहीं माँगते, वरना बेचारे टॉपर का सिस्टम क्रैश हो जाए!",
        "reelHook": "🎯 MPPGCL JE का सबसे प्यारा 1-लाइनर: Diversity Factor हमेशा > 1 होता है, जबकि Load Factor, Demand Factor और Plant Capacity Factor हमेशा ≤ 1 होते हैं!",
        "def": "<b>Power Plant Economics</b> बिजली उत्पादन की लागत कम रखने और ग्रिड की माँग (Load) के अनुसार संयंत्रों की क्षमता व दक्षता का विश्लेषण करता है।",
        "points": [
          "<b>Connected Load:</b> उपभोक्ताओं के घर में लगे सभी उपकरणों की कुल रेटिंग का योग।",
          "<b>Demand Factor (≤ 1):</b> Maximum Demand ÷ Connected Load।",
          "<b>Load Factor (≤ 1):</b> Average Load ÷ Maximum Demand। <b>उच्च Load Factor = सस्ती बिजली!</b>",
          "<b>Diversity Factor (हमेशा > 1):</b> सभी उपभोक्ताओं की व्यक्तिगत Max Demands का योग ÷ पूरे स्टेशन की Max Demand। <b>अधिक Diversity Factor = प्लांट की लागत कम!</b>",
          "<b>Plant Capacity Factor (PCF):</b> Average Load ÷ Installed Plant Capacity। <b>Reserve Capacity = Plant Capacity − Max Demand</b>।",
          "<b>Base Load Plants</b> (लगातार 24×7 चलते हैं): Nuclear, Large Thermal, Run-of-river Hydro। <b>Peak Load Plants</b> (अचानक ज़्यादा माँग पर): Gas Turbine, Diesel, Pumped Storage Hydro।"
        ],
        "examples": [
          "गर्मियों में शाम 7 से रात 11 बजे तक AC व लाइट एक साथ चलते हैं — यह <b>Peak Load</b> है; रात 2 से सुबह 5 बजे का न्यूनतम लोड <b>Base Load</b> कहलाता है।"
        ],
        "formulas": [
          "Load Factor (LF) = Average Load / Maximum Demand  (हमेशा ≤ 1)",
          "Demand Factor (DF) = Maximum Demand / Connected Load  (हमेशा ≤ 1)",
          "Diversity Factor = (Sum of Individual Max Demands) / (Max Demand on Station)  (हमेशा > 1!)",
          "Plant Capacity Factor (PCF) = Average Load / Installed Capacity",
          "Plant Use Factor = Energy Generated / (Plant Capacity × Operating Hours)",
          "Reserve Capacity = Installed Capacity − Maximum Demand  |  PCF = LF × (Max Demand / Capacity)"
        ],
        "trick": "<b>'> 1' बनाम '< 1' की 1-सेकंड ट्रिक:</b> पूरी Power Plant Economics में केवल <b>Diversity Factor</b> ही <b>हमेशा 1 से बड़ा (> 1)</b> होता है — बाकी सब (Load, Demand, Capacity Factor) <b>≤ 1</b> होते हैं!",
        "examFacts": [
          "<b>Load Curve (Load vs Time)</b> के नीचे का क्षेत्रफल <b>कुल उत्पन्न ऊर्जा (Total kWh)</b> दर्शाता है।",
          "Load Factor जितना <b>अधिक (1 के करीब)</b> होगा, प्रति यूनिट बिजली उत्पादन की लागत उतनी ही <b>कम</b> होगी।",
          "<b>Nuclear Power Plant</b> को हमेशा <b>Base Load</b> पर चलाया जाता है क्योंकि इसकी Initial Cost बहुत ज़्यादा और Running Cost बहुत कम होती है।"
        ],
        "numericals": [
          {
            "q": "एक पावर प्लांट की Installed Capacity = 100 MW, Maximum Demand = 80 MW और Average Load = 60 MW है। Load Factor, Plant Capacity Factor और Reserve Capacity ज्ञात करें।",
            "given": "Capacity = 100 MW, Max Demand = 80 MW, Avg Load = 60 MW",
            "formula": "LF = Avg / Max ;  PCF = Avg / Cap ;  Reserve = Cap − Max",
            "sol": "LF = 60/80 = 0.75 (75%).  PCF = 60/100 = 0.60 (60%).  Reserve Capacity = 100 − 80 = 20 MW",
            "ans": "LF = 75%, PCF = 60%, Reserve = 20 MW"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> <b>Reserve Capacity</b> हमेशा (Installed Capacity − Maximum Demand) होती है, (Capacity − Average Load) नहीं!",
          "<b>Trap 2:</b> Load Factor बढ़ने से प्रति यूनिट बिजली का खर्चा <b>घटता है</b> (बढ़ता नहीं)!"
        ],
        "mcqs": [
          {
            "q": "निम्न में से किस फैक्टर का मान हमेशा 1 से अधिक (> 1) होता है?",
            "opts": [
              "Load Factor",
              "Demand Factor",
              "Diversity Factor",
              "Plant Capacity Factor"
            ],
            "ans": 2,
            "exp": "Diversity Factor = (व्यक्तिगत Max Demands का योग) / (संयुक्त Max Demand) — यह हमेशा 1 से अधिक होता है।"
          },
          {
            "q": "Load Curve (भार वक्र) के नीचे का क्षेत्रफल क्या दर्शाता है?",
            "opts": [
              "Maximum Demand",
              "कुल उत्पन्न विद्युत ऊर्जा (Total kWh)",
              "Average Load",
              "Power Factor"
            ],
            "ans": 1,
            "exp": "Area = Power (kW) × Time (h) = कुल उत्पन्न ऊर्जा (kWh)।"
          },
          {
            "q": "निम्न में से कौन-सा प्लांट केवल Base Load के लिए सबसे उपयुक्त है?",
            "opts": [
              "Diesel Plant",
              "Gas Turbine Plant",
              "Nuclear Power Plant",
              "Pumped Storage Plant"
            ],
            "ans": 2,
            "exp": "Nuclear Plant की स्थापना लागत बहुत ज़्यादा और ईंधन खर्च कम होता है, तथा इसे बार-बार बंद-चालू नहीं किया जा सकता।"
          }
        ],
        "story": "मान लो तुम्हारे मुहल्ले में 10 घर हैं और सबके पास 2–2 AC हैं, लेकिन सब एक ही सेकंड पर सारे AC नहीं चलाते — यही <b>Diversity Factor (> 1)</b> है, जिससे बिजली कंपनी को छोटा और सस्ता प्लांट लगाना पड़ता है! और पूरे दिन में औसतन जितनी बिजली बिकती है बनाम पीक टाइम की माँग, उसे <b>Load Factor</b> कहते हैं — यह जितना 1 के करीब होगा, बिजली उतनी सस्ती बनेगी।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier1",
    "priorityBadge": "🔥 Tier 1 • Must-Do (16-20 Qs)"
  },
  {
    "id": "thermodynamics",
    "name": "Thermodynamics (ऊष्मागतिकी)",
    "icon": "🔥",
    "category": "tech",
    "weight": "Very High (12–15 Marks)",
    "topics": [
      {
        "id": "td_basics_zeroth",
        "title": "Basic Concepts, Properties, Zeroth Law & Thermometry (मूल अवधारणाएँ)",
        "subtitle": "Open/Closed/Isolated • Intensive vs Extensive • Path vs Point Function",
        "diagram": "thermo_laws",
        "darkMeme": "💀 Path Function (Heat & Work) और Point Function (Properties) का फ़र्क ऐसे समझो — तुमने कितनी रातें जागकर पढ़ाई की (Path), समाज को उससे कोई फ़र्क नहीं पड़ता; समाज को सिर्फ़ तुम्हारे Final Result / State (Point Function) से मतलब है!",
        "reelHook": "🔥 Intensive Property पहचानने का देसी टेस्ट: चीज़ को बीच से काट दो — जो न बदले (T, P, Density) वो Intensive, और जो आधा हो जाए (Mass, Volume, Energy) वो Extensive!",
        "def": "<b>Thermodynamics</b> ऊष्मा, कार्य और पदार्थ के गुणों में होने वाले परिवर्तनों का विज्ञान है। <b>Zeroth Law</b> कहता है कि यदि A और B अलग-अलग C के साथ तापीय साम्य (Thermal Equilibrium) में हैं, तो A और B भी आपस में तापीय साम्य में होंगे — यही <b>Temperature Measurement</b> का आधार है।",
        "points": [
          "<b>Open System (Control Volume):</b> Mass और Energy दोनों सीमा पार करते हैं — <b>Boiler, Turbine, Compressor, Pump, Nozzle, Diffuser</b>।",
          "<b>Closed System (Control Mass):</b> केवल Energy पार होती है, Mass स्थिर रहता है — <b>Piston-Cylinder (बिना वॉल्व), Pressure Cooker (सीटी उठने से पहले)</b>।",
          "<b>Isolated System:</b> न Mass, न Energy — <b>Universe (ब्रह्मांड), आदर्श Thermos Flask</b>।",
          "<b>Intensive Properties (द्रव्यमान से स्वतंत्र):</b> Pressure (P), Temp (T), Density (ρ), Viscosity (μ), Thermal Conductivity (k), तथा <b>सभी Specific Properties</b> (v, u, h, s प्रति kg)।",
          "<b>Extensive Properties (द्रव्यमान पर निर्भर):</b> Mass (m), Volume (V), Total Energy (U, H, S, KE, PE)।",
          "<b>Quasi-Static Process:</b> अनंत धीमी गति से होने वाला प्रक्रम — इसकी विशेषता है कि यह लगभग <b>Reversible</b> होता है।"
        ],
        "examples": [
          "<b>Constant Volume Gas Thermometer</b> सबसे सटीक मानक थर्मामीटर है जिसमें Thermometric Property = Pressure होती है; <b>Thermocouple</b> Seebeck Effect (EMF) पर काम करता है।"
        ],
        "formulas": [
          "Ideal Gas Equation: P·V = m·R·T  |  Universal Gas Constant R̄ = 8.314 kJ/(kmol·K)",
          "Characteristic Gas Constant: R = R̄ / M  (Air के लिए R = 0.287 kJ/kg·K)",
          "Temperature Scales: C / 5 = (F − 32) / 9 = (K − 273.15) / 5  (−40°C = −40°F!)",
          "Cp − Cv = R  |  γ = Cp / Cv  (Monoatomic = 1.67, Diatomic/Air = 1.4, Triatomic = 1.33)"
        ],
        "trick": "<b>Path vs Point Function:</b> <b>Q और W</b> (Heat & Work) ही <b>Path Functions</b> (Inexact Differentials δQ, δW) हैं और Boundary Phenomena हैं — बाक़ी सभी गुण (P, V, T, U, H, S) <b>Point Functions</b> (Exact Differentials) हैं!",
        "examFacts": [
          "दो Extensive Properties का अनुपात (जैसे Mass / Volume = <b>Density</b>) हमेशा एक <b>Intensive Property</b> होता है!",
          "<b>Gibbs Phase Rule:</b> P + F = C + 2 (Triple Point of Water पर P=3, C=1 ⇒ Degree of Freedom <b>F = 0</b>)!",
          "<b>Ideal Gas</b> की Internal Energy (u) और Enthalpy (h) केवल <b>Temperature (T)</b> का फलन होती हैं (Joule's Law)।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Specific Volume (v)</b> या <b>Specific Enthalpy (h)</b> को Extensive टिक कर देते हैं — ग़लत! जहाँ 'Specific' (प्रति kg) लगा हो, वह हमेशा <b>Intensive</b> होता है!",
          "<b>Trap 2:</b> <b>Heat</b> कोई Property नहीं है (आप यह नहीं कह सकते कि किसी वस्तु के अंदर इतनी Heat है — वह Internal Energy होती है; Heat केवल सीमा पार करते समय दिखती है)!"
        ],
        "table": {
          "headers": [
            "थर्मामीटर प्रकार",
            "Thermometric Property",
            "उपयोग / रेंज"
          ],
          "rows": [
            [
              "Constant Volume Gas",
              "Pressure (P)",
              "मानक (Standard) कैलिब्रेशन"
            ],
            [
              "Thermocouple (Seebeck)",
              "Voltage / EMF",
              "उच्च तापमान (बॉयलर/इंजन)"
            ],
            [
              "Resistance (RTD / Pt-100)",
              "Electrical Resistance",
              "अत्यंत सटीक औद्योगिक मापन"
            ],
            [
              "Optical / Radiation Pyrometer",
              "Thermal Radiation",
              "> 1000°C (भट्ठी — बिना संपर्क के)"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "निम्न में से कौन-सी एक Extensive Property है?",
            "opts": [
              "Specific Enthalpy",
              "Density",
              "Total Entropy (S)",
              "Temperature"
            ],
            "ans": 2,
            "exp": "Total Entropy (S) द्रव्यमान पर निर्भर करती है (Extensive), जबकि Specific Enthalpy, Density व Temp Intensive हैं।"
          },
          {
            "q": "किस तापमान पर सेल्सियस (°C) और फ़ारेनहाइट (°F) स्केल बराबर होते हैं?",
            "opts": [
              "0°",
              "−40°",
              "−273°",
              "+40°"
            ],
            "ans": 1,
            "exp": "C/5 = (F−32)/9 में C = F = x रखने पर x = −40° आता है।"
          },
          {
            "q": "शुद्ध पदार्थ (पानी) के Triple Point पर Degree of Freedom (F) कितनी होती है?",
            "opts": [
              "0 (Zero)",
              "1",
              "2",
              "3"
            ],
            "ans": 0,
            "exp": "Gibbs Phase Rule: P + F = C + 2 ⇒ 3 + F = 1 + 2 ⇒ F = 0 (Invariant Point)।"
          }
        ],
        "story": "कल्पना करो तीन दोस्त हैं A, B और C। अगर A का तापमान C के बराबर है और B का भी C के बराबर है, तो A और B भी बराबर होंगे — बस यही <b>Zeroth Law</b> है जिस पर थर्मामीटर काम करता है! और किसी गुण को पहचानना हो तो कमरे को बीच से आधा काट दो: जो नहीं बदला (तापमान, दाब, घनत्व) वो <b>Intensive</b>, और जो आधा हो गया (वज़न, आयतन, ऊर्जा) वो <b>Extensive</b>!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "td_first_law",
        "title": "First Law of Thermodynamics, Non-Flow Processes & SFEE (प्रथम नियम)",
        "subtitle": "PMM-1 • Polytropic Work • Free Expansion • Throttling • Nozzle SFEE",
        "diagram": "thermo_laws",
        "darkMeme": "💀 PMM-1 (बिना इनपुट दिए लगातार आउटपुट देने वाली मशीन) Thermodynamics में असंभव है — ठीक वैसे ही जैसे बिना पढ़े Instagram रील स्क्रॉल करके MPPGCL Topper बनने का सपना!",
        "reelHook": "⚡ Free Expansion में Q=0, W=0, ΔU=0, ΔT=0 — कुछ भी नहीं बदला, फिर भी यह 100% IRREVERSIBLE है! जैसे किसी ने कहा 'कुछ नहीं बदला यार', पर रिश्ता कभी पहले जैसा नहीं रहा!",
        "def": "<b>First Law of Thermodynamics</b> ऊर्जा संरक्षण के नियम पर आधारित है: किसी चक्रीय प्रक्रम के लिए <b>∮δQ = ∮δW</b>, और किसी प्रक्रम के लिए <b>δQ = dU + δW</b>। यह नियम <b>Internal Energy (U)</b> की अवधारणा देता है।",
        "points": [
          "<b>PMM-1 (Perpetual Motion Machine of 1st Kind):</b> बिना ऊष्मा लिए लगातार कार्य बनाने वाली काल्पनिक मशीन — First Law के अनुसार <b>असंभव</b>।",
          "<b>Non-Flow Work (Closed System):</b> W = ∫ P dV। <b>Open System (Steady Flow) Work:</b> W = −∫ V dP।",
          "<b>5 मुख्य Non-Flow प्रक्रम:</b> Isochoric (V=C, W=0), Isobaric (P=C, W=PΔV), Isothermal (T=C, ΔU=0, Q=W), Adiabatic (Q=0, W=−ΔU), Polytropic (PVⁿ = C)।",
          "<b>SFEE (Steady Flow Energy Equation) अनुप्रयोग:</b><br/>• <b>Nozzle:</b> V₂ = √(2000 Δh) (Q=0, W=0)।<br/>• <b>Turbine/Compressor:</b> W = h₁ − h₂ (Adiabatic)।<br/>• <b>Throttling (Porous Plug/Capillary):</b> <b>h₁ = h₂ (Isenthalpic)</b>, Q=0, W=0, Irreversible।",
          "<b>Joule-Thomson Coefficient (μ_JT = (∂T/∂P)_h):</b> Ideal Gas के लिए हमेशा <b>शून्य (μ_JT = 0)</b> होता है (Throttling पर Ideal Gas का तापमान नहीं बदलता)!"
        ],
        "examples": [
          "साइकिल के टायर में हवा भरते समय पंप गरम हो जाता है — यह तेज़ <b>Adiabatic Compression</b> है (काम करने से हवा की Internal Energy/तापमान बढ़ गया)!"
        ],
        "formulas": [
          "First Law (Process): Q = ΔU + W  |  Polytropic Heat: Q = [(γ − n)/(γ − 1)] × W",
          "Isothermal Work: W = P₁V₁ ln(V₂/V₁) = mRT ln(P₁/P₂)  (ΔU = 0 ⇒ Q = W)",
          "Adiabatic Work: W = (P₁V₁ − P₂V₂) / (γ − 1)  |  Polytropic: W = (P₁V₁ − P₂V₂) / (n − 1)",
          "P-V Slope Comparison: |Slope of Adiabatic| = γ × |Slope of Isothermal|  (Adiabatic ज़्यादा खड़ी/Steeper होती है!)",
          "Nozzle Exit Velocity: V₂ = √(2000 × Δh)  [जब Δh kJ/kg में हो]"
        ],
        "trick": "<b>Polytropic सूचकांक n के मान — '0-1-γ-∞':</b> n=0 (Isobaric P=C) | n=1 (Isothermal T=C) | n=γ (Adiabatic Q=0) | n=∞ (Isochoric V=C)!",
        "examFacts": [
          "समान आयतन विस्तार (Expansion) के लिए <b>सबसे अधिक कार्य Isobaric</b> में और <b>सबसे कम Adiabatic</b> में मिलता है (P=C > T=C > Polytropic > Adiabatic)।",
          "<b>Constant Pressure (Isobaric)</b> प्रक्रम में दी गई ऊष्मा सीधे <b>Enthalpy परिवर्तन (Q = ΔH)</b> के बराबर होती है, और <b>Constant Volume</b> में <b>Internal Energy (Q = ΔU)</b> के बराबर।",
          "<b>Free Expansion</b> में ∫PdV फॉर्मूला लागू <b>नहीं</b> होता क्योंकि प्रक्रम Irreversible है — यहाँ वास्तविक कार्य W = 0 होता है।"
        ],
        "numericals": [
          {
            "q": "एक गैस को 100 kJ ऊष्मा दी जाती है और उसकी Internal Energy 40 kJ बढ़ जाती है। सिस्टम द्वारा किया गया कार्य (W) निकालें।",
            "given": "Q = +100 kJ, ΔU = +40 kJ",
            "formula": "Q = ΔU + W  ⇒  W = Q − ΔU",
            "sol": "W = 100 − 40 = +60 kJ",
            "ans": "+60 kJ"
          },
          {
            "q": "एक Steam Nozzle में प्रवेश पर h₁ = 2850 kJ/kg और निकास पर h₂ = 2800 kJ/kg है। निकास वेग (V₂) निकालें।",
            "given": "Δh = 2850 − 2800 = 50 kJ/kg",
            "formula": "V₂ = √(2000 × Δh)",
            "sol": "V₂ = √(2000 × 50) = √100000 = 316.2 m/s",
            "ans": "316.2 m/s"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> <b>W = ∫PdV</b> केवल <b>Closed + Reversible (Quasi-static)</b> प्रक्रम में ही लागू होता है (Free Expansion या Paddle Wheel में नहीं!)।",
          "<b>Trap 2:</b> Ideal Gas की Throttling करने पर तापमान <b>नहीं घटता (ΔT = 0)</b> — कूलिंग केवल Real Gases में Inversion Temp के नीचे होती है!"
        ],
        "mcqs": [
          {
            "q": "P-V आरेख पर किसी एक ही बिंदु से गुजरने वाली Adiabatic और Isothermal रेखाओं के ढलान (Slope) का अनुपात कितना होता है?",
            "opts": [
              "1",
              "γ (गैमा)",
              "1 / γ",
              "γ − 1"
            ],
            "ans": 1,
            "exp": "Adiabatic Slope = −γ(P/V) और Isothermal Slope = −(P/V), इसलिए अनुपात = γ (Adiabatic ज़्यादा खड़ी होती है)।"
          },
          {
            "q": "Ideal Gas के लिए Joule-Thomson Coefficient (μ_JT) का मान कितना होता है?",
            "opts": [
              "धनात्मक (+)",
              "ऋणात्मक (−)",
              "शून्य (Zero)",
              "अनंत"
            ],
            "ans": 2,
            "exp": "Ideal Gas में Enthalpy केवल T पर निर्भर करती है, इसलिए h=Const (Throttling) पर T भी Constant रहता है ⇒ μ_JT = 0।"
          },
          {
            "q": "PMM-1 किस नियम का उल्लंघन करती है?",
            "opts": [
              "Zeroth Law",
              "First Law of Thermodynamics",
              "Second Law",
              "Third Law"
            ],
            "ans": 1,
            "exp": "PMM-1 बिना किसी ऊर्जा इनपुट के लगातार कार्य पैदा करने का दावा करती है, जो First Law (ऊर्जा संरक्षण) के विरुद्ध है।"
          }
        ],
        "story": "<b>First Law</b> सीधा घर का बजट है: पापा ने तुम्हें ₹100 (Heat Q) दिए, तुमने ₹40 जेब में बचा लिए (Internal Energy ΔU) और ₹60 खर्च कर दिए (Work W) — यानी <b>Q = ΔU + W</b>! बिना पैसे आए खर्च करना (<b>PMM-1</b>) असंभव है। और जब गैस किसी संकरे छेद या वॉल्व से अचानक निकलती है (<b>Throttling</b>), तो कोई काम नहीं होता और उसकी कुल Enthalpy (h₁ = h₂) बराबर रहती है।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "td_second_entropy",
        "title": "Second Law, Carnot Cycle, COP & Entropy (द्वितीय नियम व एन्ट्रॉपी)",
        "subtitle": "Kelvin-Planck • Clausius • PMM-2 • Clausius Inequality • Available Energy",
        "diagram": "thermo_laws",
        "darkMeme": "💀 मम्मी: 'अपना कमरा साफ़ क्यों नहीं रखता?' | मैं: 'मम्मी, Second Law of Thermodynamics कहता है कि Isolated Universe की Entropy (अव्यवस्था/गंदगी) हमेशा बढ़ती है — मैं बस Physics के नियम का पालन कर रहा हूँ!'",
        "reelHook": "🔥 Second Law का कड़वा ज्ञान: तुम 100% Work को Heat में बदल सकते हो (High Grade → Low Grade), लेकिन 100% Heat को कभी Work में नहीं बदल सकते — ठीक वैसे ही जैसे भरोसा 1 सेकंड में टूट सकता है, पर वापस पूरा कभी नहीं जुड़ता!",
        "def": "<b>Second Law of Thermodynamics</b> ऊष्मा प्रवाह की दिशा, ऊर्जा के स्तर (High/Low Grade) और <b>Entropy (S)</b> की अवधारणा देता है। <b>Third Law (Nernst)</b> कहता है कि Absolute Zero (0 K) पर किसी शुद्ध क्रिस्टल की एन्ट्रॉपी शून्य होती है।",
        "points": [
          "<b>Kelvin-Planck Statement:</b> किसी एकल Heat Reservoir से ऊष्मा लेकर 100% कार्य बनाने वाला चक्र (<b>PMM-2</b>) असंभव है।",
          "<b>Clausius Statement:</b> बिना बाहरी कार्य (W_in) के ऊष्मा ठंडे पिंड से गरम पिंड की ओर स्वतः नहीं जा सकती।",
          "<b>Carnot Cycle:</b> 2 Reversible Isothermal + 2 Reversible Adiabatic प्रक्रम। दक्षता केवल T₁ व T₂ (Kelvin) पर निर्भर करती है।",
          "<b>Clausius Inequality:</b> ∮(δQ/T) ≤ 0 → (<b>= 0 Reversible</b>, <b>< 0 Irreversible</b>, <b>> 0 Impossible</b>)।",
          "<b>Entropy Principle:</b> ΔS_universe = ΔS_system + ΔS_surrounding ≥ 0 (हमेशा बढ़ती है; केवल Reversible में 0)। <b>T-s Diagram</b> के नीचे का क्षेत्रफल Reversible <b>Heat (Q)</b> दर्शाता है।"
        ],
        "examples": [
          "यदि बंद कमरे में <b>फ्रिज का दरवाज़ा खुला छोड़ दिया जाए</b>, तो कमरा ठंडा नहीं होगा बल्कि <b>धीरे-धीरे और गरम हो जाएगा</b> (क्योंकि कंप्रेसर की बिजली भी ऊष्मा बनकर कमरे में ही निकलती है)!"
        ],
        "formulas": [
          "Carnot Efficiency: η = 1 − (T₂ / T₁)  [T हमेशा Kelvin = °C + 273 में!]",
          "(COP)_Ref = T₂ / (T₁ − T₂)  |  (COP)_HP = T₁ / (T₁ − T₂)",
          "Golden Formula: (COP)_HP = (COP)_Ref + 1 = 1 / η_Carnot",
          "Availability / Exergy Loss (Irreversibility): I = T₀ · ΔS_universe  (Gouy-Stodola Theorem)"
        ],
        "trick": "<b>Kelvin का झटका याद रखो:</b> पेपर में तापमान हमेशा <b>°C</b> में दिया होगा — बिना <b>+273</b> किए भाग मत देना! और <b>Sink का तापमान (T₂) घटाने</b> से, Source (T₁) बढ़ाने की तुलना में Efficiency <b>ज़्यादा तेज़ी से बढ़ती है</b>!",
        "examFacts": [
          "<b>Work</b> एक <b>High-Grade Energy</b> है और <b>Heat</b> एक <b>Low-Grade Energy</b> है।",
          "Reversible Adiabatic प्रक्रम हमेशा <b>Isentropic (ΔS = 0)</b> होता है, लेकिन हर Isentropic प्रक्रम का Reversible Adiabatic होना ज़रूरी नहीं (क्योंकि Heat Rejection से भी ΔS = 0 हो सकता है)!",
          "<b>PMM-3</b> (बिना घर्षण के अनंत काल तक चलना) Third Law / घर्षण के कारण असंभव है।"
        ],
        "numericals": [
          {
            "q": "एक Carnot Heat Engine 527°C और 27°C के बीच काम करता है। इसकी Maximum Efficiency क्या होगी?",
            "given": "T₁ = 527 + 273 = 800 K,  T₂ = 27 + 273 = 300 K",
            "formula": "η = 1 − (T₂ / T₁)",
            "sol": "η = 1 − (300 / 800) = 5/8 = 0.625 = 62.5%",
            "ans": "62.5%"
          },
          {
            "q": "यदि एक Reversible Heat Pump का COP = 5 है, तो उन्हीं तापमानों पर Refrigerator का COP और Heat Engine की Efficiency ज्ञात करें।",
            "given": "(COP)_HP = 5",
            "formula": "(COP)_Ref = (COP)_HP − 1 ;  η_HE = 1 / (COP)_HP",
            "sol": "(COP)_Ref = 5 − 1 = 4.   η_HE = 1 / 5 = 0.20 = 20%",
            "ans": "(COP)_Ref = 4, η_HE = 20%"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> 'बंद कमरे में फ्रिज खोलने पर क्या होगा?' — 70% छात्र 'ठंडा' या 'कोई बदलाव नहीं' लगाते हैं। सही उत्तर: <b>कमरा गरम हो जाएगा!</b>",
          "<b>Trap 2:</b> 'T₁ को 50 K बढ़ाएँ या T₂ को 50 K घटाएँ — किससे Carnot η ज़्यादा बढ़ेगी?' — हमेशा <b>T₂ (Sink) घटाने से ज़्यादा बढ़ेगी!</b>"
        ],
        "mcqs": [
          {
            "q": "यदि एक बंद और इंसुलेटेड कमरे में चलते हुए रेफ्रिजरेटर का दरवाज़ा खुला छोड़ दिया जाए, तो कमरे का तापमान —",
            "opts": [
              "घटेगा",
              "बढ़ेगा",
              "स्थिर रहेगा",
              "पहले घटेगा फिर स्थिर रहेगा"
            ],
            "ans": 1,
            "exp": "रेफ्रिजरेटर की बिजली (Work Input) अंततः ऊष्मा के रूप में कमरे में ही जमा होती है, इसलिए कमरे का तापमान बढ़ता है।"
          },
          {
            "q": "यदि ∮(δQ/T) > 0 हो, तो वह प्रक्रम कैसा होगा?",
            "opts": [
              "Reversible",
              "Irreversible",
              "Impossible (असंभव)",
              "Isentropic"
            ],
            "ans": 2,
            "exp": "Clausius Inequality: = 0 (Reversible), < 0 (Irreversible), और > 0 (Impossible)।"
          },
          {
            "q": "Gouy-Stodola Theorem के अनुसार Irreversibility (I) किसके बराबर होती है?",
            "opts": [
              "T₀ · ΔS_universe",
              "ΔH / T₀",
              "Q / T",
              "P · ΔV"
            ],
            "ans": 0,
            "exp": "Irreversibility (उपलब्ध ऊर्जा की हानि) I = T₀ × ΔS_gen (ΔS_universe) होती है।"
          }
        ],
        "story": "गरम चाय अपने आप ठंडी होती है, पर कमरे की हवा से गर्मी लेकर चाय अपने आप उबलने नहीं लगती — <b>Second Law</b> यही 'एकतरफ़ा रास्ता' बताता है! कोई भी इंजन 100% गर्मी को काम में नहीं बदल सकता (थोड़ी गर्मी Sink में फेंकनी ही पड़ेगी — <b>Kelvin-Planck</b>)। और प्रकृति में हर चीज़ समय के साथ व्यवस्थित से अव्यवस्थित होती जाती है — इस अव्यवस्था के माप को ही <b>Entropy</b> कहते हैं!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "td_pure_steam",
        "title": "Pure Substances, Steam Properties & Mollier Chart (शुद्ध पदार्थ व भाप)",
        "subtitle": "Triple Point • Critical Point • Dryness Fraction • h-s Chart • Calorimeters",
        "diagram": "rankine",
        "darkMeme": "💀 Critical Point (374.15°C, 221.2 bar) पर पानी की Latent Heat (h_fg) शून्य हो जाती है और वह बिना उबले सीधे भाप बन जाता है — बिल्कुल इंसान के सब्र के बाँध की तरह, ज़्यादा प्रेशर पड़ा तो बिना चेतावनी दिए सीधा फट जाता है!",
        "reelHook": "🎯 याद रखो: केतली से जो सफ़ेद धुआँ दिखता है वो Dry Steam नहीं बल्कि Wet Steam (पानी की बूँदें) है — असली Superheated Steam बिल्कुल अदृश्य (Invisible) होती है!",
        "def": "<b>Pure Substance</b> वह पदार्थ है जिसकी रासायनिक संरचना सभी अवस्थाओं में एक समान हो (जैसे पानी + भाप)। पानी के ठोस, द्रव और वाष्प अवस्था परिवर्तन को T-s, P-T और h-s (Mollier) चार्ट से समझा जाता है।",
        "points": [
          "<b>Triple Point of Water:</b> T = <b>0.01°C (273.16 K)</b>, P = <b>0.00611 bar (0.611 kPa)</b> — तीनों अवस्थाएँ एक साथ। (T-s / P-V पर यह एक <b>Line</b>, और P-T पर एक <b>Point</b> होता है!)।",
          "<b>Critical Point of Water:</b> T_c = <b>374.15°C</b>, P_c = <b>221.2 bar</b> — यहाँ <b>Latent Heat (h_fg) = 0</b>।",
          "<b>Dryness Fraction (x):</b> x = m_v / (m_v + m_f)। Saturated Liquid के लिए x = 0, Dry Saturated Steam के लिए x = 1। <b>Wetness Fraction = 1 − x</b>।",
          "<b>Mollier Diagram (h-s Chart):</b> Enthalpy vs Entropy ग्राफ़ — Constant Pressure रेखाएँ दाईं ओर <b>Diverge</b> करती हैं और Wet Region में <b>सीधी रेखा (Straight Line)</b> होती हैं जिनका ढलान तापमान (T) होता है।",
          "<b>Dryness Fraction मापन:</b> <b>Throttling Calorimeter</b> (बहुत सूखी भाप x > 0.95 हेतु), <b>Separating Calorimeter</b> (गीली भाप हेतु), और <b>Combined Separating & Throttling</b> (हर प्रकार की भाप हेतु)।"
        ],
        "examples": [
          "प्रेशर कुकर में दाब बढ़ने से पानी का Boiling Point 100°C से बढ़कर ~120°C हो जाता है, जिससे दाल जल्दी पकती है।"
        ],
        "formulas": [
          "Wet Steam Enthalpy: h = h_f + x · h_fg",
          "Superheated Steam Enthalpy: h_sup = h_g + Cp_s (T_sup − T_sat)",
          "Clausius-Clapeyron Equation: dP/dT = h_fg / [ T · (v_g − v_f) ]",
          "पानी के लिए Fusion Curve (बर्फ़→पानी) का ढलान <b>ऋणात्मक (Negative)</b> होता है क्योंकि बर्फ़ पिघलने पर सिकुड़ती है!"
        ],
        "trick": "<b>दो सबसे ज़्यादा पूछे जाने वाले नंबर:</b> <b>Triple Point = 0.01°C</b> (P-T पर Point, P-V पर Line!) | <b>Critical Point = 374°C, 221.2 bar</b> (यहाँ h_fg = 0)!",
        "examFacts": [
          "<b>Atmospheric Pressure (1.013 bar)</b> पर पानी 100°C पर उबलता है और उसकी गुप्त ऊष्मा <b>h_fg = 2257 kJ/kg</b> होती है।",
          "दाब (Pressure) बढ़ाने पर पानी का Boiling Point <b>बढ़ता है</b>, लेकिन Latent Heat (h_fg) <b>घटती है</b>।",
          "द्रव हवा (Liquid Air + Gaseous Air) का मिश्रण Pure Substance <b>नहीं</b> है क्योंकि दोनों अवस्थाओं में O₂/N₂ का अनुपात बदल जाता है!"
        ],
        "numericals": [
          {
            "q": "2 kg गीली भाप में 0.2 kg पानी के कण हैं। यदि h_f = 420 kJ/kg और h_fg = 2250 kJ/kg हो, तो Dryness Fraction (x) व Enthalpy (h) निकालें।",
            "given": "m_total = 2 kg, m_f = 0.2 kg ⇒ m_v = 1.8 kg;  h_f = 420, h_fg = 2250",
            "formula": "x = m_v / (m_v + m_f) ;  h = h_f + x·h_fg",
            "sol": "x = 1.8 / 2 = 0.9.   h = 420 + (0.9 × 2250) = 420 + 2025 = 2445 kJ/kg",
            "ans": "x = 0.9 और h = 2445 kJ/kg"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र Triple Point को हर डायग्राम पर 'Point' समझ लेते हैं — सावधान! <b>P-T पर Point</b> है, लेकिन <b>P-V और T-s पर यह एक Horizontal Line</b> है!",
          "<b>Trap 2:</b> दाब बढ़ने पर बर्फ़ का गलनांक (Melting Point) <b>घटता है</b> (क्योंकि Fusion Curve का ढलान ऋणात्मक है)!"
        ],
        "mcqs": [
          {
            "q": "पानी के Critical Point (221.2 bar, 374.15°C) पर गुप्त ऊष्मा (h_fg) का मान कितना होता है?",
            "opts": [
              "2257 kJ/kg",
              "अधिकतम",
              "शून्य (Zero)",
              "540 kcal/kg"
            ],
            "ans": 2,
            "exp": "Critical Point पर Saturated Liquid व Vapour रेखाएँ मिल जाती हैं, इसलिए h_fg = 0 हो जाता है।"
          },
          {
            "q": "T-s आरेख (Diagram) पर पानी का Triple Point किस रूप में दिखाई देता है?",
            "opts": [
              "एक बिंदु (Point)",
              "एक क्षैतिज रेखा (Horizontal Line)",
              "एक वृत्त",
              "एक वक्र"
            ],
            "ans": 1,
            "exp": "Triple Point केवल P-T ग्राफ़ पर एक बिंदु होता है; P-V, T-s और h-s पर यह एक रेखा (Line) होती है।"
          },
          {
            "q": "Mollier Chart किसके बीच खींचा जाता है?",
            "opts": [
              "P बनाम V",
              "T बनाम s",
              "h (Enthalpy) बनाम s (Entropy)",
              "P बनाम T"
            ],
            "ans": 2,
            "exp": "Mollier Chart एक h-s आरेख है जिसका उपयोग Steam Turbine और Nozzle के विश्लेषण में होता है।"
          }
        ],
        "story": "बर्फ़ को गरम करो तो वह 0°C पर पानी बनती है, फिर 100°C पर उबलकर भाप। एक ख़ास बिंदु (<b>Triple Point: 0.01°C</b>) पर बर्फ़, पानी और भाप तीनों एक साथ मिलते हैं! और अगर प्रेशर इतना बढ़ा दो (<b>Critical Point: 221.2 bar, 374°C</b>), तो पानी को उबलने का टाइम ही नहीं मिलता — वो सीधे बिना गुप्त ऊष्मा (h_fg = 0) के भाप बन जाता है। गीली भाप में सूखी भाप का हिस्सा ही <b>Dryness Fraction (x)</b> है।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "td_gas_cycles",
        "title": "Air Standard Cycles — Otto, Diesel, Dual, Brayton & Stirling",
        "subtitle": "Compression Ratio • Cut-off Ratio • Efficiency Comparison Traps",
        "diagram": "carnot_otto_diesel",
        "darkMeme": "💀 Otto और Diesel के बीच का झगड़ा बिल्कुल रिश्तों जैसा है — Same Compression Ratio पर Otto जीतता है, और Same Max Pressure-Temp पर Diesel बाज़ी मार लेता है! मतलब शर्त बदलते ही विजेता बदल जाता है!",
        "reelHook": "🎛️ ऊपर वाले Diagram में Live Otto Slider हिलाकर देखो — जैसे-जैसे Compression Ratio (r) बढ़ता है, Efficiency बढ़ती जाती है (पर पेट्रोल में r > 10 करने पर Knocking हो जाती है)!",
        "def": "<b>Air Standard Cycles</b> IC इंजन व गैस टरबाइन के विश्लेषण के आदर्श चक्र हैं जिनमें हवा को Ideal Gas (γ = 1.4) मानकर ऊष्मा जोड़ने व निकालने के प्रक्रमों की तुलना की जाती है।",
        "points": [
          "<b>Otto Cycle (Petrol / SI):</b> 2 Isentropic + <b>2 Constant Volume (V=C)</b>। r = 6–10।",
          "<b>Diesel Cycle (Slow CI):</b> 2 Isentropic + <b>1 Constant Pressure (Heat Add)</b> + 1 Constant Volume (Heat Rej)। r = 14–22।",
          "<b>Dual Cycle (Modern Diesel):</b> Heat Addition का कुछ हिस्सा V=C पर और कुछ P=C पर।",
          "<b>Brayton / Joule Cycle (Gas Turbine):</b> 2 Isentropic + <b>2 Constant Pressure (P=C)</b>।",
          "<b>Stirling Cycle:</b> 2 Isothermal + 2 Constant Volume (Regeneration के साथ <b>η = Carnot</b>)।",
          "<b>Ericsson Cycle:</b> 2 Isothermal + 2 Constant Pressure (Regeneration के साथ <b>η = Carnot</b>)।"
        ],
        "examples": [
          "<b>Atkinson Cycle</b> (Hybrid Cars जैसे Toyota Prius में) में Expansion Ratio, Compression Ratio से अधिक होता है जिससे दक्षता Otto से ज़्यादा मिलती है।"
        ],
        "formulas": [
          "Otto: η = 1 − [ 1 / r^(γ−1) ]  (केवल r और γ पर निर्भर!)",
          "Diesel: η = 1 − [ 1 / r^(γ−1) ] · [ (ρ^γ − 1) / (γ(ρ − 1)) ]  [Cut-off Ratio ρ ↑ ⇒ η ↓]",
          "Brayton: η = 1 − [ 1 / r_p^((γ−1)/γ) ]",
          "Mean Effective Pressure (MEP) = Net Work / Swept Volume = W_net / (V₁ − V₂)"
        ],
        "trick": "<b>दक्षता तुलना का सबसे बड़ा ब्रह्मास्त्र (MPPGCL 100% Fixed Question!):</b><br/>• <b>Same Compression Ratio (r) & Q_in:</b> <b>η_Otto > η_Dual > η_Diesel</b> ('O-D-D')<br/>• <b>Same Max Pressure & Temp (P_max, T_max):</b> ठीक उल्टा → <b>η_Diesel > η_Dual > η_Otto</b>!",
        "examFacts": [
          "<b>Stirling</b> और <b>Ericsson</b> दोनों Regenerative चक्रों की दक्षता <b>Carnot Cycle के बराबर</b> होती है।",
          "Diesel Cycle में यदि <b>Cut-off Ratio (ρ) = 1</b> हो जाए, तो वह सीधे <b>Otto Cycle</b> बन जाता है।",
          "<b>Mean Effective Pressure (MEP)</b> किसी इंजन के सिलेंडर के आकार के सापेक्ष उसकी Work क्षमता को दर्शाता है।"
        ],
        "numericals": [
          {
            "q": "एक Otto Cycle का Compression Ratio r = 8 है (γ = 1.4, और 8^0.4 = 2.3)। इसकी Air Standard Efficiency निकालें।",
            "given": "r = 8, γ = 1.4 ⇒ r^(γ−1) = 8^0.4 = 2.3",
            "formula": "η_otto = 1 − (1 / r^(γ−1))",
            "sol": "η_otto = 1 − (1 / 2.3) = 1 − 0.435 = 0.565 = 56.5%",
            "ans": "56.5%"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र बिना शर्त पढ़े 'Otto > Diesel' टिक कर देते हैं — प्रश्न में ध्यान से पढ़ना कि <b>Same Compression Ratio</b> लिखा है या <b>Same Max Pressure & Temp</b>!",
          "<b>Trap 2:</b> Diesel Cycle में <b>Cut-off Ratio (ρ) बढ़ने</b> से Efficiency बढ़ती नहीं, बल्कि <b>घटती है</b>!"
        ],
        "mcqs": [
          {
            "q": "समान Compression Ratio और समान Heat Input के लिए किस चक्र की दक्षता सबसे अधिक होती है?",
            "opts": [
              "Diesel Cycle",
              "Dual Cycle",
              "Otto Cycle",
              "Brayton Cycle"
            ],
            "ans": 2,
            "exp": "Same Compression Ratio पर η_Otto > η_Dual > η_Diesel होता है।"
          },
          {
            "q": "समान अधिकतम दाब और तापमान (Same P_max & T_max) के लिए किस चक्र की दक्षता सर्वाधिक होती है?",
            "opts": [
              "Otto Cycle",
              "Diesel Cycle",
              "Dual Cycle",
              "Rankine Cycle"
            ],
            "ans": 1,
            "exp": "Same P_max & T_max पर Diesel > Dual > Otto होता है।"
          },
          {
            "q": "निम्न में से किस चक्र में 2 Isothermal और 2 Constant Volume प्रक्रम होते हैं?",
            "opts": [
              "Ericsson Cycle",
              "Stirling Cycle",
              "Brayton Cycle",
              "Carnot Cycle"
            ],
            "ans": 1,
            "exp": "Stirling = 2 Isothermal + 2 Isochoric (V=C), और Ericsson = 2 Isothermal + 2 Isobaric (P=C)।"
          }
        ],
        "story": "इंजन के अंदर हवा-ईंधन के जलने के 3 स्टाइल हैं: <b>Otto Cycle</b> (बाइक/पेट्रोल) में पिस्टन ऊपर रुककर धमाका करता है (Constant Volume); <b>Diesel Cycle</b> (ट्रक) में पिस्टन नीचे चलते हुए धीरे-धीरे ईंधन जलाता है (Constant Pressure); और आधुनिक हाई-स्पीड डीजल इंजन दोनों का मिक्स <b>Dual Cycle</b> इस्तेमाल करते हैं। याद रखो: Same Compression Ratio पर Otto जीतता है, Same Max Pressure पर Diesel!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier1",
    "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)"
  },
  {
    "id": "fluid_mechanics",
    "name": "Fluid Mechanics & Hydraulic Machines (तरल यांत्रिकी)",
    "icon": "💧",
    "category": "tech",
    "weight": "High (10–14 Marks)",
    "topics": [
      {
        "id": "fm_properties",
        "title": "Fluid Properties, Viscosity, Surface Tension & Capillarity",
        "subtitle": "Newtonian vs Non-Newtonian • Poise & Stoke • Droplet/Bubble • Cavitation",
        "diagram": "fluid_types",
        "darkMeme": "💀 Bingham Plastic (Toothpaste) तब तक नहीं बहता जब तक एक मिनिमम Yield Stress न लगे — बिल्कुल हम स्टूडेंट्स की तरह, जब तक Exam Date सर पर न आ जाए (Yield Stress), तब तक किताब नहीं खुलती!",
        "reelHook": "🔥 तापमान बढ़ने पर Liquids की Viscosity घटती है और Gases की बढ़ती है — इसे उल्टा मत करना, हर तीसरे पेपर में यही सवाल घूमकर आता है!",
        "def": "<b>Fluid (तरल)</b> वह पदार्थ है जो न्यूनतम Shear Stress लगने पर भी लगातार बहता (Continuously Deform) रहता है। <b>Viscosity</b> तरल की परतों के बीच सापेक्ष गति का आंतरिक प्रतिरोध है।",
        "points": [
          "<b>Newton's Law of Viscosity:</b> τ = μ · (du/dy)। Dynamic Viscosity (μ) की SI इकाई <b>Pa·s (N·s/m²)</b> और CGS इकाई <b>Poise</b> (<b>1 Pa·s = 10 Poise</b>)।",
          "<b>Kinematic Viscosity (ν = μ/ρ):</b> SI इकाई m²/s और CGS इकाई <b>Stoke (1 Stoke = 10⁻⁴ m²/s = 1 cm²/s)</b>।",
          "<b>Non-Newtonian Fluids (τ = A(du/dy)ⁿ + B):</b><br/>• <b>Pseudoplastic (n < 1, Shear Thinning):</b> Blood, Milk, Paint, Paper Pulp।<br/>• <b>Dilatant (n > 1, Shear Thickening):</b> Quicksand, Starch, Sugar Solution।<br/>• <b>Bingham Plastic (B > 0, n = 1):</b> Toothpaste, Sewage Sludge, Drilling Mud।<br/>• <b>Thixotropic:</b> समय के साथ पतला होना (Printer Ink, Lipstick) | <b>Rheopectic:</b> समय के साथ गाढ़ा (Gypsum Paste)।",
          "<b>Surface Tension (σ, N/m):</b> केवल <b>Cohesion</b> (समान अणुओं का आकर्षण) के कारण।",
          "<b>Capillarity:</b> Cohesion व Adhesion दोनों के कारण। काँच में पानी ऊपर चढ़ता है (θ ≈ 0°, Wetting), पारा नीचे गिरता है (θ ≈ 128°, Non-wetting)।"
        ],
        "examples": [
          "मच्छर पानी की सतह पर <b>Surface Tension</b> के कारण बैठ पाते हैं; केरोसीन छिड़कने पर σ घट जाता है और लार्वा डूब जाते हैं।"
        ],
        "formulas": [
          "τ = μ · (du/dy)  |  1 Pa·s = 10 Poise  |  1 m²/s = 10⁴ Stokes",
          "Excess Pressure: Jet = 2σ/d  |  Liquid Droplet = 4σ/d  |  Soap Bubble = 8σ/d",
          "Capillary Rise/Fall: h = (4σ cos θ) / (ρ g d)",
          "Bulk Modulus (K) = −dP / (dV/V)  |  Compressibility (β) = 1 / K  |  Speed of Sound c = √(K/ρ)"
        ],
        "trick": "<b>बूँद-बुलबुले की ट्रिक — '2-4-8 (Jet-Drop-Bubble)':</b> Jet = <b>2</b>σ/d, Drop = <b>4</b>σ/d, Bubble = <b>8</b>σ/d! <br/><b>Non-Newtonian:</b> <b>B</b>lood = <b>P</b>seudo (BP कम, n < 1) | <b>D</b>ilatant = Quick<b>S</b>and (n > 1)!",
        "examFacts": [
          "<b>Ideal Fluid:</b> μ = 0 (Inviscid) और ρ = Constant (Incompressible) — प्रकृति में अस्तित्व नहीं है।",
          "<b>Cavitation</b> तब शुरू होता है जब स्थानीय दाब द्रव के <b>Vapour Pressure</b> से कम हो जाता है।",
          "पारे (Mercury) की Specific Gravity = <b>13.6</b> होती है।"
        ],
        "numericals": [
          {
            "q": "दो प्लेटों के बीच 2 mm मोटी तेल की परत (μ = 0.6 Pa·s) है। यदि ऊपरी प्लेट 1 m/s से चले और निचली स्थिर हो, तो Shear Stress (τ) ज्ञात करें।",
            "given": "μ = 0.6 Pa·s, du = 1 m/s, dy = 2 mm = 0.002 m",
            "formula": "τ = μ × (du / dy)",
            "sol": "τ = 0.6 × (1 / 0.002) = 0.6 × 500 = 300 Pa",
            "ans": "300 N/m² (Pa)"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>1 Poise = 10 Pa·s</b> लिख देते हैं — ग़लत! बड़ा मात्रक Pa·s है: <b>1 Pa·s = 10 Poise ⇒ 1 Poise = 0.1 Pa·s</b>!",
          "<b>Trap 2:</b> <b>Surface Tension</b> केवल <b>Cohesion</b> से होता है, जबकि <b>Capillarity</b> Cohesion + Adhesion दोनों से!"
        ],
        "mcqs": [
          {
            "q": "तापमान बढ़ाने पर द्रवों (Liquids) और गैसों की श्यानता पर क्रमशः क्या प्रभाव पड़ता है?",
            "opts": [
              "दोनों बढ़ती हैं",
              "द्रवों की घटती है, गैसों की बढ़ती है",
              "द्रवों की बढ़ती है, गैसों की घटती है",
              "दोनों घटती हैं"
            ],
            "ans": 1,
            "exp": "तापमान बढ़ने पर द्रवों में Cohesion घटने से μ घटती है, जबकि गैसों में अणुओं की टक्कर बढ़ने से μ बढ़ती है।"
          },
          {
            "q": "मानव रक्त (Human Blood) किस प्रकार के तरल का उदाहरण है?",
            "opts": [
              "Newtonian",
              "Pseudoplastic (n < 1)",
              "Dilatant (n > 1)",
              "Ideal Fluid"
            ],
            "ans": 1,
            "exp": "खून, दूध और पेंट Pseudoplastic (Shear-thinning, n < 1) तरल हैं।"
          },
          {
            "q": "Cavitation किस कारण से उत्पन्न होता है?",
            "opts": [
              "दाब का Vapour Pressure से नीचे गिर जाना",
              "दाब का बहुत बढ़ जाना",
              "श्यानता अधिक होने से",
              "तापमान 0°C होने से"
            ],
            "ans": 0,
            "exp": "जब दाब द्रव के Vapour Pressure से कम होता है, तो बुलबुले बनते हैं और उच्च दाब क्षेत्र में फूटकर धातु काट देते हैं।"
          }
        ],
        "story": "शहद धीरे बहता है और पानी तेज़ — यह गाढ़ापन ही <b>Viscosity</b> है। गरम करने पर शहद (Liquid) पतला हो जाता है (Viscosity घटती है), लेकिन हवा (Gas) के अणु तेज़ी से टकराने लगते हैं (Viscosity बढ़ती है)! बारिश की बूँदें <b>Surface Tension</b> से गोल होती हैं, और दिए की बाती में तेल <b>Capillarity</b> से ऊपर चढ़ता है। टूथपेस्ट (Bingham) तब तक नहीं निकलता जब तक ट्यूब दबाओ (Yield Stress) नहीं!",
        "estMin": 20,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "fm_statics",
        "title": "Fluid Statics, Pressure, Manometers & Buoyancy (दाब व उत्प्लावन)",
        "subtitle": "Pascal's Law • Centre of Pressure (2H/3) • Stability & Metacentric Height",
        "diagram": "bernoulli",
        "darkMeme": "💀 Floating Body को डूबने से बचने के लिए Metacentre (M) का Centre of Gravity (G) से ऊपर होना ज़रूरी है — बिल्कुल ज़िंदगी की तरह, अगर तुम्हारी 'सोच' (M) तुम्हारे 'हालात' (G) से ऊपर न रही, तो नैया डूबनी तय है!",
        "reelHook": "🎯 एक सीधी ऊर्ध्वाधर प्लेट (ऊँचाई H) पानी में डूबी हो, तो Centre of Pressure हमेशा CG से नीचे (2H/3 गहराई पर) होता है — कभी भी H/2 टिक मत करना!",
        "def": "<b>Pascal's Law</b> के अनुसार स्थिर तरल में किसी बिंदु पर दाब सभी दिशाओं में समान होता है। <b>Buoyancy (उत्प्लावन)</b> डूबे हुए पिंड पर ऊपर की ओर लगने वाला बल है जो हटाए गए तरल के भार के बराबर होता है।",
        "points": [
          "<b>Pressure Relations:</b> P_abs = P_atm + P_gauge ;  Vacuum Pressure = P_atm − P_abs। <b>1 atm = 101.325 kPa = 10.33 m Water = 760 mm Hg</b>।",
          "<b>Manometers:</b> <b>Piezometer</b> (केवल हल्का +ve द्रव दाब; गैस व वैक्यूम नहीं मापता), <b>U-Tube Manometer</b> (उच्च व वैक्यूम दाब दोनों), <b>Inverted U-Tube</b> (कम दाब अंतर हेतु — हल्का द्रव), <b>Inclined Manometer</b> (उच्च संवेदनशीलता हेतु)।",
          "<b>Centre of Pressure (h*):</b> कुल दाब बल का कार्य बिंदु — यह हमेशा CG (x̄) से <b>नीचे</b> होता है (केवल क्षैतिज सतह पर बराबर)।",
          "<b>Stability of Floating Body:</b> <b>M above G (GM > 0)</b> = Stable | M below G = Unstable | M = G = Neutral।",
          "<b>Stability of Submerged Body (पनडुब्बी):</b> <b>B (Centre of Buoyancy) above G</b> = Stable!"
        ],
        "examples": [
          "<b>Hydraulic Lift, Hydraulic Press और Hydraulic Brakes</b> सीधे Pascal's Law पर कार्य करते हैं।"
        ],
        "formulas": [
          "Hydrostatic Pressure: P = ρ · g · h  |  Total Force F = ρ · g · A · x̄",
          "Centre of Pressure: h* = x̄ + (I_G sin²θ) / (A · x̄)  [Vertical Rectangle: h* = 2H/3 ; Triangle vertex down: H/2]",
          "Metacentric Height: GM = BM − BG  (जहाँ BM = I_min / V_submerged)",
          "Time Period of Rolling of Ship: T = 2π √(k² / (g · GM))  [GM↑ ⇒ T↓ ⇒ तेज़ झटके/असहज सफ़र!]"
        ],
        "trick": "<b>तैरती vs डूबी वस्तु की ट्रिक — 'F-M, S-B':</b> <b>F</b>loating = <b>M</b> above G | <b>S</b>ubmerged = <b>B</b> above G! <br/>और <b>Passenger Ship</b> में GM कम (आरामदायक), <b>Warship</b> में GM ज़्यादा (ज़्यादा स्थिरता)!",
        "examFacts": [
          "<b>Piezometer</b> गैस का दाब नहीं माप सकता क्योंकि गैस ऊपर से बाहर उड़ जाएगी।",
          "जब कोई जहाज़ नदी (ताज़ा पानी, कम ρ) से समुद्र (खारा पानी, ज़्यादा ρ) में जाता है, तो वह थोड़ा <b>ऊपर उठ जाता है</b> (उत्प्लावन बल स्थिर रहता है)।",
          "किसी डूबे हुए पिंड पर Buoyant Force हमेशा हटाए गए तरल के <b>Centre of Gravity (Centre of Buoyancy B)</b> पर कार्य करता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र सोचते हैं कि जहाज़ का GM बहुत ज़्यादा होने से सफ़र आरामदायक होगा — ग़लत! GM ज़्यादा होने से Time Period (T) कम हो जाता है और जहाज़ तेज़ी से झटके (Rolling) मारता है!",
          "<b>Trap 2:</b> <b>Submerged Body</b> की स्थिरता के लिए M नहीं, बल्कि <b>B (Centre of Buoyancy)</b> को G से ऊपर होना चाहिए!"
        ],
        "table": {
          "headers": [
            "संतुलन (Equilibrium)",
            "Floating Body (जहाज़)",
            "Submerged Body (पनडुब्बी)"
          ],
          "rows": [
            [
              "Stable (स्थायी)",
              "M is above G (GM > 0)",
              "B is above G"
            ],
            [
              "Unstable (अस्थायी)",
              "M is below G (GM < 0)",
              "B is below G"
            ],
            [
              "Neutral (उदासीन)",
              "M coincides with G (GM = 0)",
              "B coincides with G"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "1 मानक वायुमंडलीय दाब (1 atm) पानी के कितने मीटर ऊँचे स्तंभ के बराबर होता है?",
            "opts": [
              "7.6 m",
              "10.33 m",
              "13.6 m",
              "9.81 m"
            ],
            "ans": 1,
            "exp": "h = 101325 / (1000 × 9.81) = 10.33 मीटर पानी (या 760 mm पारा)।"
          },
          {
            "q": "पानी में पूरी तरह डूबी हुई पनडुब्बी (Submerged Body) के स्थायी संतुलन के लिए क्या आवश्यक है?",
            "opts": [
              "G, B से ऊपर हो",
              "B, G से ऊपर हो",
              "M, G से नीचे हो",
              "B और G एक बिंदु पर हों"
            ],
            "ans": 1,
            "exp": "Submerged Body के लिए Centre of Buoyancy (B) हमेशा Centre of Gravity (G) के ऊपर होना चाहिए।"
          },
          {
            "q": "पानी की सतह से सटी ऊर्ध्वाधर आयताकार प्लेट (ऊँचाई H) का Centre of Pressure कितनी गहराई पर होता है?",
            "opts": [
              "H / 2",
              "H / 3",
              "2H / 3",
              "3H / 4"
            ],
            "ans": 2,
            "exp": "h* = x̄ + I_G/(A x̄) = H/2 + (bH³/12)/(bH × H/2) = H/2 + H/6 = 2H/3।"
          }
        ],
        "story": "गहरे पानी में नीचे जाने पर कानों में दबाव बढ़ता है (<b>P = ρgh</b>) और दबाव हर दिशा में बराबर लगता है (<b>Pascal's Law</b> — इसी से कार का हाइड्रोलिक जैक एक उंगली से कार उठा देता है!)। पानी में कोई चीज़ डूबने पर ऊपर की ओर धक्का (<b>Buoyancy</b>) लगता है। जहाज़ सीधा तैरे इसके लिए उसका <b>Metacentre (M)</b> हमेशा Centre of Gravity (G) के ऊपर रहना चाहिए!",
        "estMin": 20,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "fm_bernoulli",
        "title": "Fluid Kinematics, Continuity & Bernoulli's Theorem (बर्नौली प्रमेय)",
        "subtitle": "Stream & Potential Function • Venturimeter • Orificemeter • Pitot Tube",
        "diagram": "bernoulli",
        "darkMeme": "💀 Venturimeter के Throat पर जैसे ही जगह (Area) तंग होती है, Velocity बढ़ जाती है और Pressure धड़ाम से गिर जाता है — बिल्कुल जेब तंग होने पर खर्चों की रफ़्तार बढ़ने और इज़्ज़त (Pressure) गिरने जैसा!",
        "reelHook": "🎯 100% Fixed Question: Continuity = Mass Conservation | Euler = Momentum Conservation | Bernoulli = Energy Conservation! तीनों का जोड़ा रट लो!",
        "def": "<b>Continuity Equation</b> द्रव्यमान संरक्षण (A₁V₁ = A₂V₂) और <b>Bernoulli's Equation</b> ऊर्जा संरक्षण (P/ρg + V²/2g + Z = Constant) पर आधारित है (Euler Equation का समाकलन करके प्राप्त)।",
        "points": [
          "<b>Lagrangian vs Eulerian:</b> Lagrangian में एक कण का पीछा किया जाता है; <b>Eulerian</b> (ज़्यादा प्रयुक्त) में एक निश्चित स्थान (Control Volume) पर प्रवाह देखा जाता है।",
          "<b>Stream Function (ψ):</b> केवल <b>2D Incompressible Flow</b> के लिए परिभाषित; इसका अस्तित्व <b>Continuity</b> को संतुष्ट करता है। दो Streamlines के बीच ψ का अंतर <b>Discharge (Q)</b> देता है।",
          "<b>Velocity Potential (φ):</b> इसका अस्तित्व <b>Irrotational Flow</b> दर्शाता है। Equipotential (φ=C) और Streamlines (ψ=C) हमेशा <b>90° (Orthogonal)</b> पर काटती हैं।",
          "<b>Venturimeter (Cd = 0.96–0.98):</b> पाइप में Discharge (Q) मापता है। Diverging Cone (5°–7°) लंबा होता है ताकि <b>Flow Separation</b> न हो।",
          "<b>Orificemeter (Cd = 0.62–0.65):</b> सस्ता, कम जगह, पर Head Loss ज़्यादा। <b>Pitot Tube:</b> किसी एक बिंदु का <b>वेग (Velocity)</b> मापता है। <b>Rotameter:</b> Variable Area Flow Meter (हमेशा Vertical)।"
        ],
        "examples": [
          "हवाई जहाज़ के पंख (Aerofoil) के ऊपर हवा तेज़ बहती है ⇒ दाब कम हो जाता है ⇒ नीचे से Lift Force मिलता है — यह Bernoulli's Theorem है!"
        ],
        "formulas": [
          "Continuity (Incompressible): Q = A₁V₁ = A₂V₂",
          "Bernoulli Equation: (P / ρg) + (V² / 2g) + Z = Constant",
          "Pitot Tube Velocity: V = Cv · √(2gh)  |  Orifice: Cd = Cc × Cv",
          "V-Notch (Triangular Weir): Q ∝ H^(5/2)  |  Rectangular Notch: Q ∝ H^(3/2)"
        ],
        "trick": "<b>V-O-P यंत्रों की ट्रिक:</b> <b>V</b>enturi & <b>O</b>rifice = <b>Discharge (Q)</b> | <b>P</b>itot = <b>P</b>oint <b>V</b>elocity! <br/>और <b>Notch पावर:</b> Rectangular = 3/2 (1.5), Triangular (V-Notch) = <b>5/2 (2.5)</b> (कम प्रवाह के लिए ज़्यादा सटीक)!",
        "examFacts": [
          "<b>Bernoulli Equation</b> की 4 मान्यताएँ: Steady, Incompressible, Inviscid (Ideal), Irrotational (या एक Streamline के अनुदिश)।",
          "<b>Vena Contracta</b> वह अनुभाग है जहाँ Orifice से निकलने वाली जेट का क्षेत्रफल <b>न्यूनतम</b> और वेग <b>अधिकतम</b> होता है (दूरी ≈ d/2)।",
          "<b>Free Vortex</b> (जैसे वॉशबेसिन के छेद में घूमता पानी) Irrotational होता है (V·r = C); <b>Forced Vortex</b> (वॉशिंग मशीन) Rotational होता है (V = ωr)।"
        ],
        "numericals": [
          {
            "q": "एक पाइप के सिरे 1 पर व्यास 20 cm और वेग 3 m/s है। यदि सिरे 2 पर व्यास 10 cm हो, तो सिरे 2 पर वेग (V₂) ज्ञात करें।",
            "given": "d₁ = 20 cm, V₁ = 3 m/s, d₂ = 10 cm",
            "formula": "A₁V₁ = A₂V₂ ⇒ d₁² V₁ = d₂² V₂",
            "sol": "V₂ = 3 × (20/10)² = 3 × 4 = 12 m/s",
            "ans": "12 m/s"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Pitot Tube</b> को Discharge मापने वाला यंत्र मान लेते हैं — ग़लत! यह केवल <b>Point Velocity</b> मापता है।",
          "<b>Trap 2:</b> <b>Venturimeter</b> का Diverging कोण 21° नहीं, बल्कि <b>5°–7°</b> (छोटा कोण, लंबी लंबाई) होता है; Converging कोण 21° होता है!"
        ],
        "mcqs": [
          {
            "q": "Venturimeter के Diverging Section को Converging Section से लंबा क्यों बनाया जाता है?",
            "opts": [
              "कम लागत के लिए",
              "Flow Separation और Head Loss रोकने के लिए",
              "वेग बढ़ाने के लिए",
              "दाब घटाने के लिए"
            ],
            "ans": 1,
            "exp": "Diverging हिस्से में दाब बढ़ता है (Adverse Pressure Gradient), जिससे Flow Separation का खतरा रहता है; इसे रोकने हेतु कोण 5°–7° रखा जाता है।"
          },
          {
            "q": "Velocity Potential Function (φ) का अस्तित्व किस प्रवाह की पुष्टि करता है?",
            "opts": [
              "Rotational Flow",
              "Irrotational Flow",
              "Turbulent Flow",
              "Compressible Flow"
            ],
            "ans": 1,
            "exp": "φ का अस्तित्व Irrotational Flow और ψ का अस्तित्व 2D Continuity (संरक्षण) दर्शाता है।"
          },
          {
            "q": "Triangular Notch (V-Notch) में Discharge (Q) हेड (H) की किस घात के समानुपाती होता है?",
            "opts": [
              "H^(1/2)",
              "H^(3/2)",
              "H^(5/2)",
              "H²"
            ],
            "ans": 2,
            "exp": "V-Notch के लिए Q ∝ H^(5/2) और Rectangular Notch के लिए Q ∝ H^(3/2) होता है।"
          }
        ],
        "story": "बाग़ में पानी के पाइप का मुँह अंगूठे से दबाने पर पानी तेज़ धार से दूर जाता है — पतली जगह = ज़्यादा रफ़्तार (<b>Continuity: A₁V₁ = A₂V₂</b>)। और <b>Bernoulli</b> कहता है कि जहाँ रफ़्तार (Velocity) बढ़ती है, वहाँ दबाव (Pressure) अपने आप गिर जाता है — इसी से हवाई जहाज़ हवा में उड़ता है और <b>Venturimeter</b> पाइप में पानी का बहाव (Discharge) नापता है!",
        "estMin": 20,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "fm_pipe_flow",
        "title": "Pipe Flow, Reynolds Number, Head Losses & Boundary Layer",
        "subtitle": "Laminar f=64/Re • Darcy-Weisbach • Max Power (H/3) • Dimensionless Numbers",
        "diagram": "bernoulli",
        "darkMeme": "💀 पाइप से Maximum Power तब मिलती है जब 1/3 हेड घर्षण (Friction) में बर्बाद हो जाए — यानी ज़िंदगी में भी पूरी 100% दक्षता की उम्मीद मत करो, 66.67% Output भी मिल जाए तो समझो Top कर गए!",
        "reelHook": "🚨 Exam Trap: Darcy Friction Factor f = 64/Re होता है, लेकिन Fanning Friction Coefficient f' = 16/Re (यानी f = 4 f') — 4 का फ़र्क़ पूरे 1.25 नंबर खा जाता है!",
        "def": "पाइप में प्रवाह Laminar है या Turbulent, यह <b>Reynolds Number (Re)</b> तय करता है। लंबे पाइप में मुख्य ऊर्जा हानि (Major Loss) घर्षण के कारण होती है जिसे <b>Darcy-Weisbach</b> समीकरण से निकाला जाता है।",
        "points": [
          "<b>पाइप में प्रवाह सीमाएँ:</b> <b>Re < 2000</b> (Laminar), <b>2000–4000</b> (Transition), <b>Re > 4000</b> (Turbulent)। (Flat Plate पर Re_critical = 5 × 10⁵)।",
          "<b>Laminar Pipe Flow (Hagen-Poiseuille):</b> Velocity Profile = <b>Parabolic</b>; <b>U_max = 2·V_avg</b> (दो समानांतर प्लेटों के बीच U_max = 1.5·V_avg)। Shear Stress त्रिज्या के साथ <b>Linear</b> (केंद्र पर 0, दीवार पर Max)।",
          "<b>Darcy Friction Factor:</b> Laminar Flow में <b>f = 64 / Re</b> (और Fanning f' = 16 / Re)।",
          "<b>Minor Losses:</b> Sudden Expansion = (V₁−V₂)²/2g | Sharp Entry = 0.5 V²/2g | Exit = V²/2g।",
          "<b>HGL vs TEL:</b> TEL (Total Energy Line) हमेशा HGL (Hydraulic Gradient Line) से <b>V²/2g ऊपर</b> होती है।",
          "<b>5 विमाहीन संख्याएँ (Dimensionless Numbers):</b> Re (Inertia/Viscous), <b>Froude Fr</b> (Inertia/Gravity — Open Channel/Ships), <b>Euler Eu</b> (Inertia/Pressure), <b>Weber We</b> (Inertia/Surface Tension), <b>Mach M</b> (Inertia/Elastic — V/c)।"
        ],
        "examples": [
          "यदि अचानक पाइप का वॉल्व बंद कर दिया जाए तो <b>Water Hammer</b> होता है जिससे पाइप में ज़ोर की आवाज़ व कंपन आता है।"
        ],
        "formulas": [
          "Reynolds Number: Re = (ρ V D) / μ = (V D) / ν",
          "Darcy-Weisbach Head Loss: h_f = (f L V²) / (2 g D) = (f L Q²) / (12.1 D⁵)  [f = 4 f']",
          "Max Power Transmission through Pipe: h_f = H / 3  ⇒  η_max = 66.67%",
          "Hydraulic Diameter: D_h = 4A / P  |  Mach No. M = V / c  (M > 1 Supersonic)"
        ],
        "trick": "<b>5 Dimensionless Numbers का मंत्र — 'R-V, F-G, E-P, W-S, M-E':</b> <b>R</b>eynolds = <b>V</b>iscous | <b>F</b>roude = <b>G</b>ravity | <b>E</b>uler = <b>P</b>ressure | <b>W</b>eber = <b>S</b>urface Tension | <b>M</b>ach = <b>E</b>lastic! (ऊपर हमेशा Inertia Force!)",
        "examFacts": [
          "पाइप का व्यास (D) आधा करने पर (समान Q के लिए) Friction Head Loss <b>32 गुना (2⁵)</b> बढ़ जाता है (h_f ∝ 1/D⁵)!",
          "<b>Boundary Layer Separation</b> केवल <b>Adverse Pressure Gradient (dP/dx > 0)</b> में होता है — Separation बिंदु पर <b>(∂u/∂y)_(y=0) = 0</b> होता है।",
          "<b>Series Pipes</b> में Discharge (Q) समान व Head Loss जुड़ते हैं; <b>Parallel Pipes</b> में Head Loss समान व Q जुड़ता है।"
        ],
        "numericals": [
          {
            "q": "एक पाइप में Laminar Flow के लिए Re = 800 है। Darcy Friction Factor (f) और Fanning Coefficient (f') ज्ञात करें।",
            "given": "Re = 800 (< 2000, अतः Laminar)",
            "formula": "f = 64 / Re  ;  f' = f / 4 = 16 / Re",
            "sol": "f = 64 / 800 = 0.08.   f' = 16 / 800 = 0.02",
            "ans": "f = 0.08 और f' = 0.02"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> Circular Pipe में <b>U_max / V_avg = 2.0</b> होता है, लेकिन Parallel Plates में <b>1.5</b> — सवाल ध्यान से पढ़ना!",
          "<b>Trap 2:</b> <b>Flat Plate</b> के लिए Critical Reynolds Number <b>5 × 10⁵</b> होता है, 2000 नहीं (2000 केवल Pipe के लिए है)!"
        ],
        "mcqs": [
          {
            "q": "पाइप में अधिकतम पावर ट्रांसमिशन की स्थिति में घर्षण हानि (h_f) कुल हेड (H) की कितनी होती है?",
            "opts": [
              "H / 2",
              "H / 3",
              "H / 4",
              "2H / 3"
            ],
            "ans": 1,
            "exp": "अधिकतम पावर के लिए h_f = H/3 और अधिकतम दक्षता η = 2/3 = 66.67% होती है।"
          },
          {
            "q": "Weber Number किन दो बलों का अनुपात है?",
            "opts": [
              "Inertia / Viscous",
              "Inertia / Gravity",
              "Inertia / Surface Tension",
              "Inertia / Elastic"
            ],
            "ans": 2,
            "exp": "ट्रिक W-S: Weber Number = √(Inertia Force / Surface Tension Force)।"
          },
          {
            "q": "Boundary Layer Separation (प्रवाह पृथक्करण) के बिंदु पर वेग प्रवणता (∂u/∂y)_(y=0) कितनी होती है?",
            "opts": [
              "धनात्मक (> 0)",
              "ऋणात्मक (< 0)",
              "शून्य (Zero)",
              "अनंत"
            ],
            "ans": 2,
            "exp": "Separation बिंदु पर दीवार पर Shear Stress व (∂u/∂y) शून्य हो जाती है (और dP/dx > 0 होता है)।"
          }
        ],
        "story": "अगर सड़क पर सब गाड़ियाँ अपनी-अपनी लेन में शांति से चलें तो वो <b>Laminar Flow (Re < 2000)</b> है, और जब सब आपस में कट मारते हुए चलें तो वो <b>Turbulent Flow (Re > 4000)</b> है! लंबे पाइप में पानी की दीवार से रगड़ (<b>Friction h_f</b>) के कारण प्रेशर गिरता है। सबसे ज़्यादा पावर तब मिलती है जब कुल हेड का 1/3 हिस्सा घर्षण में जाए और 2/3 (66.67%) काम आए!",
        "estMin": 20,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "fm_turbines",
        "title": "Hydraulic Turbines — Pelton, Francis & Kaplan (हाइड्रोलिक टरबाइन)",
        "subtitle": "Head, Flow, Specific Speed • Draft Tube • Cavitation • Unit Quantities",
        "diagram": "hydro_turbines",
        "darkMeme": "💀 Pelton (High Head, कम पानी) vs Kaplan (Low Head, ज़्यादा पानी) — बिल्कुल क्लास के दो बच्चों जैसा: एक के पास 'हाई लेवल ईगो (Head)' है पर नंबर कम, और दूसरे के पास 'ज़ीरो ईगो' है पर लगातार आउटपुट (Discharge) तगड़ा है!",
        "reelHook": "⚡ Specific Speed का सीधा ऑर्डर रट लो — Pelton (10–60) → Francis (60–300) → Kaplan (300–1000)! और Draft Tube केवल Francis व Kaplan में लगता है, Pelton में कभी नहीं!",
        "def": "<b>Hydraulic Turbine</b> जल की स्थितिज व गतिज ऊर्जा को यांत्रिक ऊर्जा में बदलती है। Pelton एक <b>Impulse</b> टरबाइन है जबकि Francis व Kaplan <b>Reaction</b> टरबाइन हैं।",
        "points": [
          "<b>Pelton Wheel:</b> Tangential Flow, Impulse — <b>High Head (> 250 m)</b>, Low Discharge। बकेट का विक्षेपण कोण <b>165°</b> (180° नहीं, ताकि लौटती धार अगली बकेट से न टकराए)। स्पीयर वॉल्व (Spear) से कंट्रोल।",
          "<b>Francis Turbine:</b> Mixed Flow (Radial Inward + Axial Outward), Reaction — <b>Medium Head (60–250 m)</b>।",
          "<b>Kaplan Turbine:</b> Axial Flow, Reaction — <b>Low Head (< 60 m)</b>, High Discharge। इसमें <b>Adjustable Runner Blades</b> (3 से 6 ब्लेड्स) होते हैं (Propeller में Fixed ब्लेड्स)।",
          "<b>Draft Tube (केवल Reaction Turbines में):</b> 1) पानी की बची गतिज ऊर्जा को दाब ऊर्जा में बदलता है, 2) टरबाइन को Tail Race से ऊपर लगाने की सुविधा देता है।",
          "<b>Unit Quantities:</b> Unit Speed N_u = N/√H | Unit Discharge Q_u = Q/√H | Unit Power P_u = P/H^(3/2)।"
        ],
        "examples": [
          "भाखड़ा नांगल व गांधी सागर में <b>Francis</b>, तथा कम ऊँचाई वाले मैदानी बाँधों में <b>Kaplan</b> टरबाइन लगती है।"
        ],
        "formulas": [
          "Specific Speed of Turbine: N_s = (N √P) / H^(5/4)  [P kW में, H m में]",
          "Pelton Wheel Jet Ratio: m = D / d (11–16)  |  No. of Buckets: Z = 15 + 0.5 m",
          "Pelton Max Hydraulic Efficiency: u = V₁ / 2 पर  ⇒  η_h(max) = (1 + cos φ) / 2",
          "Thoma's Cavitation Factor: σ = (H_atm − H_v − H_s) / H"
        ],
        "trick": "<b>Pelton-Francis-Kaplan मास्टर ट्रिक — 'P-F-K':</b><br/>• <b>Head:</b> P (High) > F (Med) > K (Low)<br/>• <b>Specific Speed (Ns):</b> P (10–60) < F (60–300) < K (300–1000)<br/>• <b>Flow:</b> P = Tangential | F = Mixed | K = Axial!",
        "examFacts": [
          "<b>Kaplan Turbine</b> में Part-load पर भी दक्षता बहुत उच्च रहती है क्योंकि इसके Guide Vanes व Runner Blades दोनों घूमाए जा सकते हैं (Double Regulation)।",
          "<b>Runaway Speed</b> = बिना लोड (Zero Load) के पूरे खुले गेट पर टरबाइन की अधिकतम गति (Pelton = 1.8 N, Kaplan = 2.5–3 N)।"
        ],
        "numericals": [],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Unit Power</b> में P / √H लिख देते हैं — ग़लत! N_u और Q_u में √H है, लेकिन <b>Unit Power P_u = P / H^(3/2)</b> होता है!",
          "<b>Trap 2:</b> <b>Pelton Wheel</b> में Cavitation नहीं होता क्योंकि वह वायुमंडलीय दाब पर चलती है; Cavitation केवल <b>Reaction Turbines</b> में होता है!"
        ],
        "mcqs": [
          {
            "q": "किस टरबाइन के Runner Blades को लोड के अनुसार घुमाया (Adjust) जा सकता है?",
            "opts": [
              "Pelton Wheel",
              "Francis Turbine",
              "Kaplan Turbine",
              "Propeller Turbine"
            ],
            "ans": 2,
            "exp": "Kaplan और Propeller दोनों Axial Flow हैं, लेकिन केवल Kaplan में Runner Blades Adjustable होते हैं।"
          },
          {
            "q": "Pelton Wheel के बकेट का विक्षेपण कोण (Deflection Angle) सामान्यतः कितना रखा जाता है?",
            "opts": [
              "90°",
              "120°",
              "165°",
              "180°"
            ],
            "ans": 2,
            "exp": "180° रखने पर लौटती हुई पानी की धार अगली बकेट के पीछे टकराएगी, इसलिए इसे 165° (φ = 15°) रखा जाता है।"
          },
          {
            "q": "Turbine की Specific Speed का सही सूत्र क्या है?",
            "opts": [
              "N√Q / H^(3/4)",
              "N√P / H^(5/4)",
              "N√P / H^(3/4)",
              "N√Q / H^(5/4)"
            ],
            "ans": 1,
            "exp": "टरबाइन के लिए N_s = N√P / H^(5/4) और पंप के लिए N_s = N√Q / H^(3/4) होता है।"
          }
        ],
        "story": "पानी से बिजली बनाने की 3 मशहूर टरबाइनें हैं: पहाड़ की बहुत ऊँची चोटी (High Head >250m) से पतली तेज़ धार मारनी हो तो <b>Pelton Wheel</b>; बीच की ऊँचाई (60–250m) के लिए <b>Francis Turbine</b>; और कम ऊँचाई पर बहुत सारा पानी (Low Head <60m) हो तो पंखे जैसे घूमने वाले ब्लेड्स वाली <b>Kaplan Turbine</b>! Francis और Kaplan के नीचे एक कीप जैसी <b>Draft Tube</b> लगती है जो बची ऊर्जा बचाती है।",
        "estMin": 20,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "formulaOnlyNote": "⚠️ MPPGCL में इस टॉपिक से गणना नहीं, बल्कि Specific Speed क्रम (Pelton/Francis/Kaplan), Head रेंज और Draft Tube के सीधे थ्योरी सवाल आते हैं!"
      },
      {
        "id": "fm_pumps",
        "title": "Hydraulic Pumps — Centrifugal & Reciprocating (हाइड्रोलिक पंप)",
        "subtitle": "Priming • Cavitation/NPSH • Negative Slip • Air Vessel • Series vs Parallel",
        "diagram": "pumps",
        "darkMeme": "💀 बिना Priming किए Centrifugal Pump चालू करो तो सिर्फ़ आवाज़ करेगा, एक बूँद पानी नहीं निकालेगा — ठीक उन लोगों की तरह जो दिन भर बड़ी-बड़ी बातें (हवा) करते हैं, पर काम के नाम पर Output ज़ीरो!",
        "reelHook": "🔥 Multistage Pump की पक्की ट्रिक — 'S-H, P-D': Series = Head (ऊँचाई) बढ़ेगी | Parallel = Discharge (मात्रा) बढ़ेगी! और शुरू करते वक्त Delivery Valve बंद रखना!",
        "def": "<b>Hydraulic Pump</b> यांत्रिक ऊर्जा को द्रव की दाब ऊर्जा में बदलकर पानी को नीचे से ऊँचाई पर पहुँचाता है।",
        "points": [
          "<b>Centrifugal Pump:</b> Rotodynamic (Centrifugal Force) — High Discharge, Low/Medium Head। <b>Backward Curved Vanes</b> (β₂ < 90°) सबसे अधिक दक्ष होते हैं।",
          "<b>Volute Casing:</b> इसका बढ़ता हुआ क्षेत्रफल पानी की गतिज ऊर्जा (KE) को दाब ऊर्जा (Pressure) में बदलता है।",
          "<b>Priming:</b> चालू करने से पहले Suction Pipe व Casing से हवा निकालकर पानी भरना अनिवार्य है।",
          "<b>Cavitation & NPSH:</b> Cavitation हमेशा पंप के <b>Suction Side (Impeller Eye)</b> पर होता है। बचाव: <b>(NPSH)_available > (NPSH)_required</b>।",
          "<b>Reciprocating Pump:</b> Positive Displacement — Low Discharge, Very High Head। <b>Air Vessel</b> लगाने से प्रवाह एकसमान होता है और Friction Work (Single-Acting में <b>84.8%</b>, Double में <b>39.2%</b>) बचता है।"
        ],
        "examples": [
          "खेतों व घरों की सबमर्सिबल मोटर <b>Multi-Stage Centrifugal Pump (Impellers in Series)</b> है जो 200–300 फीट गहराई से पानी ऊपर लाती है।"
        ],
        "formulas": [
          "Specific Speed of Pump: N_s = (N √Q) / H^(3/4)  [Low Ns = Radial, High Ns = Axial]",
          "Slip of Reciprocating Pump = Q_th − Q_act  |  % Slip = (1 − Cd) × 100",
          "Shaft Power = (ρ · g · Q · H) / η_overall",
          "NPSH = (P_atm / ρg) − (P_v / ρg) − h_s − h_fs"
        ],
        "trick": "<b>Negative Slip कब होता है?</b> जब <b>Suction Pipe लंबा</b>, <b>Delivery Pipe छोटा</b> और पंप <b>तेज़ स्पीड</b> पर चले — तब Q_actual > Q_theoretical हो जाता है (Negative Slip)!",
        "examFacts": [
          "Centrifugal Pump को स्टार्ट करते समय <b>Delivery Valve को बंद (Closed)</b> रखा जाता है ताकि मोटर पर शुरुआती टॉर्क/करंट कम रहे (जबकि Axial Flow Pump में खुला रखते हैं!)।",
          "<b>Foot Valve</b> (Strainer सहित) सक्शन पाइप के निचले सिरे पर लगा एक Non-Return Valve है।",
          "<b>Gear Pump & Vane Pump</b> Rotary Positive Displacement पंप हैं (हाइड्रोलिक ऑयल सिस्टम में उपयोग)।"
        ],
        "numericals": [
          {
            "q": "एक Centrifugal Pump 0.04 m³/s पानी को 25 m ऊँचाई पर भेजता है। यदि Overall Efficiency 80% हो (g = 10 m/s²), तो आवश्यक Shaft Power निकालें।",
            "given": "Q = 0.04 m³/s, H = 25 m, η = 0.80, ρ = 1000 kg/m³",
            "formula": "Shaft Power = (ρ g Q H) / η",
            "sol": "Water Power = 1000 × 10 × 0.04 × 25 = 10,000 W = 10 kW.  Shaft Power = 10 / 0.80 = 12.5 kW",
            "ans": "12.5 kW"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र Cavitation को पंप के Delivery Side पर टिक कर देते हैं — ग़लत! Cavitation हमेशा सबसे कम दाब वाले <b>Suction Side (Impeller Eye)</b> पर होता है!",
          "<b>Trap 2:</b> <b>Negative Slip</b> केवल Reciprocating Pump में होता है, Centrifugal में नहीं!"
        ],
        "mcqs": [
          {
            "q": "Centrifugal Pump चालू करते समय Delivery Valve किस स्थिति में होना चाहिए?",
            "opts": [
              "पूरी तरह खुला (Fully Open)",
              "पूरी तरह बंद (Fully Closed)",
              "आधा खुला",
              "कोई फर्क नहीं"
            ],
            "ans": 1,
            "exp": "Closed Delivery Valve पर शून्य डिस्चार्ज के कारण शुरुआती मोटर करंट (Starting Torque) न्यूनतम रहता है।"
          },
          {
            "q": "Single-Acting Reciprocating Pump में Air Vessel लगाने से घर्षण कार्य (Friction Work) की कितनी बचत होती है?",
            "opts": [
              "39.2%",
              "50%",
              "84.8%",
              "95%"
            ],
            "ans": 2,
            "exp": "Air Vessel से Single-Acting में 84.8% और Double-Acting में 39.2% Friction Work बचता है।"
          },
          {
            "q": "यदि दो समान Centrifugal Pumps को Parallel में जोड़ा जाए, तो क्या दोगुना होगा?",
            "opts": [
              "Head (ऊँचाई)",
              "Discharge (पानी की मात्रा)",
              "Specific Speed",
              "Cavitation"
            ],
            "ans": 1,
            "exp": "ट्रिक S-H, P-D: Parallel में Discharge दोगुना और Series में Head दोगुना होता है।"
          }
        ],
        "story": "<b>Centrifugal Pump</b> बिल्कुल वॉशिंग मशीन के स्पिनर जैसा है — बीच में पानी आता है और घूमते Impeller के धक्के से बाहर ऊँची टंकी तक चढ़ जाता है। लेकिन शुरू करने से पहले उसमें हवा निकालकर पानी भरना (<b>Priming</b>) ज़रूरी है, वरना वह खाली घूमता रहेगा! और बीच में प्रेशर बहुत गिरने पर भाप के बुलबुले फूटकर लोहा काट देते हैं — इसी बीमारी को <b>Cavitation</b> कहते हैं।",
        "estMin": 20,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier1",
    "priorityBadge": "🔥 Tier 1 • Must-Do (12-15 Qs)"
  },
  {
    "id": "som",
    "name": "Strength of Materials — SOM (पदार्थों की सामर्थ्य)",
    "icon": "🏗️",
    "category": "tech",
    "weight": "Very High (11–14 Marks)",
    "topics": [
      {
        "id": "som_stress_strain",
        "title": "Simple Stress, Strain, Elastic Constants & Thermal Stress (प्रतिबल व विकृति)",
        "subtitle": "Mild Steel Curve • E, G, K, μ • Composite Bars • Resilience & Toughness",
        "diagram": "stress_strain",
        "darkMeme": "💀 Mild Steel (Ductile) टूटने से पहले Necking करके कम से कम Warning तो देता है, लेकिन Cast Iron (Brittle) बिना एक भी सिग्नल दिए सीधे टुकड़ों में टूट जाता है — बिल्कुल कुछ लोगों की तरह, जो कल तक 'हमेेशा साथ हूँ' बोलते हैं और अगले दिन सीधे Block!",
        "reelHook": "🚨 Exam Reality: एक फ्री (Unconstrained) छड़ को चाहे 500°C पर गरम कर दो, उसमें Thermal Stress = ZERO होगा! टेंशन (Stress) तभी आती है जब आपको फैलने (आज़ादी) से रोका जाए!",
        "def": "<b>Stress (प्रतिबल σ = P/A)</b> बाहरी भार के विरुद्ध पदार्थ के भीतर उत्पन्न आंतरिक प्रतिरोधी बल प्रति इकाई क्षेत्रफल है। <b>Strain (विकृति ε = ΔL/L)</b> लंबाई में परिवर्तन और मूल लंबाई का अनुपात है। <b>Hooke's Law (σ = E·ε)</b> केवल <b>Proportional Limit</b> तक ही मान्य है।",
        "points": [
          "<b>Mild Steel Stress-Strain Curve (6 मुख्य बिंदु):</b> O→A (Proportional Limit — Hooke's Law), B (Elastic Limit), C (Upper Yield), C' (Lower Yield — Design Base), E (Ultimate Stress σ_u), F (Fracture/Breaking Point — E से F तक Necking)।",
          "<b>Poisson's Ratio (μ = −Lateral Strain / Longitudinal Strain):</b> Engineering Materials = <b>0 से 0.5</b> (Cork = 0, Concrete = 0.1–0.2, Cast Iron = 0.25, Steel = 0.28–0.30, Rubber/Ideal Plastic = 0.5)।",
          "<b>Elastic Constants की संख्या:</b> Isotropic Material के लिए कुल <b>4 (E, G, K, μ)</b>, जिनमें केवल <b>2 स्वतंत्र (Independent)</b> होते हैं। (Orthotropic = 9, Anisotropic = 21)।",
          "<b>Thermal Stress:</b> यदि छड़ को फैलने से रोका जाए तो <b>σ_th = E·α·ΔT</b> (Compression)। यदि मुक्त रूप से फैलने दिया जाए तो <b>Thermal Stress = 0</b>।",
          "<b>Composite Bars (Parallel):</b> दोनों छड़ों में <b>Strain (ε₁ = ε₂)</b> समान होता है और कुल लोड P = P₁ + P₂। (Series में Stress/Load समान और ΔL जुड़ता है)।",
          "<b>Strain Energy गुण:</b> <b>Resilience</b> (Elastic limit तक ऊर्जा), <b>Proof Resilience</b> (अधिकतम Elastic ऊर्जा), <b>Modulus of Resilience = σ_y²/2E</b>, <b>Toughness</b> (Fracture तक कुल ऊर्जा — Impact झेलने की क्षमता)।"
        ],
        "examples": [
          "<b>Ductile (Mild Steel)</b> Tension में <b>45° Cup & Cone</b> (Shear से) और Torsion में <b>90°</b> पर टूटता है; <b>Brittle (Cast Iron)</b> Tension में <b>90°</b> पर और Torsion में <b>45° Helix</b> पर टूटता है!"
        ],
        "formulas": [
          "Uniform Bar Elongation: ΔL = (P · L) / (A · E)  |  Tapered Circular Bar: ΔL = (4 P L) / (π E d₁ d₂)",
          "Self-Weight Elongation: Bar = γL² / (2E) = WL / (2AE)  |  Conical Bar = γL² / (6E)  [Bar का 1/3!]",
          "Elastic Constants (100% Fixed): E = 2G(1 + μ)  |  E = 3K(1 − 2μ)  |  E = (9KG) / (3K + G)",
          "Suddenly Applied Load: σ_sudden = 2 × σ_gradual  (दोगुना प्रतिबल!)"
        ],
        "trick": "<b>E-G-K-μ कभी न भूलने की ट्रिक — '2G (+1), 3K (−2)':</b> E = <b>2G(1+μ)</b>, E = <b>3K(1−2μ)</b>, और दोनों को जोड़ो तो <b>E = 9KG/(3K+G)</b>! <br/><b>Self-Weight Ratio:</b> Uniform Bar = 1/2, Conical Bar = 1/6 (यानी Cone में Bar का ठीक <b>1/3</b> खिंचाव होता है)!",
        "examFacts": [
          "<b>True Stress</b> हमेशा <b>Engineering (Nominal) Stress</b> से अधिक होती है (Tension में, क्योंकि Area घटता है), जबकि <b>True Strain</b>, Engineering Strain से कम होती है।",
          "<b>Factor of Safety (FOS):</b> Ductile के लिए Yield Stress / Working Stress, और Brittle के लिए Ultimate Stress / Working Stress।",
          "<b>Suddenly Applied Load</b> से उत्पन्न तनाव व खिंचाव, धीरे लगाए गए (Gradual) लोड से ठीक <b>दोगुना (2×)</b> होता है।"
        ],
        "numericals": [
          {
            "q": "एक धातु के लिए E = 200 GPa और μ = 0.25 है। Shear Modulus (G) और Bulk Modulus (K) ज्ञात करें।",
            "given": "E = 200 GPa, μ = 0.25",
            "formula": "E = 2G(1 + μ)  ;  E = 3K(1 − 2μ)",
            "sol": "G = 200 / [2(1.25)] = 200 / 2.5 = 80 GPa.   K = 200 / [3(1 − 0.5)] = 200 / 1.5 = 133.33 GPa",
            "ans": "G = 80 GPa, K = 133.33 GPa"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र Hooke's Law की सीमा <b>Elastic Limit</b> टिक कर देते हैं — ग़लत! सटीक उत्तर हमेशा <b>Proportional Limit (Point A)</b> है।",
          "<b>Trap 2:</b> <b>Cast Iron</b> में Tensile Strength बहुत कम लेकिन <b>Compressive Strength बहुत ज़्यादा (~3–4 गुना)</b> होती है!"
        ],
        "mcqs": [
          {
            "q": "Hooke's Law कहाँ तक सटीक रूप से मान्य (Valid) होता है?",
            "opts": [
              "Elastic Limit तक",
              "Proportional Limit तक",
              "Upper Yield Point तक",
              "Ultimate Point तक"
            ],
            "ans": 1,
            "exp": "प्रतिबल-विकृति वक्र पर सीधी रेखा (σ ∝ ε) केवल Proportional Limit (बिंदु A) तक ही रहती है।"
          },
          {
            "q": "अचानक लगाए गए लोड (Suddenly Applied Load) से उत्पन्न प्रतिबल, धीरे लगाए गए लोड से कितना गुना होता है?",
            "opts": [
              "आधा (0.5×)",
              "बराबर (1×)",
              "दोगुना (2×)",
              "चार गुना (4×)"
            ],
            "ans": 2,
            "exp": "Suddenly Applied Load (ऊँचाई h = 0) में σ = 2P/A = 2 × σ_gradual होता है।"
          },
          {
            "q": "एक शंक्वाकार छड़ (Conical Bar) में अपने स्वयं के भार से खिंचाव, समान लंबाई की बेलनाकार छड़ का कितना होता है?",
            "opts": [
              "1/2",
              "1/3",
              "1/4",
              "1/6"
            ],
            "ans": 1,
            "exp": "Uniform Bar = γL²/2E और Conical Bar = γL²/6E, इसलिए अनुपात = (1/6)/(1/2) = 1/3।"
          }
        ],
        "story": "जब आप किसी रबर या लोहे की छड़ को खींचते हैं, तो अंदर के अणु इसका विरोध करते हैं — यही अंदरूनी विरोध <b>Stress</b> है और छड़ का खिंचना <b>Strain</b>। स्प्रिंग की तरह एक सीमा (<b>Proportional Limit</b>) तक खिंचाव सीधा लोड के बराबर चलता है (Hooke's Law)। अगर लोहे को गरम करो और फैलने की जगह न दो तो अंदर ज़बरदस्त <b>Thermal Stress</b> पैदा हो जाता है — इसीलिए रेल की पटरियों में गैप छोड़ते हैं!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "som_sfd_bmd",
        "title": "Shear Force (SFD) & Bending Moment Diagrams (BMD)",
        "subtitle": "Point of Contraflexure • Standard Beams • Differential Relations • Pure Bending",
        "diagram": "sfd_bmd",
        "darkMeme": "💀 Point of Contraflexure पर Bending Moment अचानक अपना साइन (+ से −) बदल लेता है — बिल्कुल उस दोस्त की तरह जो कल तक तुम्हारे साथ बैठकर बॉस की बुराई करता था और आज बॉस के सामने तुम्हारी ही चुगली कर रहा है!",
        "reelHook": "🔥 1-2-4-8 का जादू: Cantilever Point = WL/1 | Cantilever UDL = wL²/2 | SSB Center Point = WL/4 | SSB UDL = wL²/8 — 4 नंबर याद करो, SOM के 2 सवाल मुफ़्त!",
        "def": "<b>Shear Force (V)</b> किसी सेक्शन के एक ओर लगे सभी अनुप्रस्थ बलों का योग है। <b>Bending Moment (M)</b> उस सेक्शन के परितः बलों के आघूर्णों का योग है।",
        "points": [
          "<b>अवकल संबंध (Differential Relations):</b> <b>dV/dx = −w</b> (SFD का ढलान = लोड तीव्रता) और <b>dM/dx = V</b> (BMD का ढलान = Shear Force)।",
          "जहाँ <b>Shear Force शून्य या चिह्न बदलता है</b>, वहाँ <b>Bending Moment अधिकतम (Max BM)</b> होता है।",
          "<b>Point of Contraflexure (Inflection):</b> वह बिंदु जहाँ <b>BM शून्य होकर अपना चिह्न (Hogging ↔ Sagging) बदलता है</b> — मुख्यतः <b>Overhanging Beam</b> में पाया जाता है।",
          "<b>Pure Bending (शुद्ध बंकन):</b> जब बीम के किसी हिस्से में <b>SF = 0</b> और <b>BM = Constant</b> हो (जैसे दो समान Point Loads वाले SSB के बीच का भाग)।",
          "<b>वक्र की घात (Degree Rule):</b> No Load → SF Constant (0°), BM Linear (1°) | UDL → SF Linear (1°), BM Parabolic (2°) | UVL → SF Parabolic (2°), BM Cubic (3°)।"
        ],
        "examples": [
          "यदि किसी बिंदु पर <b>Point Load</b> लगा हो तो SFD में अचानक सीधी छलांग (Sudden Jump) आती है; और यदि <b>External Couple/Moment</b> लगा हो तो BMD में अचानक छलांग आती है (SFD में कोई बदलाव नहीं!)।"
        ],
        "formulas": [
          "Cantilever + Point Load W at end: Max SF = W,  Max BM = W·L (Hogging)",
          "Cantilever + UDL (w/m): Max SF = w·L,  Max BM = wL² / 2",
          "Cantilever + UVL (0 at free end, w at fixed): Max SF = wL/2,  Max BM = wL² / 6",
          "SSB + Center Point Load W: Max SF = W/2,  Max BM = WL / 4 (Sagging)",
          "SSB + Full UDL (w/m): Max SF = wL/2,  Max BM = wL² / 8"
        ],
        "trick": "<b>Sagging vs Hogging चिह्न ट्रिक:</b> <b>Sagging = Smiling (😊 +ve BM)</b> (ऊपर Compression, नीचे Tension) | <b>Hogging = Sad (☹️ −ve BM)</b> (ऊपर Tension, नीचे Compression — जैसे Cantilever)!",
        "examFacts": [
          "<b>Simply Supported Beam</b> के दोनों सिरों पर Hinged/Roller सपोर्ट होने के कारण दोनों सिरों पर <b>BM = 0</b> होता है।",
          "<b>Fixed Beam</b> (दोनों सिरे जकड़े हुए) में Center Point Load पर Max BM = <b>WL/8</b> और Full UDL पर Support BM = <b>wL²/12</b> (केंद्र पर wL²/24) होता है।",
          "BMD के किन्हीं दो बिंदुओं के बीच BM का अंतर, उनके बीच <b>SFD के क्षेत्रफल</b> के बराबर होता है।"
        ],
        "numericals": [
          {
            "q": "6 m लंबी Simply Supported Beam पर 10 kN/m का पूरा UDL लगा है। Maximum Shear Force और Maximum Bending Moment ज्ञात करें।",
            "given": "L = 6 m, w = 10 kN/m",
            "formula": "Max SF = wL / 2  ;  Max BM = wL² / 8",
            "sol": "Max SF = (10 × 6) / 2 = 30 kN.   Max BM = (10 × 6²) / 8 = 360 / 8 = 45 kN·m",
            "ans": "Max SF = 30 kN, Max BM = 45 kN·m"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'Point of Contraflexure' पर <b>Shear Force = 0</b> टिक कर देते हैं — ग़लत! वहाँ <b>Bending Moment = 0</b> (और चिह्न बदलता है) होता है!",
          "<b>Trap 2:</b> बीम पर Concentrated Couple लगाने पर SFD में कोई बदलाव नहीं होता, केवल <b>BMD में Sudden Jump</b> आता है!"
        ],
        "mcqs": [
          {
            "q": "जहाँ Shear Force अपना चिह्न बदलता है (शून्य होता है), वहाँ Bending Moment कैसा होता है?",
            "opts": [
              "शून्य",
              "न्यूनतम",
              "अधिकतम (Maximum)",
              "अनंत"
            ],
            "ans": 2,
            "exp": "चूँकि dM/dx = V, इसलिए V = 0 होने पर M अधिकतम होता है।"
          },
          {
            "q": "Pure Bending (शुद्ध बंकन) की स्थिति में बीम के अनुभाग में क्या होता है?",
            "opts": [
              "BM = 0, SF = Constant",
              "SF = 0, BM = Constant",
              "SF और BM दोनों शून्य",
              "SF अधिकतम, BM शून्य"
            ],
            "ans": 1,
            "exp": "Pure Bending में कोई Shear Force (SF = 0) नहीं होता और Bending Moment नियत (Constant) रहता है।"
          },
          {
            "q": "UVL (Uniformly Varying Load) के अंतर्गत BMD की आकृति कैसी होती है?",
            "opts": [
              "Linear",
              "Parabolic",
              "Cubic (3rd Degree)",
              "Rectangular"
            ],
            "ans": 2,
            "exp": "UVL के लिए Load = 1°, SFD = 2° (Parabolic), और BMD = 3° (Cubic) होता है।"
          }
        ],
        "story": "एक लकड़ी के तख्ते को दो ईंटों पर रखकर बीच में खड़े हो जाओ। तख्ते को सीधा काटने की कोशिश करने वाला बल <b>Shear Force (SF)</b> है और उसे बीच से मोड़ने की कोशिश करने वाला मोड़ <b>Bending Moment (BM)</b>! जहाँ काटने वाला बल शून्य होता है, वहीं तख्ते के बीच से टूटने (Max BM) का सबसे ज़्यादा खतरा होता है। और जहाँ BM मुड़ने की दिशा बदल दे, उसे <b>Point of Contraflexure</b> कहते हैं!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "som_bending_shear",
        "title": "Bending Stresses & Shear Stress Distribution in Beams (बंकन व कर्तन प्रतिबल)",
        "subtitle": "Flexure Formula • Section Modulus • Rect/Circular/I-Section Shear Profile",
        "diagram": "sfd_bmd",
        "darkMeme": "💀 Neutral Axis (NA) पर Bending Stress ज़ीरो रहता है और सारी मार सबसे ऊपर-नीचे वाली बाहरी परतों को झेलनी पड़ती है — बिल्कुल ऑफिस की तरह, सारा लोड निचले कर्मचारियों पर और बीच वाले मैनेजर (NA) एकदम Stress-Free!",
        "reelHook": "⚡ Shear Stress में खेल उल्टा हो जाता है: Neutral Axis पर Bending = 0, लेकिन Shear Stress MAXIMUM होता है! (आयत में 1.5 τ_avg और वृत्त में 1.33 τ_avg)!",
        "def": "बीम के झुकने पर उत्पन्न अभिलंब प्रतिबल को <b>Bending Equation (M/I = σ/y = E/R)</b> से, और अनुप्रस्थ बल V से उत्पन्न कर्तन प्रतिबल को <b>τ = (V A ȳ) / (I b)</b> से ज्ञात किया जाता है।",
        "points": [
          "<b>Bending Stress Distribution:</b> ऊँचाई के साथ <b>Linear (रेखीय)</b> — Neutral Axis (y = 0) पर <b>σ = 0</b>, और सबसे ऊपर व नीचे की सतह (y_max) पर अधिकतम।",
          "<b>Section Modulus (Z = I / y_max):</b> बीम की बंकन सामर्थ्य (Strength) का सीधा माप (Z ज़्यादा = बीम ज़्यादा मज़बूत)।",
          "<b>Beam of Uniform Strength:</b> वह बीम जिसके प्रत्येक क्रॉस-सेक्शन पर अधिकतम Bending Stress समान रहता है (या तो चौड़ाई b या गहराई d बदलकर बनाई जाती है)।",
          "<b>Shear Stress Distribution (Parabolic):</b> बाहरी सतहों पर τ = 0, और केंद्र (Neutral Axis) पर अधिकतम:<br/>• <b>Rectangular Section:</b> <b>τ_max = (3/2) τ_avg = 1.5 τ_avg</b><br/>• <b>Circular Section:</b> <b>τ_max = (4/3) τ_avg = 1.33 τ_avg</b><br/>• <b>Triangular Section:</b> τ_max = 1.5 τ_avg (लेकिन यह <b>h/2 ऊँचाई पर</b> होता है, Neutral Axis h/3 पर नहीं!!)",
          "<b>I-Section Beam:</b> <b>Flanges</b> मुख्य रूप से Bending Moment (~85%) और बीच का <b>Web</b> Shear Force (~90%) झेलता है।"
        ],
        "examples": [
          "एक ही लकड़ी के तख्ते को चौड़ाई के बजाय <b>ऊँचाई (गहराई d) के बल खड़ा</b> करके रखने पर वह कई गुना ज़्यादा लोड झेलता है क्योंकि <b>Z = bd²/6</b> (गहराई के वर्ग पर निर्भर)!"
        ],
        "formulas": [
          "Bending Equation: M / I = σ / y = E / R  ⇒  σ_max = M / Z",
          "Section Modulus (Z): Rectangle = bd²/6 | Solid Circle = πd³/32 | Hollow Circle = π(D⁴−d⁴)/(32D)",
          "Shear Stress Formula: τ = (V · A · ȳ) / (I · b)",
          "Strongest Rectangular Beam cut from Circular Log (Dia D): d = √2 · b  (b = D/√3, d = √(2/3)D)"
        ],
        "trick": "<b>Shear Stress Max/Avg की ट्रिक — 'आयत 1.5, वृत्त 1.33, त्रिभुज का ट्रैप h/2!':</b> Rectangle = <b>3/2 (1.5)</b>, Circle = <b>4/3 (1.33)</b>, और Triangle में Max Shear NA पर नहीं बल्कि <b>h/2 (Mid-height)</b> पर होता है!",
        "examFacts": [
          "समान क्रॉस-सेक्शनल क्षेत्रफल के लिए बंकन सामर्थ्य का क्रम: <b>I-Section > Rectangular (d > b) > Square > Circular</b>।",
          "समान लंबाई और क्षेत्रफल के लिए <b>Square Beam (भुजा a)</b>, <b>Circular Beam (व्यास d)</b> की तुलना में अधिक मज़बूत होती है (लगभग 1.18 गुना)।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र हर सेक्शन में Max Shear Stress को Neutral Axis पर मान लेते हैं — <b>Triangular Section</b> में Max Shear Stress <b>h/2 (mid-height)</b> पर होता है, जबकि Neutral Axis आधार से h/3 पर होती है!",
          "<b>Trap 2:</b> <b>I-Section</b> में Bending Moment <b>Flanges</b> झेलते हैं और Shear Force <b>Web</b> झेलता है — उल्टा टिक मत करना!"
        ],
        "table": {
          "headers": [
            "क्रॉस-सेक्शन",
            "Section Modulus (Z)",
            "τ_max / τ_avg",
            "Max Shear का स्थान"
          ],
          "rows": [
            [
              "Rectangular (b×d)",
              "bd² / 6",
              "3/2 (1.50)",
              "Neutral Axis (d/2)"
            ],
            [
              "Solid Circular (d)",
              "πd³ / 32",
              "4/3 (1.33)",
              "Neutral Axis (Center)"
            ],
            [
              "Triangular (b×h)",
              "bh² / 24",
              "3/2 (1.50)",
              "Mid-Height (h/2 — Trap!)"
            ],
            [
              "I-Section",
              "अधिकतम (Best)",
              "Web में ~90% Shear",
              "Neutral Axis (Web)"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "एक वृत्ताकार (Circular) बीम में अधिकतम कर्तन प्रतिबल (τ_max) और औसत कर्तन प्रतिबल (τ_avg) का अनुपात कितना होता है?",
            "opts": [
              "3/2 (1.5)",
              "4/3 (1.33)",
              "9/8",
              "2.0"
            ],
            "ans": 1,
            "exp": "वृत्ताकार काट के लिए τ_max = (4/3) τ_avg और आयताकार काट के लिए (3/2) τ_avg होता है।"
          },
          {
            "q": "I-Section Beam में अधिकांश Shear Force किस भाग द्वारा वहन किया जाता है?",
            "opts": [
              "ऊपरी Flange",
              "निचला Flange",
              "Web (मध्य ऊर्ध्वाधर भाग)",
              "संपूर्ण क्षेत्रफल में बराबर"
            ],
            "ans": 2,
            "exp": "I-Section में Bending Moment मुख्यतः Flanges और Shear Force मुख्यतः Web झेलता है।"
          },
          {
            "q": "त्रिभुजाकार (Triangular) सेक्शन की बीम में अधिकतम Shear Stress कहाँ उत्पन्न होता है?",
            "opts": [
              "शीर्ष पर",
              "Neutral Axis (h/3) पर",
              "मध्य ऊँचाई (h/2) पर",
              "आधार पर"
            ],
            "ans": 2,
            "exp": "यह प्रसिद्ध एग्जाम ट्रैप है: त्रिभुज में τ_max = 1.5 τ_avg होता है और यह आधार से h/2 ऊँचाई पर बनता है।"
          }
        ],
        "story": "जब कोई बीम मुड़ती है, तो उसका ठीक बीच वाला हिस्सा (<b>Neutral Axis</b>) बिल्कुल शांत रहता है (Bending Stress = 0), जबकि सबसे ऊपर की परत दबती है और नीचे की खिंचती है। लेकिन <b>Shear Stress</b> में ठीक उल्टा होता है — किनारों पर ज़ीरो और ठीक बीच (Neutral Axis) पर अधिकतम! इसीलिए <b>I-Beam</b> के ऊपर-नीचे मोटे Flanges (Bending हेतु) और बीच में पतला Web (Shear हेतु) बनाया जाता है।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "som_torsion_deflection",
        "title": "Torsion of Shafts & Deflection of Beams (मरोड़ व विक्षेपण)",
        "subtitle": "Solid vs Hollow Shaft • Series/Parallel Shafts • Standard Deflections (3-8-48-384)",
        "diagram": "sfd_bmd",
        "darkMeme": "💀 Hollow Shaft अंदर से खाली होकर भी Solid Shaft से ज़्यादा मज़बूत होती है — ठीक उन लोगों की तरह जो अंदर से पूरी तरह खाली (Dead Inside) हैं, लेकिन बाहर से दुनिया का पूरा प्रेशर (Torque) झेलकर मुस्कुरा रहे हैं!",
        "reelHook": "🎯 एक शाफ़्ट का व्यास सिर्फ़ दोगुना (2d) कर दो, तो उसकी Torque क्षमता 8 गुना (2³) और Stiffness 16 गुना (2⁴) बढ़ जाती है!",
        "def": "<b>Torsion Equation (T/J = τ/r = Gθ/L)</b> घूमने वाले शाफ़्टों में मरोड़ प्रतिबल व ट्विस्ट कोण बताता है। लोड के कारण बीम के नीचे झुकने की दूरी को <b>Deflection (δ)</b> और झुकाव कोण को <b>Slope (θ)</b> कहते हैं।",
        "points": [
          "<b>Torsion Stress Distribution:</b> शाफ़्ट के केंद्र (r = 0) पर τ = 0, और बाहरी सतह (r = d/2) पर अधिकतम (<b>τ_max = 16T / πd³</b>)।",
          "<b>Hollow vs Solid Shaft:</b> समान भार, लंबाई और धातु के लिए <b>Hollow Shaft</b>, Solid Shaft से अधिक मज़बूत (Stronger) और अधिक कड़ा (Stiffer) होता है।",
          "<b>Series vs Parallel Shafts:</b><br/>• <b>Series:</b> Torque समान (T₁ = T₂ = T), कुल Twist जुड़ता है (θ = θ₁ + θ₂)।<br/>• <b>Parallel:</b> Twist समान (θ₁ = θ₂), कुल Torque जुड़ता है (T = T₁ + T₂)।",
          "<b>Combined Bending & Torsion:</b> Equivalent Bending Moment <b>M_e = ½ [M + √(M² + T²)]</b> और Equivalent Torque <b>T_e = √(M² + T²)</b>।",
          "<b>Deflection Methods:</b> Double Integration, Macaulay's Method, Moment Area Method, Castigliano's Theorem।"
        ],
        "examples": [
          "गाड़ी की प्रोपेलर शाफ़्ट और पावर प्लांट की टरबाइन कपलिंग शाफ़्ट पर <b>Torsion + Bending</b> दोनों एक साथ लगते हैं।"
        ],
        "formulas": [
          "Torsion Equation: T / J = τ / r = G·θ / L  |  Solid J = πd⁴/32  |  Polar Section Modulus Z_p = πd³/16",
          "Power Transmitted: P = (2 π N T) / 60  (Watts)  |  Torsional Rigidity = G · J",
          "Standard Deflections (δ_max) & Slopes (θ_max):<br/>• Cantilever + End Point W: δ = WL³/(3EI), θ = WL²/(2EI)<br/>• Cantilever + UDL w: δ = wL⁴/(8EI), θ = wL³/(6EI)<br/>• SSB + Center Point W: δ = WL³/(48EI), θ = WL²/(16EI)<br/>• SSB + Full UDL w: δ = 5wL⁴/(384EI), θ = wL³/(24EI)"
        ],
        "trick": "<b>Deflection का गोल्डन कोड — '3, 8, 48, 384' और Slope का '2, 6, 16, 24':</b><br/>Cantilever Point (3, 2) | Cantilever UDL (8, 6) | SSB Point (48, 16) | SSB UDL (5/384, 24) — पूरी लिस्ट एक ही साँस में याद!",
        "examFacts": [
          "समान व्यास (d) के Solid Shaft और Hollow Shaft (d_i = d/2) की शक्ति का अनुपात: <b>Hollow = 15/16 (93.75%)</b> ताकत देता है, जबकि उसका वज़न 25% कम होता है!",
          "<b>Torsional Stiffness = T / θ = GJ / L</b>।",
          "<b>Maxwell's Reciprocal Theorem</b> केवल Linear Elastic Structures पर लागू होता है।"
        ],
        "numericals": [
          {
            "q": "एक सॉलिड शाफ़्ट 300 RPM पर घूमते हुए 1000 N·m का Torque ट्रांसमिट करता है। ट्रांसमिट की गई पावर (kW में) निकालें (π = 3.14)।",
            "given": "N = 300 RPM, T = 1000 N·m",
            "formula": "P = (2 π N T) / 60",
            "sol": "P = (2 × 3.14 × 300 × 1000) / 60 = 2 × 3.14 × 5 × 1000 = 31,400 W = 31.4 kW",
            "ans": "31.4 kW"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Z (Bending = πd³/32)</b> और <b>Z_p (Torsion = πd³/16)</b> को आपस में बदल देते हैं — याद रखो: Polar हमेशा दोगुना (<b>J = 2I</b>, <b>Z_p = 2Z</b>) होता है!",
          "<b>Trap 2:</b> <b>Torque क्षमता ∝ d³</b> होती है, जबकि <b>Torsional Stiffness ∝ d⁴</b> होती है!"
        ],
        "mcqs": [
          {
            "q": "एक सॉलिड शाफ़्ट का व्यास दोगुना (2d) करने पर उसकी Torque ट्रांसमिट करने की क्षमता कितनी गुनी बढ़ जाएगी?",
            "opts": [
              "2 गुनी",
              "4 गुनी",
              "8 गुनी",
              "16 गुनी"
            ],
            "ans": 2,
            "exp": "चूँकि T = (π/16) τ d³ ⇒ T ∝ d³, इसलिए व्यास 2 गुना करने पर क्षमता 2³ = 8 गुनी बढ़ जाती है।"
          },
          {
            "q": "Full UDL वाली Simply Supported Beam का मध्य में अधिकतम विक्षेपण (Max Deflection) कितना होता है?",
            "opts": [
              "WL³ / 48EI",
              "wL⁴ / 8EI",
              "5 wL⁴ / 384EI",
              "wL⁴ / 384EI"
            ],
            "ans": 2,
            "exp": "ट्रिक 3, 8, 48, 384: SSB + Full UDL के लिए δ_max = 5wL⁴ / (384EI)।"
          },
          {
            "q": "संयुक्त Bending (M) और Torsion (T) के अंतर्गत Equivalent Torque (T_e) का सूत्र क्या है?",
            "opts": [
              "M + T",
              "√(M² + T²)",
              "½[M + √(M² + T²)]",
              "M² + T²"
            ],
            "ans": 1,
            "exp": "Equivalent Torque T_e = √(M² + T²) और Equivalent Bending Moment M_e = ½[M + √(M² + T²)] होता है।"
          }
        ],
        "story": "गीला तौलिया निचोड़ते समय जो मरोड़ लगती है, वही शाफ़्ट में <b>Torsion</b> है। मरोड़ का पूरा ज़ोर बाहरी सतह पर पड़ता है, बीच का लोहा खाली बैठा रहता है — इसलिए बीच का लोहा निकालकर <b>Hollow Shaft</b> बनाने से वज़न कम और मज़बूती ज़्यादा मिलती है! और लोड लगने पर बीम जितना नीचे झुकती है, उसे <b>Deflection</b> कहते हैं।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "som_principal_mohr",
        "title": "Principal Stresses, Mohr's Circle & Thin/Thick Cylinders",
        "subtitle": "Major/Minor Principal Stress • Hoop & Longitudinal Stress • Lame's Equation",
        "diagram": "mohr_circle",
        "darkMeme": "💀 Thin Cylinder में Hoop Stress हमेशा Longitudinal Stress का दोगुना होता है — इसलिए सिलेंडर फटने पर हमेशा लंबाई में चीर कर फटता है! मतलब कमज़ोर नस पर दोगुना प्रेशर पड़े तो धमाका वहीं से होता है!",
        "reelHook": "⚡ Mohr's Circle की 3 सबसे बड़ी शॉर्टकट बातें: Radius = τ_max | Pure Shear = Center (0,0) | Hydrostatic (σx=σy, τ=0) = सिर्फ़ एक बिंदु (Point)!",
        "def": "<b>Principal Planes</b> वे तल हैं जिन पर Shear Stress <b>शून्य (τ = 0)</b> होता है और Normal Stress अधिकतम/न्यूनतम (σ₁, σ₂) होता है। <b>Thin Cylinder (t < d/20)</b> में दीवार की मोटाई पर प्रतिबल एकसमान माना जाता है।",
        "points": [
          "<b>Mohr's Circle गुण:</b> केंद्र C = ((σx+σy)/2, 0), त्रिज्या <b>R = τ_max = (σ₁ − σ₂)/2</b>। वास्तविक कोण θ, मोहर वृत्त में <b>2θ</b> दिखता है।",
          "<b>Maximum Shear Stress Plane:</b> Principal Plane से ठीक <b>45°</b> (Mohr Circle में 90°) पर होता है।",
          "<b>Uniaxial Tension (केवल σ_x):</b> अधिकतम Shear Stress 45° के तल पर <b>σ_x / 2</b> होता है।",
          "<b>Thin Cylinder (t < d/20):</b> <b>Hoop Stress σ_h = pd/2t</b> और <b>Longitudinal Stress σ_l = pd/4t</b>। (अनुपात σ_h : σ_l = <b>2 : 1</b>)।",
          "<b>Thin Spherical Shell:</b> सभी दिशाओं में <b>σ = pd / 4t</b> (सिलेंडर से आधी मोटाई लगती है!)।",
          "<b>Thick Cylinder (t > d/20):</b> <b>Lame's Equation</b> उपयोग होता है — Radial Stress अंदर (−p) से बाहर (0), और Hoop Stress अंदर की सतह पर अधिकतम (Tensile) होता है।"
        ],
        "examples": [
          "LPG सिलेंडर, बॉयलर ड्रम व कंप्रेस्ड एयर टैंक में <b>Thin Cylinder</b> और तोप की नली (Gun Barrel) व हाई प्रेशर हाइड्रोलिक प्रेस में <b>Thick Cylinder (Lame's Theory)</b> लगता है।"
        ],
        "formulas": [
          "Principal Stresses: σ₁,₂ = (σx + σy)/2 ± √[ ((σx − σy)/2)² + τ_xy² ]",
          "In-plane Max Shear: τ_max = (σ₁ − σ₂) / 2 = R  |  Absolute Max Shear = Max of |σ₁−σ₂|/2, |σ₁|/2, |σ₂|/2",
          "Thin Cylinder: σ_h = pd / (2t)  |  σ_l = pd / (4t)  |  Max Shear in Wall = pd / (8t) [in-plane] & pd / (4t) [absolute]",
          "Volumetric Strain: Cylinder ε_v = (pd / 4tE)(5 − 4μ)  |  Sphere ε_v = (3pd / 4tE)(1 − μ)"
        ],
        "trick": "<b>Cylinder vs Sphere की 1-सेकंड ट्रिक:</b> <b>Hoop = 2</b> (pd/2t), <b>Long = 4</b> (pd/4t), <b>Sphere = 4</b> (pd/4t)! और Volumetric Strain में Cylinder = <b>(5 − 4μ)</b>!",
        "examFacts": [
          "<b>Compound Thick Cylinder (Shrink Fitting)</b> इसलिए बनाई जाती है ताकि अंदरूनी दीवार पर शुरुआती Compressive Hoop Stress आ जाए और अधिक आंतरिक दाब झेला जा सके।",
          "<b>Wire Winding of Thin Cylinder</b> करने से Hoop Stress घट जाता है और सिलेंडर की क्षमता बढ़ जाती है।"
        ],
        "numericals": [
          {
            "q": "एक Thin Cylinder का व्यास d = 800 mm, मोटाई t = 8 mm और आंतरिक दाब p = 2 MPa है। Hoop Stress (σ_h) और Longitudinal Stress (σ_l) ज्ञात करें।",
            "given": "d = 800 mm, t = 8 mm, p = 2 MPa",
            "formula": "σ_h = pd / (2t) ;  σ_l = pd / (4t)",
            "sol": "σ_h = (2 × 800) / (2 × 8) = 100 MPa.   σ_l = σ_h / 2 = 50 MPa",
            "ans": "σ_h = 100 MPa, σ_l = 50 MPa"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र Thin Cylinder में <b>Volumetric Strain</b> का कारक (5−4μ) की जगह (4−5μ) टिक कर देते हैं — याद रखो: पहले बड़ा नंबर <b>5 − 4μ</b>!",
          "<b>Trap 2:</b> यदि σ₁ = +80 और σ₂ = +40 MPa हों, तो In-plane τ_max = (80−40)/2 = 20 MPa होगा, लेकिन <b>Absolute Max Shear (σ₃=0 सहित)</b> = 80/2 = <b>40 MPa</b> होगा!"
        ],
        "mcqs": [
          {
            "q": "Hydrostatic Stress State (σx = σy = σ, τ = 0) के लिए Mohr's Circle की आकृति कैसी होती है?",
            "opts": [
              "बड़ा वृत्त",
              "एक बिंदु (Point of Zero Radius)",
              "सीधी रेखा",
              "दीर्घवृत्त"
            ],
            "ans": 1,
            "exp": "जब σ₁ = σ₂ = σ हो, तो Radius R = (σ₁ − σ₂)/2 = 0 हो जाती है, अतः मोहर वृत्त एक बिंदु बनता है।"
          },
          {
            "q": "Thick Cylinder के डिज़ाइन में किस समीकरण का उपयोग किया जाता है?",
            "opts": [
              "Euler's Equation",
              "Lame's Equation",
              "Bernoulli's Equation",
              "Clapeyron's Equation"
            ],
            "ans": 1,
            "exp": "मोटे सिलेंडर (t > d/20) में Radial व Hoop Stress निकालने हेतु Lame's Equations उपयोग होती हैं।"
          },
          {
            "q": "Thin Cylinder में Volumetric Strain का सूत्र क्या है?",
            "opts": [
              "(pd/2tE)(5−4μ)",
              "(pd/4tE)(5−4μ)",
              "(pd/4tE)(4−5μ)",
              "(3pd/4tE)(1−μ)"
            ],
            "ans": 1,
            "exp": "ε_v = 2ε_h + ε_l = (pd/4tE)(5 − 4μ)।"
          }
        ],
        "story": "जब किसी पुर्जे पर एक साथ खिंचाव, दबाव और कतरन (Shear) लग रहे हों, तो एक ख़ास कोण ऐसा ज़रूर होता है जहाँ Shear बिल्कुल ज़ीरो हो जाता है — उसी तल को <b>Principal Plane</b> कहते हैं और उसे ग्राफ़ पर एक आसान गोले (<b>Mohr's Circle</b>) से निकाला जाता है। और गैस सिलेंडर (<b>Thin Cylinder</b>) में गोलाई का तनाव (Hoop) लंबाई के तनाव से दोगुना होता है!",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "som_columns",
        "title": "Columns, Struts, Euler Buckling & Rankine Formula (स्तंभ)",
        "subtitle": "4 End Conditions • Slenderness Ratio • Core/Kernel of Section",
        "diagram": "columns",
        "darkMeme": "💀 एक Column पर ज़्यादा प्रेशर पड़े तो वो सीधा टूटता नहीं, पहले टेढ़ा होकर झुक (Buckle) जाता है — बिल्कुल इंसान की तरह, ज़िम्मेदारियों के बोझ तले टूटने से पहले कमर झुक जाती है! बस दोनों सिरे Fixed (सपोर्ट) हों तो ताकत 4 गुना बढ़ जाती है!",
        "reelHook": "🔥 End Conditions की ताकत का अनुपात रट लो: Fixed-Free (¼) : Hinged-Hinged (1) : Fixed-Hinged (2) : Both-Fixed (4) — यानी Both Fixed, Fixed-Free से 16 गुना ज़्यादा मज़बूत!",
        "def": "<b>Column (स्तंभ)</b> एक ऊर्ध्वाधर संपीड़न अवयव है (जबकि <b>Strut</b> किसी भी कोण पर लगा संपीड़न अवयव है)। Short Columns <b>Crushing</b> से और Long Columns <b>Buckling (बकलिंग)</b> से विफल होते हैं।",
        "points": [
          "<b>Slenderness Ratio (λ = L_e / k_min):</b> Effective Length और Minimum Radius of Gyration (k_min = √(I_min/A)) का अनुपात। (Mild Steel के लिए Euler λ > 80 पर मान्य)।",
          "<b>4 End Conditions (रट लो!):</b><br/>1) Both Ends Hinged: <b>L_e = L</b> (P = π²EI / L²)<br/>2) One Fixed, Other Free: <b>L_e = 2L</b> (P = π²EI / 4L²)<br/>3) One Fixed, Other Hinged: <b>L_e = L / √2</b> (P = 2π²EI / L²)<br/>4) Both Ends Fixed: <b>L_e = L / 2</b> (P = 4π²EI / L²)",
          "<b>Rankine-Gordon Formula:</b> Short, Medium और Long <b>तीनों स्तंभों</b> के लिए मान्य (1/P_R = 1/P_c + 1/P_E)।",
          "<b>Middle-Third Rule (No Tension in Column):</b> आयताकार स्तंभ (b×d) में बिना Tension के लोड लगाने का क्षेत्र (Core/Kernel) <b>Rhombus (समचतुर्भुज)</b> होता है (e ≤ b/6) और वृत्ताकार स्तंभ (व्यास d) के लिए <b>d/4 व्यास का वृत्त (e ≤ d/8)</b> होता है!"
        ],
        "examples": [
          "ब्रिज के पिलर और इंजन की <b>Connecting Rod</b> (Buckling के लिए) स्तंभ सिद्धांत पर डिज़ाइन होती हैं।"
        ],
        "formulas": [
          "Euler's Crippling Load: P_E = (π² · E · I_min) / L_e²",
          "Slenderness Ratio: λ = L_e / k_min  |  Critical Stress σ_cr = π² E / λ²",
          "Rankine's Load: P_R = (σ_c · A) / (1 + a · λ²)  [जहाँ Rankine Constant a = σ_c / (π² E)]",
          "Middle-Third / Core Eccentricity: Rectangle e ≤ d/6 ;  Solid Circle e ≤ d/8"
        ],
        "trick": "<b>Core (No Tension) Eccentricity ट्रिक — 'Rect 6, Circle 8':</b> आयत में <b>d/6</b> (Middle Third), और वृत्त में <b>d/8</b> (Middle Quarter — व्यास d/4)! (हर JE पेपर का फेवरेट ट्रैप!)",
        "examFacts": [
          "स्तंभ हमेशा उस अक्ष के परितः झुकता (Buckle) है जिसके परितः <b>Moment of Inertia न्यूनतम (I_min)</b> हो।",
          "Euler के सूत्र में स्तंभ का क्रशिंग प्रतिबल (σ_c) शामिल नहीं होता, इसलिए यह Short Columns के लिए बहुत अधिक (असुरक्षित) लोड बताता है।"
        ],
        "numericals": [
          {
            "q": "एक Fixed-Free (Cantilever) स्तंभ का Euler Buckling Load 25 kN है। यदि इसके दोनों सिरे Fixed कर दिए जाएँ, तो नया Buckling Load क्या होगा?",
            "given": "P_fixed-free = 25 kN (L_e1 = 2L);  Both Fixed के लिए L_e2 = L/2",
            "formula": "P_E ∝ 1 / L_e²",
            "sol": "P₂ / P₁ = (2L)² / (L/2)² = 4 / (1/4) = 16  ⇒  P₂ = 16 × 25 = 400 kN",
            "ans": "400 kN"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र Circle के Core का <b>व्यास (d/4)</b> और <b>अधिकतम Eccentricity (d/8)</b> में कंफ्यूज़ हो जाते हैं — ध्यान दें: त्रिज्या/Eccentricity = <b>d/8</b> और पूरा व्यास = <b>d/4</b>!",
          "<b>Trap 2:</b> Euler Load में हमेशा <b>I_min</b> लेना है, I_max नहीं!"
        ],
        "mcqs": [
          {
            "q": "Both Ends Fixed स्तंभ की बकलिंग सामर्थ्य, Fixed-Free स्तंभ की तुलना में कितनी गुनी होती है?",
            "opts": [
              "4 गुनी",
              "8 गुनी",
              "16 गुनी",
              "2 गुनी"
            ],
            "ans": 2,
            "exp": "Fixed-Free = (1/4) P₀ और Both Fixed = 4 P₀, इसलिए अनुपात = 4 / (1/4) = 16 गुना।"
          },
          {
            "q": "वृत्ताकार स्तंभ (व्यास d) में बिना Tension उत्पन्न हुए लोड की अधिकतम Eccentricity (e) कितनी हो सकती है?",
            "opts": [
              "d / 4",
              "d / 6",
              "d / 8",
              "d / 3"
            ],
            "ans": 2,
            "exp": "ठोस वृत्त के लिए अधिकतम Eccentricity e = d/8 और Core का व्यास = d/4 होता है।"
          },
          {
            "q": "Rankine's Constant (a) का सूत्र क्या है?",
            "opts": [
              "π²E / σ_c",
              "σ_c / (π²E)",
              "σ_c · E / π²",
              "E / σ_c"
            ],
            "ans": 1,
            "exp": "Rankine Constant a = σ_c / (π² E) होता है (विमाहीन राशि)।"
          }
        ],
        "story": "प्लास्टिक के लंबे स्केल को ऊपर से दबाओ — वह पिचकेगा नहीं बल्कि बीच से धनुष की तरह मुड़ जाएगा, यही <b>Euler's Buckling</b> है! अगर स्केल के दोनों सिरे हाथ से कसकर जकड़ लो (<b>Both Fixed</b>), तो वह चार गुना ज़्यादा वज़न झेल लेता है, और अगर एक सिरा खुला छोड़ दो (Fixed-Free) तो एक-चौथाई ताकत पर ही झुक जाता है।",
        "estMin": 22,
        "tier": "tier1",
        "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier1",
    "priorityBadge": "🔥 Tier 1 • High Yield (10-12 Qs)"
  },
  {
    "id": "tom",
    "name": "Theory of Machines — TOM (मशीनों के सिद्धांत)",
    "icon": "⚙️",
    "category": "tech",
    "weight": "Very High (10–13 Marks)",
    "topics": [
      {
        "id": "tom_kinematics",
        "title": "Kinematic Links, Pairs, DOF, Grashof's Law & Inversions",
        "subtitle": "Lower/Higher Pairs • Kutzbach • 4-Bar, Single & Double Slider • Coriolis Acc.",
        "diagram": "grashof",
        "darkMeme": "💀 Degree of Freedom F = 0 मतलब Structure (जकड़ा हुआ), F = 1 मतलब Constrained Mechanism (कंट्रोल में), और F = 2 मतलब अनियंत्रित! बिल्कुल जीवन जैसा — आज़ादी (DOF) ज़्यादा हुई तो इंसान भटक जाता है और शून्य हुई तो डिप्रेशन!",
        "reelHook": "🔥 Coriolis Acceleration (2·ω·v) का पक्का सवाल: यह केवल तभी आता है जब कोई स्लाइडर एक 'घूमती हुई कड़ी (Rotating Link)' पर खिसक रहा हो — जैसे Crank & Slotted Lever Quick Return!",
        "def": "<b>Kinematic Link</b> मशीन का वह दृढ़ (या द्रव/लचीला) भाग है जो सापेक्ष गति करता है। कम से कम 4 लिंक्स (1 फिक्स) से <b>Mechanism</b> बनता है। किसी लिंक को बारी-बारी से फिक्स करके अलग-अलग मैकेनिज़्म बनाना <b>Inversion</b> कहलाता है।",
        "points": [
          "<b>Lower Pair (Surface Contact):</b> Sliding, Turning, Screw, Cylindrical, Spherical, Planar (6 प्रकार)। <b>Higher Pair (Point/Line Contact):</b> Cam-Follower, Gears, Belt-Pulley, Ball Bearing।",
          "<b>Kutzbach Criterion (Planar DOF):</b> <b>F = 3(L − 1) − 2J − H</b>। (Ternary Joint = 2 Binary Joints, Quaternary = 3 Binary Joints)।",
          "<b>Grashof's Law (4-Bar):</b> <b>s + l ≤ p + q</b>। <b>S-Fixed</b> → Double Crank (Coupling Rod of Locomotive); <b>Adjacent Fixed</b> → Crank-Rocker (Beam Engine); <b>Opposite Fixed</b> → Double Rocker (Watt's Indicator)।",
          "<b>Single Slider Crank (4 Inversions):</b><br/>• Cylinder Fixed → Reciprocating Engine / Compressor<br/>• Crank Fixed → <b>Whitworth Quick Return</b> & Gnome Rotary Engine<br/>• Connecting Rod Fixed → <b>Crank & Slotted Lever Quick Return</b> (Shaper) & Oscillating Cylinder<br/>• Slider Fixed → <b>Pendulum / Bull / Hand Pump</b>",
          "<b>Double Slider Crank (3 Inversions):</b> Slotted Plate Fixed → <b>Elliptical Trammel</b>; One Slider Fixed → <b>Scotch Yoke</b> (SHM बनाता है); Connecting Link Fixed → <b>Oldham's Coupling</b> (Parallel Offset Shafts)।",
          "<b>Coriolis Acceleration:</b> a_c = <b>2 · ω · v</b> (दिशा: वेग v को ω की दिशा में 90° घुमाने पर)।"
        ],
        "examples": [
          "गाड़ी की स्टीयरिंग में <b>Ackermann Steering</b> (केवल Turning Pairs — ज़्यादा प्रयुक्त) और <b>Davis Steering</b> (Sliding Pairs — सैद्धांतिक रूप से सटीक) उपयोग होती है।"
        ],
        "formulas": [
          "Kutzbach DOF: F = 3(L − 1) − 2J − H  |  Grubler (F=1, H=0): 3L − 2J − 4 = 0",
          "Grashof's Law: s + l ≤ p + q",
          "Number of Instantaneous Centres (I-Centres): N = n(n − 1) / 2  (Aronhold-Kennedy Theorem: 3 I-centres एक सीधी रेखा में!)",
          "Coriolis Acceleration: a_c = 2 · ω · v",
          "Hooke's Joint (Universal Joint): Max Speed Ratio = 1 / cos α  |  Min = cos α"
        ],
        "trick": "<b>Single Slider Inversions ट्रिक — 'Cy-En, Cr-Wh, Co-Sl, Sl-Ha':</b> <b>Cy</b>linder=<b>En</b>gine | <b>Cr</b>ank=<b>Wh</b>itworth | <b>Co</b>nnecting Rod=<b>Sl</b>otted Lever | <b>Sl</b>ider=<b>Ha</b>nd Pump!",
        "examFacts": [
          "<b>Oldham's Coupling</b> दो <b>समानांतर लेकिन थोड़े हटे हुए (Parallel Offset)</b> शाफ़्टों को, और <b>Hooke's Joint (Universal Joint)</b> दो <b>प्रतिच्छेदी (Intersecting)</b> शाफ़्टों को जोड़ता है।",
          "<b>Pantograph</b> का उपयोग आकृति को बड़ा या छोटा (Enlarge/Reduce) करने में होता है (केवल Turning Pairs)।",
          "<b>Peaucellier Mechanism</b> और <b>Hart Mechanism</b> Exact Straight Line बनाने वाले मैकेनिज़्म हैं (Watt's Approximate है)।"
        ],
        "numericals": [
          {
            "q": "एक 6-लिंक Planar Mechanism में 7 Binary Joints और 0 Higher Pairs हैं। इसकी Degree of Freedom (F) और Instantaneous Centres (N) ज्ञात करें।",
            "given": "L = 6, J = 7, H = 0",
            "formula": "F = 3(L − 1) − 2J − H  ;  N = L(L − 1) / 2",
            "sol": "F = 3(6 − 1) − 2(7) − 0 = 15 − 14 = 1 (Constrained Mechanism).   N = 6 × 5 / 2 = 15 I-Centres",
            "ans": "F = 1 और N = 15 I-Centres"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Whitworth</b> और <b>Crank & Slotted Lever</b> में फिक्स लिंक उल्टा कर देते हैं — याद रखो: <b>Crank Fixed = Whitworth</b>, और <b>Connecting Rod Fixed = Crank & Slotted Lever</b>!",
          "<b>Trap 2:</b> <b>Davis Steering</b> में Sliding Pairs होते हैं (ज़्यादा घिसाव), जबकि <b>Ackermann</b> में केवल Turning Pairs होते हैं (इसीलिए कारों में Ackermann लगता है)!"
        ],
        "mcqs": [
          {
            "q": "Crank and Slotted Lever Quick Return Mechanism में किस लिंक को फिक्स किया जाता है?",
            "opts": [
              "Crank",
              "Connecting Rod",
              "Slider",
              "Cylinder"
            ],
            "ans": 1,
            "exp": "Single Slider Crank में Connecting Rod फिक्स करने पर Crank & Slotted Lever और Crank फिक्स करने पर Whitworth मिलता है।"
          },
          {
            "q": "Coriolis Component of Acceleration का परिमाण कितना होता है?",
            "opts": [
              "ω² r",
              "ω v",
              "2 ω v",
              "v² / r"
            ],
            "ans": 2,
            "exp": "जब कोई कण वेग v से घूमती हुई कड़ी (ω) पर खिसकता है, तो Coriolis त्वरण a_c = 2ωv उत्पन्न होता है।"
          },
          {
            "q": "दो प्रतिच्छेदी (Intersecting) शाफ़्टों को जोड़ने के लिए किस कपलिंग का उपयोग होता है?",
            "opts": [
              "Oldham's Coupling",
              "Hooke's (Universal) Joint",
              "Muff Coupling",
              "Flange Coupling"
            ],
            "ans": 1,
            "exp": "Intersecting Shafts = Hooke's Joint, और Parallel Offset Shafts = Oldham's Coupling।"
          }
        ],
        "story": "मशीन कई जुड़ी कड़ियों (Links) से बनती है। अगर सिर्फ़ 3 कड़ियाँ जोड़ो तो त्रिभुज (Structure) जाम हो जाएगा (DOF=0), लेकिन 4 कड़ियाँ जोड़ने पर <b>Four-Bar Mechanism</b> चलता है! <b>Grashof's Law</b> बस इतना कहता है: सबसे छोटी + सबसे बड़ी कड़ी ≤ बाकी दोनों का जोड़ हो, तभी कोई कड़ी पूरा 360° घूम पाएगी। अलग-अलग कड़ी को फिक्स करके ही इंजन, हैंडपंप और शेपर की क्विक-रिटर्न मशीन बनती है!",
        "estMin": 20,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (8-10 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "tom_cams_vibrations",
        "title": "Cams, Followers & Mechanical Vibrations (कैम व यांत्रिक कंपन)",
        "subtitle": "Cycloidal Cam (High Speed) • Resonance • Critical/Whirling Speed • Damping",
        "diagram": "joints_springs",
        "darkMeme": "💀 जब बाहरी प्रेशर की फ़्रीक्वेंसी आपकी अंदरूनी बर्दाश्त करने की फ़्रीक्वेंसी (Natural Frequency) से मैच कर जाए, तो सिस्टम में <b>Resonance (अनुनाद)</b> होकर पूरा पुल टूट जाता है — इसी वजह से एग्जाम से एक रात पहले दिमाग का Amplitude अनंत (∞) हो जाता है!",
        "reelHook": "🎯 High Speed Cams के लिए सबसे बेस्ट Follower Motion = CYCLOIDAL MOTION (क्योंकि इसमें Jerk शून्य/सीमित रहता है और झटका नहीं लगता)!",
        "def": "<b>Cam & Follower</b> (Higher Pair) घूर्णी गति को वांछित Reciprocating/Oscillating गति में बदलते हैं। <b>Vibration</b> किसी पिंड का अपनी माध्य स्थिति के इर्द-गिर्द दोलन है।",
        "points": [
          "<b>Cam Nomenclature:</b> <b>Base Circle</b> (सबसे छोटा वृत्त — Cam का आकार इसी से तय होता है), <b>Pitch Point</b> (जहाँ <b>Pressure Angle अधिकतम</b> होता है — मान < 30° होना चाहिए ताकि जाम न हो), <b>Prime Circle</b>।",
          "<b>Follower Motion:</b> Low Speed → Uniform Velocity; Medium Speed → <b>SHM / Parabolic</b>; <b>Very High Speed → Cycloidal Motion</b> (Zero sudden Jerk)।",
          "<b>Natural Frequency (ω_n):</b> <b>ω_n = √(k / m) = √(g / δ)</b> (जहाँ δ = Static Deflection)।",
          "<b>Damping Ratio (ζ = c / c_c):</b> <b>ζ < 1 (Underdamped — दोलन होते हैं)</b>, <b>ζ = 1 (Critically Damped — बिना दोलन के सबसे तेज़ शांत)</b>, <b>ζ > 1 (Overdamped — बहुत धीमा)</b>।",
          "<b>Resonance:</b> जब ω = ω_n हो, तो Amplitude बहुत अधिक (Undamped में ∞) हो जाता है।",
          "<b>Critical / Whirling Speed of Shaft (N_c):</b> वह गति जिस पर शाफ़्ट में भारी बंकन कंपन होता है — यह शाफ़्ट की Natural Transverse Frequency के बराबर होती है: <b>N_c = 30 / (π √(δ/g)) ≈ 30 / √δ</b> (लगभग)!"
        ],
        "examples": [
          "IC इंजन के Inlet व Exhaust Valves को ठीक समय पर खोलने-बंद करने के लिए <b>Camshaft</b> उपयोग होती है। कार के शॉक एब्जॉर्बर में <b>Damping</b> होती है ताकि गाड़ी उछलती न रहे।"
        ],
        "formulas": [
          "Natural Frequency: f_n = (1 / 2π) √(k / m) = (1 / 2π) √(g / δ) ≈ 0.4985 / √δ  (Hz)",
          "Critical Damping Coefficient: c_c = 2 √(k · m) = 2 m ω_n  |  Damping Ratio: ζ = c / c_c",
          "Damped Natural Frequency: ω_d = ω_n √(1 − ζ²)",
          "Logarithmic Decrement: δ_log = ln(x₁ / x₂) = (2π ζ) / √(1 − ζ²)",
          "Vibration Isolation (Transmissibility < 1): तभी संभव है जब <b>ω / ω_n > √2 (1.414)</b> हो!"
        ],
        "trick": "<b>Vibration Isolation का जादुई नंबर — '√2 (1.414)':</b> मशीन के नीचे रबर पैड (Isolator) तभी काम करेगा जब Frequency Ratio <b>(ω / ω_n) > √2</b> हो! (उससे कम पर वाइब्रेशन और बढ़ जाएगा!)",
        "examFacts": [
          "<b>Dunkerley's Method</b> का उपयोग कई लोड वाली शाफ़्ट की <b>Critical (Whirling) Speed</b> निकालने के लिए किया जाता है (1/f² = 1/f₁² + 1/f₂² + ... )।",
          "<b>Offset Follower</b> का उपयोग Cam द्वारा Follower पर लगने वाले <b>Side Thrust (Pressure Angle)</b> को कम करने के लिए किया जाता है।",
          "<b>Torsional Vibration</b> में <b>Node</b> वह बिंदु है जहाँ कंपन का आयाम (Amplitude) सदैव <b>शून्य</b> होता है।"
        ],
        "numericals": [],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Base Circle</b> और <b>Pitch Circle</b> में उलझ जाते हैं — याद रखो: Cam का आकार हमेशा <b>Base Circle</b> से तय होता है और अधिकतम Pressure Angle <b>Pitch Point</b> पर होता है!",
          "<b>Trap 2:</b> <b>Critically Damped (ζ = 1)</b> सिस्टम में कोई दोलन (Oscillation) नहीं होता — यह सबसे तेज़ी से शून्य स्थिति पर लौटता है!"
        ],
        "mcqs": [
          {
            "q": "बहुत उच्च गति (High Speed) के Cams के लिए सबसे उपयुक्त Follower Motion कौन-सा है?",
            "opts": [
              "Uniform Velocity",
              "SHM",
              "Parabolic",
              "Cycloidal Motion"
            ],
            "ans": 3,
            "exp": "Cycloidal Motion में Jerk सीमित व स्मूद रहता है (शुरू व अंत में कोई झटका नहीं), इसलिए High Speed Cams के लिए सर्वश्रेष्ठ है।"
          },
          {
            "q": "मशीन में Vibration Isolation प्रभावी होने के लिए Frequency Ratio (ω / ω_n) का मान कितना होना चाहिए?",
            "opts": [
              "< 1",
              "= 1",
              "> √2 (1.414)",
              "= 0.5"
            ],
            "ans": 2,
            "exp": "Transmissibility T < 1 केवल तभी होती है जब ω / ω_n > √2 हो।"
          },
          {
            "q": "Critically Damped System के लिए Damping Ratio (ζ) का मान कितना होता है?",
            "opts": [
              "0",
              "< 1",
              "1",
              "> 1"
            ],
            "ans": 2,
            "exp": "ζ < 1 (Underdamped), ζ = 1 (Critically Damped), ζ > 1 (Overdamped)।"
          }
        ],
        "story": "<b>Cam</b> एक अंडाकार घूमता हुआ पहिया है जो इंजन के वॉल्व को ठीक टाइम पर खोलता-बंद करता है (हाई स्पीड में झटका न लगे इसलिए Cycloidal Motion बेस्ट है)। और <b>Vibration</b> तब ख़तरनाक होता है जब बाहर के झटके की लय मशीन की अपनी प्राकृतिक लय (Natural Frequency) से मिल जाए — इसे <b>Resonance</b> कहते हैं, जिससे पूरा पुल या शाफ़्ट टूट सकता है!",
        "estMin": 20,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (8-10 Qs)",
        "formulaOnlyNote": "⚠️ इस टॉपिक से सीधे थ्योरी (Cycloidal Motion, Resonance, Isolation > √2, ζ=1) और फ़ॉर्मूले पूछे जाते हैं — लंबा गणित नहीं!"
      },
      {
        "id": "tom_flywheel_gov",
        "title": "Flywheel & Governors — Watt, Porter, Proell & Hartnell",
        "subtitle": "Turning Moment • Fluctuation of Energy • Sensitiveness • Hunting • Isochronism",
        "diagram": "flywheel_governor",
        "darkMeme": "💀 Isochronous Governor की Sensitiveness अनंत (∞) होती है, पर वो व्यावहारिक जीवन में बेकार (Hunting करने वाला) होता है — बिल्कुल उन लोगों की तरह जो हर छोटी बात पर Over-sensitive होकर पैनिक करने लगते हैं!",
        "reelHook": "⚡ Flywheel = एक चक्र के अंदर (Within Cycle) ऊर्जा का बैंक | Governor = बाहरी लोड बदलने पर ईंधन कंट्रोल करके Mean Speed स्थिर रखना! दोनों का अंतर हर साल पूछा जाता है!",
        "def": "<b>Flywheel</b> इंजन के एक ही चक्र के भीतर अतिरिक्त ऊर्जा संचित कर और कमी होने पर वापस देकर गति के उतार-चढ़ाव को सीमित करता है। <b>Governor</b> बाहरी लोड बदलने पर ईंधन/भाप की सप्लाई नियंत्रित कर औसत गति स्थिर रखता है।",
        "points": [
          "<b>Flywheel:</b> <b>ΔE = I · ω² · Cs</b>। 4-Stroke इंजन में 1-Cylinder की तुलना में Multi-Cylinder इंजन को <b>छोटा Flywheel</b> चाहिए क्योंकि Torque ज़्यादा एकसमान होता है।",
          "<b>Governors के प्रकार:</b><br/>• <b>Watt Governor:</b> सबसे सरल Pendulum प्रकार — केवल कम गति (60–80 RPM) पर प्रभावी (h = 895/N²)।<br/>• <b>Porter Governor:</b> स्लीव पर भारी Dead Weight (M) ⇒ उच्च गति पर काम करता है।<br/>• <b>Proell Governor:</b> बॉल को निचली कड़ी के विस्तार पर लगाया जाता है ⇒ Porter से कम गति पर ही काम करता है।<br/>• <b>Hartnell / Hartung:</b> Spring-Controlled Governor — आधुनिक उच्च गति इंजनों के लिए सर्वोत्तम।",
          "<b>Stability (स्थिरता):</b> प्रत्येक गति के लिए स्लीव की एक निश्चित स्थिति हो (बढ़ती स्पीड के साथ बॉल की त्रिज्या बढ़े)।",
          "<b>Isochronism (समकालिकता):</b> सभी स्लीव स्थितियों पर समान गति (N₁ = N₂) ⇒ <b>Sensitiveness = ∞</b> (व्यावहारिक नहीं)।",
          "<b>Hunting:</b> अत्यधिक संवेदनशीलता के कारण इंजन की स्पीड का लगातार ऊपर-नीचे झूलना।"
        ],
        "examples": [
          "Punching Press मशीन में भारी <b>Flywheel</b> लगता है क्योंकि पंचिंग के क्षण में अचानक बहुत ज़्यादा ऊर्जा चाहिए होती है, बाकी समय मोटर फ्लाईव्हील को चार्ज करती है।"
        ],
        "formulas": [
          "Max Fluctuation of Energy: ΔE = E_max − E_min = I · ω² · Cs = 2 · E_mean · Cs",
          "Coefficient of Fluctuation of Speed: Cs = (N_max − N_min) / N_mean  |  Steadiness = 1 / Cs",
          "Watt Governor Height: h = g / ω² = 895 / N² (m)  [द्रव्यमान m से स्वतंत्र!]",
          "Porter Governor (Equal Arms): N² = (895 / h) × [ (m + M) / m ]",
          "Sensitiveness of Governor = N_mean / (N_max − N_min)  [कुछ किताबों में उल्टा भी लिखते हैं, विकल्प ध्यान से देखें!]"
        ],
        "trick": "<b>Watt Governor का मज़ेदार तथ्य:</b> h = 895/N² में <b>बॉल का द्रव्यमान (m) गायब है!</b> यानी बॉल 1 kg की हो या 10 kg की, Watt Governor की ऊँचाई सिर्फ़ Speed (N) पर निर्भर करती है!",
        "examFacts": [
          "<b>Effort of Governor:</b> गति में 1% बदलाव के लिए स्लीव पर लगने वाला औसत बल। <b>Power of Governor:</b> Effort × Lift of Sleeve।",
          "<b>Proell Governor</b> में समान ऊँचाई और भार के लिए गति, Porter Governor से <b>कम</b> होती है।",
          "Punching Press में फ्लाईव्हील लगाने से मोटर की क्षमता (Size) काफी <b>कम</b> हो जाती है।"
        ],
        "numericals": [
          {
            "q": "एक Watt Governor 100 RPM पर घूम रहा है। इसकी ऊँचाई (h) सेंटीमीटर में ज्ञात करें।",
            "given": "N = 100 RPM",
            "formula": "h = 895 / N² (मीटर में)",
            "sol": "h = 895 / (100)² = 895 / 10000 = 0.0895 m = 8.95 cm",
            "ans": "8.95 cm (0.0895 m)"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र समझते हैं कि <b>Flywheel</b> इंजन की औसत गति (Mean Speed) नियंत्रित करता है — ग़लत! Mean Speed <b>Governor</b> नियंत्रित करता है, Flywheel केवल एक चक्र के अंदर की Fluctuation कम करता है।",
          "<b>Trap 2:</b> <b>Watt Governor</b> की ऊँचाई बॉल के वज़न (m) पर निर्भर <b>नहीं</b> करती!"
        ],
        "mcqs": [
          {
            "q": "Watt Governor की ऊँचाई (h) किस पर निर्भर करती है?",
            "opts": [
              "केवल बॉल के द्रव्यमान पर",
              "केवल घूर्णन गति (Speed N) पर",
              "बॉल के द्रव्यमान और गति दोनों पर",
              "स्लीव के भार पर"
            ],
            "ans": 1,
            "exp": "h = 895/N² केवल स्पीड N पर निर्भर करती है, बॉल के द्रव्यमान पर नहीं।"
          },
          {
            "q": "निम्न में से कौन-सा एक Spring-Controlled Governor है?",
            "opts": [
              "Watt",
              "Porter",
              "Proell",
              "Hartnell"
            ],
            "ans": 3,
            "exp": "Hartnell, Hartung और Pickering स्प्रिंग-नियंत्रित गवर्नर हैं।"
          },
          {
            "q": "जब कोई गवर्नर बहुत अधिक संवेदनशील (Too Sensitive) हो जाता है, तो कौन-सा दोष उत्पन्न होता है?",
            "opts": [
              "Isochronism",
              "Hunting (हंटिंग)",
              "Stability",
              "Creep"
            ],
            "ans": 1,
            "exp": "अत्यधिक संवेदनशीलता से स्पीड लगातार ऊपर-नीचे दोलन करने लगती है, जिसे Hunting कहते हैं।"
          }
        ],
        "story": "<b>Flywheel</b> और <b>Governor</b> में कभी कंफ्यूज़ मत होना: <b>Flywheel</b> एक 'बैंक खाते' जैसा है जो एक ही चक्कर के अंदर फालतू ऊर्जा जमा करता है और ज़रूरत पड़ने पर लौटाता है। <b>Governor</b> एक 'ड्राइवर के पैर' जैसा है जो चढ़ाई (लोड बढ़ने) पर पेट्रोल/भाप बढ़ा देता है और ढलान (लोड घटने) पर कम कर देता है ताकि औसत स्पीड स्थिर रहे!",
        "estMin": 20,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (8-10 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "tom_gears",
        "title": "Gears, Law of Gearing, Interference & Gear Trains (गियर)",
        "subtitle": "Involute vs Cycloidal • Module • Min Teeth (18) • Herringbone • Epicyclic",
        "diagram": "gears",
        "darkMeme": "💀 Interference तब होता है जब बड़े गियर का सिरा छोटे पिनियन के रूट को काट देता है — बिल्कुल ओवर-स्मार्ट रिश्तेदारों की तरह जो बिना बुलाए आपकी पर्सनल लाइफ़ के रूट में घुसकर सब खराब कर देते हैं! इलाज: कम से कम 18 दाँत (बाउंड्री) रखो!",
        "reelHook": "🔥 गियर शाफ़्ट ट्रिक — 'SHP - BI - WN': Spur/Helical = Parallel | Bevel = Intersecting | Worm/Spiral = Non-parallel Non-intersecting! और Herringbone = Zero Axial Thrust!",
        "def": "<b>Gear</b> एक Positive Drive है जो दांतों की मेशिंग द्वारा बिना फिसलन के निश्चित वेग अनुपात (Constant Velocity Ratio) पर पावर ट्रांसमिट करती है।",
        "points": [
          "<b>Law of Gearing:</b> दो दाँतों के संपर्क बिंदु पर उभयनिष्ठ अभिलंब (Common Normal) हमेशा <b>Pitch Point</b> से होकर गुज़रना चाहिए।",
          "<b>Involute vs Cycloidal Profile:</b><br/>• <b>Involute:</b> Pressure Angle (φ = 20° / 14.5°) हमेशा <b>Constant</b>, Center Distance थोड़ा बदलने पर भी Velocity Ratio नहीं बदलता, बनाना सस्ता, पर <b>Interference होता है</b>।<br/>• <b>Cycloidal:</b> <b>कोई Interference नहीं</b>, कम घिसाव, पर Pressure Angle बदलता है और Exact Center Distance चाहिए (घड़ियों में)।",
          "<b>Interference रोकने के उपाय:</b> 1) दाँतों की न्यूनतम संख्या रखें (<b>20° Full Depth = 18</b>, 20° Stub = 14, 14.5° = 32), 2) Pressure Angle बढ़ाएँ (14.5° → 20°), 3) Stub Teeth (छोटा Addendum) रखें, 4) Undercutting।",
          "<b>गियर के प्रकार:</b> <b>Spur</b> (Straight teeth, शोर ज़्यादा), <b>Helical</b> (झुके दाँत, शांत व High Speed, पर Axial Thrust आता है), <b>Herringbone / Double Helical</b> (<b>Axial Thrust = 0!</b>), <b>Bevel</b> (Intersecting), <b>Mitre Gear</b> (90° पर दो बराबर Bevel Gears), <b>Worm Gear</b> (अत्यधिक Speed Reduction, Self-locking)।",
          "<b>Gear Trains:</b> Simple (Idler गियर से Speed Ratio नहीं बदलता, केवल दिशा बदलती है!), Compound, <b>Reverted</b> (Co-axial Input & Output — घड़ी व लेथ Back Gear), <b>Epicyclic / Planetary</b> (कम जगह में बहुत उच्च Speed Ratio — ऑटोमोबाइल Differential)।"
        ],
        "examples": [
          "<b>Rack and Pinion</b> घूर्णी गति को रेखीय गति में बदलता है (कार की स्टीयरिंग व ड्रिल मशीन फीड) — Rack एक अनंत त्रिज्या वाला गियर है जिसके दाँत बिल्कुल सीधे होते हैं।"
        ],
        "formulas": [
          "Module: m = D / T (mm)  |  Circular Pitch: p_c = π · m  |  p_c × P_d = π",
          "Velocity Ratio: N₁ / N₂ = T₂ / T₁ = D₂ / D₁",
          "Center Distance (External): C = m(T₁ + T₂) / 2  |  (Internal): C = m(T₂ − T₁) / 2",
          "Standard 20° Full Depth: Addendum = 1m | Dedendum = 1.25m | Clearance = 0.25m | Working Depth = 2m",
          "Min Teeth on Pinion (Rack के साथ): T_min = 2 A_w / sin²φ  (20° पर 18)"
        ],
        "trick": "<b>दो पक्के एग्जाम तथ्य:</b> <b>Mitre Gear</b> = दो एक समान Bevel Gears जो ठीक <b>90°</b> पर लगे हों (VR = 1) | <b>Simple Gear Train</b> में बीच के <b>Idler Gears</b> स्पीड अनुपात को बिल्कुल नहीं बदलते!",
        "examFacts": [
          "दो गियर तभी सही मेश करेंगे जब उनका <b>Module (m)</b> और <b>Pressure Angle (φ)</b> बिल्कुल समान हो।",
          "<b>Contact Ratio</b> (संपर्क में दाँतों की औसत संख्या) हमेशा <b>1 से अधिक</b> (सामान्यतः 1.4 – 1.6) होनी चाहिए।",
          "<b>Lewis Equation</b> का उपयोग गियर के दाँत की <b>Beam Strength (Bending)</b> और <b>Buckingham Equation</b> का <b>Dynamic/Wear Load</b> निकालने में होता है।"
        ],
        "numericals": [
          {
            "q": "दो बाहरी मेशिंग Spur Gears के दाँत T₁ = 25 और T₂ = 75 हैं तथा Module m = 4 mm है। Center Distance (C) और यदि N₁ = 1200 RPM हो तो N₂ निकालें।",
            "given": "T₁ = 25, T₂ = 75, m = 4 mm, N₁ = 1200 RPM",
            "formula": "C = m(T₁ + T₂) / 2  ;  N₂ = N₁ × (T₁ / T₂)",
            "sol": "C = 4 × (25 + 75) / 2 = 4 × 50 = 200 mm.   N₂ = 1200 × (25 / 75) = 400 RPM",
            "ans": "C = 200 mm और N₂ = 400 RPM"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> <b>Cycloidal Gears</b> में Interference <b>कभी नहीं होता</b> — Interference केवल Involute Gears की समस्या है!",
          "<b>Trap 2:</b> <b>Simple Gear Train</b> में 5 Idler Gears लगा देने से भी Output RPM नहीं बदलता — केवल घूमने की दिशा (Odd Idlers = Same direction, Even = Opposite) बदलती है!"
        ],
        "mcqs": [
          {
            "q": "निम्न में से किस गियर में Interference की समस्या बिल्कुल नहीं होती?",
            "opts": [
              "Involute Gear",
              "Cycloidal Gear",
              "Stub Gear",
              "Helical Gear"
            ],
            "ans": 1,
            "exp": "Cycloidal Tooth Profile की ज्यामिति ऐसी होती है कि इसमें कभी Interference नहीं होता।"
          },
          {
            "q": "90° के कोण पर जुड़े दो समान आकार के Bevel Gears (Velocity Ratio = 1) को क्या कहते हैं?",
            "opts": [
              "Worm Gear",
              "Herringbone Gear",
              "Mitre Gear",
              "Spiral Gear"
            ],
            "ans": 2,
            "exp": "समान दाँतों वाले दो Bevel Gears जब 90° पर मेश करते हैं तो उन्हें Mitre Gears कहते हैं।"
          },
          {
            "q": "दो गियर के सही मेश होने के लिए कौन-से दो पैरामीटर अनिवार्य रूप से समान होने चाहिए?",
            "opts": [
              "व्यास और दाँत",
              "Module और Pressure Angle",
              "केवल चौड़ाई",
              "केवल RPM"
            ],
            "ans": 1,
            "exp": "सही मेशिंग के लिए दोनों गियर का Module (या Circular Pitch) और Pressure Angle (φ) समान होना अनिवार्य है।"
          }
        ],
        "story": "बेल्ट फिसल सकती है, लेकिन <b>Gears</b> दांतों में फँसकर 100% सटीक स्पीड देते हैं। <b>Involute</b> दाँतों का सबसे बड़ा फ़ायदा है कि सेंटर की दूरी थोड़ी हिल भी जाए तो स्पीड नहीं बिगड़ती। Helical गियर में साइड का धक्का (Axial Thrust) आता है, जिसे खत्म करने के लिए दो उल्टे हेलिकल जोड़कर <b>Herringbone Gear</b> बनाया जाता है!",
        "estMin": 20,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (8-10 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "tom_belts_clutches_brakes",
        "title": "Belts, Clutches, Brakes, Balancing & Gyroscope (बेल्ट, क्लच व संतुलन)",
        "subtitle": "Creep & Slip • Max Power (Tc=T/3) • Uniform Pressure vs Wear • Gyroscopic Couple",
        "diagram": "belt_clutch",
        "darkMeme": "💀 Belt Creep इसलिए होता है क्योंकि एक तरफ़ ज़्यादा टेंशन (Tight Side) और दूसरी तरफ़ कम टेंशन (Slack Side) से बेल्ट लगातार खिंचती-सिकुड़ती रहती है — बिल्कुल महीने की 1 तारीख़ (सैलरी) और 28 तारीख़ (खाली जेब) के बीच इंसान की हालत!",
        "reelHook": "🔥 Gyroscope का पक्का सवाल: जब हवाई जहाज़ (Propeller Clockwise फ्रंट से) बाईं (Left) ओर मुड़ता है, तो उसका Nose ऊपर उठता है और Tail नीचे झुकती है!",
        "def": "<b>Belt Drive</b> घर्षण द्वारा पावर ट्रांसमिट करती है। <b>Clutch</b> ड्राइविंग व ड्रिवेन शाफ़्ट को जोड़ता-अलग करता है। <b>Balancing</b> घूमते/आगे-पीछे चलते पुर्जों के असंतुलित जड़त्व बलों को समाप्त करती है।",
        "points": [
          "<b>Belt Drive:</b> Open Belt (समान दिशा), Crossed Belt (विपरीत दिशा, अधिक Angle of Contact θ)। <b>Crowning of Pulley</b> बेल्ट को पुली के बीच में टिकाए रखती है। <b>Creep</b> (इलास्टिक खिंचाव के कारण — कभी 0 नहीं हो सकता) vs <b>Slip</b> (कम घर्षण के कारण)।",
          "<b>V-Belt:</b> छोटी दूरी व उच्च पावर हेतु (μ_eff = μ / sin β; Groove Angle 32°–38°)।",
          "<b>Clutches:</b> <b>Single Plate</b> (कार, n = 2), <b>Multi-Plate</b> (बाइक, n = n₁ + n₂ − 1), <b>Cone Clutch</b> (Semi-cone angle 12.5°, कम अक्षीय बल में ज़्यादा टॉर्क), <b>Centrifugal Clutch</b> (स्कूटी — स्पीड बढ़ने पर ऑटो-एंगेज)।",
          "<b>Uniform Pressure vs Uniform Wear:</b> नए क्लच के लिए <b>Uniform Pressure</b>, और पुराने/व्यावहारिक क्लच के लिए <b>Uniform Wear Theory</b> (सुरक्षित, कम टॉर्क क्षमता देती है)।",
          "<b>Balancing:</b> Rotating Mass को 1 प्लेन में 1 मास से, और अलग-अलग प्लेन में कम से कम <b>2 Balancing Masses</b> से संतुलित करते हैं। Reciprocating Mass को केवल <b>आंशिक (Partially: 2/3 भाग)</b> ही संतुलित किया जा सकता है (Hammer Blow व Swaying Couple से बचने हेतु)।",
          "<b>Gyroscopic Couple:</b> <b>C = I · ω · ω_p</b> (जहाँ ω = Spin Speed, ω_p = Precession Speed)।"
        ],
        "examples": [
          "<b>Prony Brake & Rope Brake</b> Absorption Dynamometers हैं (सारी पावर ऊष्मा में नष्ट), जबकि <b>Epicyclic & Torsion Dynamometer</b> Transmission प्रकार के हैं।"
        ],
        "formulas": [
          "Belt Tension Ratio: T₁ / T₂ = e^(μ θ)  [V-Belt: e^(μ θ / sin β)]",
          "Power of Belt: P = (T₁ − T₂) · v  |  Max Power Condition: T_c = T_max / 3  ⇒  v = √(T_max / 3m)",
          "Single Plate Clutch Torque: T = n · μ · W · R_m  [n = 2; Wear R_m = (R₁+R₂)/2]",
          "Gyroscopic Couple: C = I · ω · ω_p  (N·m)"
        ],
        "trick": "<b>Clutch Theory ट्रिक — 'NP - OW':</b> <b>N</b>ew = Uniform <b>P</b>ressure | <b>O</b>ld = Uniform <b>W</b>ear! <br/><b>Self-Locking Brake:</b> जब ब्रेक लगाने के लिए आवश्यक बल (F) <b>शून्य या ऋणात्मक (≤ 0)</b> हो जाए!",
        "examFacts": [
          "Flat Belt की तुलना में <b>V-Belt</b> में Centrifugal Tension होने के बावजूद अधिक स्लिप-मुक्त पावर मिलती है क्योंकि बेल्ट ग्रूव के साइड में फँसती है (तली को नहीं छूती!)।",
          "<b>Ship (जहाज़) में Rolling</b> के दौरान कोई Gyroscopic Couple उत्पन्न <b>नहीं होता</b> (क्योंकि रोटर अक्ष और रोलिंग अक्ष समानांतर होते हैं!) — यह केवल Steering और Pitching में आता है!",
          "<b>Initial Tension (T₀)</b> बेल्ट में = (T₁ + T₂)/2 (Centrifugal सहित: (T₁ + T₂ + 2T_c)/2)।"
        ],
        "numericals": [
          {
            "q": "एक बेल्ट ड्राइव में Tight Side तनाव T₁ = 1800 N, Slack Side तनाव T₂ = 600 N और बेल्ट की चाल v = 20 m/s है। ट्रांसमिट की गई पावर निकालें।",
            "given": "T₁ = 1800 N, T₂ = 600 N, v = 20 m/s",
            "formula": "P = (T₁ − T₂) × v",
            "sol": "P = (1800 − 600) × 20 = 1200 × 20 = 24,000 W = 24 kW",
            "ans": "24 kW"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'जहाज़ के <b>Rolling</b> में Gyroscopic Effect' पर कोई दिशा टिक कर देते हैं — ग़लत! <b>Rolling में Gyroscopic Couple = ZERO</b> होता है!",
          "<b>Trap 2:</b> <b>Multi-Plate Clutch</b> में सक्रिय घर्षण सतहों की संख्या n = n₁ + n₂ नहीं, बल्कि <b>n = n₁ + n₂ − 1</b> होती है!"
        ],
        "mcqs": [
          {
            "q": "जहाज़ (Ship) की किस गति के दौरान Gyroscopic Effect शून्य होता है?",
            "opts": [
              "Steering",
              "Pitching",
              "Rolling",
              "तीनों में"
            ],
            "ans": 2,
            "exp": "Rolling में जहाज़ का अक्ष और रोटर का स्पिन अक्ष समानांतर (θ = 0°) रहते हैं, इसलिए कोई Gyroscopic Couple नहीं बनता।"
          },
          {
            "q": "बेल्ट ड्राइव में अधिकतम पावर ट्रांसमिशन के लिए Centrifugal Tension (T_c) कितना होना चाहिए?",
            "opts": [
              "T_max / 2",
              "T_max / 3",
              "T_max / 4",
              "2 T_max / 3"
            ],
            "ans": 1,
            "exp": "अधिकतम पावर के लिए T_c = T_max / 3 और T₁ = (2/3) T_max होता है।"
          },
          {
            "q": "दोपहिया वाहनों (Motorcycles) में किस प्रकार का क्लच उपयोग होता है?",
            "opts": [
              "Single Plate Dry Clutch",
              "Multi-Plate Wet Clutch",
              "Cone Clutch",
              "Dog Clutch"
            ],
            "ans": 1,
            "exp": "जगह कम होने के कारण बाइक में Multi-Plate Wet Clutch (तेल में डूबा हुआ) उपयोग किया जाता है।"
          }
        ],
        "story": "पुली के बीच में हल्का उभार (<b>Crowning</b>) इसलिए दिया जाता है ताकि चलती बेल्ट अपने आप बीच में टिकी रहे। <b>Clutch</b> इंजन और पहियों के बीच का स्विच है (नए क्लच पर Uniform Pressure और घिसने के बाद Uniform Wear)। और घूमते पहिये की दिशा मोड़ने पर जो अनोखा पलटने वाला बल लगता है, वही <b>Gyroscopic Couple</b> है!",
        "estMin": 20,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (8-10 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier2",
    "priorityBadge": "⚡ Tier 2 • Rank Booster (8-10 Qs)"
  },
  {
    "id": "dom",
    "name": "Design of Machine Elements — DOM (मशीन अभिकल्पन)",
    "icon": "🔩",
    "category": "tech",
    "weight": "Medium-High (7–10 Marks)",
    "topics": [
      {
        "id": "dom_failure_fatigue",
        "title": "Theories of Failure, Stress Concentration & Fatigue (विफलता सिद्धांत)",
        "subtitle": "Rankine, Tresca, Von-Mises • S-N Curve • Endurance Limit • Goodman & Soderberg",
        "diagram": "mohr_circle",
        "darkMeme": "💀 Fatigue Failure में धातु अपनी Yield Strength से बहुत कम लोड पर भी टूट जाती है क्योंकि लोड बार-बार (Cyclic) लगता है — बिल्कुल छोटी-छोटी रोज़ की किचकिच से इंसान के टूटने जैसा! एक बड़ा झटका सह लेते हैं, पर रोज़ का थोड़ा-थोड़ा Stress तोड़ देता है!",
        "reelHook": "🔥 3 Theories रट लो, 2 नंबर पक्के: Rankine = Brittle (Square) | Tresca = Ductile सबसे Safe (Hexagon) | Von-Mises = Ductile सबसे Accurate (Ellipse)!",
        "def": "जब किसी मशीन पुर्जे पर एक साथ कई प्रतिबल लगें, तो उसकी सुरक्षित सीमा तय करने हेतु <b>Theories of Failure</b> उपयोग होती हैं। बार-बार बदलने वाले (Cyclic) लोड के कारण समय से पहले टूटना <b>Fatigue Failure</b> कहलाता है।",
        "points": [
          "<b>1. Max Principal Stress Theory (Rankine):</b> केवल <b>Brittle Materials (Cast Iron)</b> हेतु। 2D ग्राफ़ = <b>Square</b>।",
          "<b>2. Max Shear Stress Theory (Guest / Tresca):</b> <b>Ductile Materials</b> के लिए सबसे सुरक्षित (Conservative)। 2D ग्राफ़ = <b>Hexagon</b> (τ_y = 0.5 σ_y)।",
          "<b>3. Max Distortion Energy Theory (Von-Mises / Hencky):</b> <b>Ductile Materials</b> के लिए <b>सबसे सटीक (Most Accurate)</b>। 2D ग्राफ़ = <b>Ellipse</b> (τ_y = 0.577 σ_y)।",
          "<b>4. Max Principal Strain (St. Venant)</b> व <b>5. Total Strain Energy (Haigh / Beltrami)</b>।",
          "<b>Stress Concentration (K_t):</b> अचानक आकार बदलने (छेद, खाँचा, तीखा कोना) पर प्रतिबल का बढ़ना। चौड़ी प्लेट में गोल छेद के लिए <b>K_t = 3</b>, और दीर्घवृत्ताकार छेद के लिए <b>K_t = 1 + 2(a/b)</b>। बचाव: Fillets, Under-cutting, Relief Holes।",
          "<b>Fatigue & S-N Curve:</b> <b>Endurance Limit (σ_e)</b> = वह प्रतिबल जिस पर Ferrous धातु <b>10⁶ चक्रों (अनंत)</b> तक नहीं टूटती (≈ 0.5 σ_u)। Aluminium जैसी Non-Ferrous धातुओं में स्पष्ट Endurance Limit नहीं होती।",
          "<b>Soderberg vs Goodman vs Gerber:</b> <b>Soderberg</b> (σ_y उपयोग — सबसे सुरक्षित/Conservative), <b>Goodman</b> (σ_u उपयोग — Brittle व Ductile दोनों), <b>Gerber</b> (Parabolic — सबसे सटीक पर कम सुरक्षित)।"
        ],
        "examples": [
          "हवाई जहाज़ की खिड़कियाँ चौकोर न बनाकर <b>गोल (Rounded Corners)</b> बनाई जाती हैं ताकि कोनों पर Stress Concentration से दरार (Fatigue Crack) न पड़े!"
        ],
        "formulas": [
          "Tresca (Pure Shear): τ_y = 0.5 · σ_y  |  Von-Mises (Pure Shear): τ_y = 0.577 · σ_y",
          "Stress Concentration Factor: K_t = σ_max / σ_nominal  (Circular hole: K_t = 3)",
          "Notch Sensitivity: q = (K_f − 1) / (K_t − 1)  (मान 0 से 1 के बीच)",
          "Soderberg Line: (σ_m / σ_y) + (σ_a / σ_e) = 1 / FOS  |  Goodman: σ_y की जगह σ_u"
        ],
        "trick": "<b>Hydrostatic Pressure का ट्रैप:</b> Hydrostatic Loading (σ₁ = σ₂ = σ₃) में <b>Tresca</b> और <b>Von-Mises</b> के अनुसार धातु <b>कभी Yield (विफल) नहीं होती</b>!",
        "examFacts": [
          "<b>Shot Peening</b> (सतह पर छोटी गोलियों की बौछार) सतह पर Compressive Residual Stress डालकर <b>Fatigue Life (Endurance Limit) बढ़ा देती है</b>!",
          "सतह जितनी चिकनी (Mirror Finish) होगी, Endurance Limit उतनी अधिक होगी।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'सबसे सुरक्षित (Conservative)' और 'सबसे सटीक (Most Accurate)' में कंफ्यूज़ होते हैं: Ductile के लिए <b>Tresca = सबसे सुरक्षित</b>, <b>Von-Mises = सबसे सटीक</b>!",
          "<b>Trap 2:</b> <b>Soderberg</b> ही एकमात्र सीधी रेखा है जो <b>Yield Strength (σ_y)</b> से जुड़ती है — Goodman व Gerber दोनों Ultimate Strength (σ_u) से जुड़ते हैं!"
        ],
        "table": {
          "headers": [
            "सिद्धांत (Theory)",
            "पदार्थ (Material)",
            "2D ग्राफ़",
            "Pure Shear में τ_y"
          ],
          "rows": [
            [
              "Rankine (Max Principal)",
              "Brittle (Cast Iron)",
              "Square",
              "1.0 σ_y"
            ],
            [
              "Guest / Tresca (Max Shear)",
              "Ductile (Most Safe)",
              "Hexagon",
              "0.50 σ_y"
            ],
            [
              "Von-Mises (Distortion Energy)",
              "Ductile (Most Accurate)",
              "Ellipse",
              "0.577 σ_y"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "Distortion Energy Theory (Von-Mises) के अनुसार Pure Shear में Yield Strength (τ_y) कितनी होती है?",
            "opts": [
              "0.50 σ_y",
              "0.577 σ_y",
              "0.707 σ_y",
              "1.0 σ_y"
            ],
            "ans": 1,
            "exp": "Von-Mises के अनुसार τ_y = σ_y / √3 = 0.577 σ_y (जबकि Tresca में 0.50 σ_y)।"
          },
          {
            "q": "एक चौड़ी प्लेट के केंद्र में छोटे वृत्ताकार छेद (Circular Hole) के कारण Stress Concentration Factor (K_t) कितना होता है?",
            "opts": [
              "1",
              "2",
              "3",
              "4"
            ],
            "ans": 2,
            "exp": "K_t = 1 + 2(a/b); वृत्त के लिए a = b ⇒ K_t = 1 + 2 = 3।"
          },
          {
            "q": "Shot Peening प्रक्रिया का उपयोग धातु के किस गुण को बढ़ाने के लिए किया जाता है?",
            "opts": [
              "Ductility",
              "Fatigue Strength (Endurance Limit)",
              "Thermal Conductivity",
              "Machinability"
            ],
            "ans": 1,
            "exp": "Shot Peening सतह पर Compressive Residual Stress बनाकर Fatigue Crack शुरू होने से रोकती है।"
          }
        ],
        "story": "काँच या Cast Iron (Brittle) सीधा खिंचाव से टूटता है (<b>Rankine</b>), जबकि लोहा/स्टील (Ductile) अंदर के Shear से फेल होता है (<b>Tresca</b> सबसे सुरक्षित, <b>Von-Mises</b> सबसे सटीक)। और तार को बार-बार आगे-पीछे मोड़ने पर वह कम ताकत में ही टूट जाता है — इसी को <b>Fatigue Failure</b> कहते हैं। कोनों को गोल (Fillet) बनाने और <b>Shot Peening</b> से यह खतरा घटता है!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (6-8 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "dom_joints_keys_couplings",
        "title": "Riveted, Welded, Bolted, Cotter/Knuckle Joints, Keys & Couplings",
        "subtitle": "Unwin's Formula • Fillet Weld (0.707s) • Uniform Strength Bolt • Woodruff Key",
        "diagram": "joints_springs",
        "darkMeme": "💀 Knuckle Joint सिर्फ़ Tension (खिंचाव) झेल सकता है, थोड़ा-सा Compression आते ही मुड़ जाता है — और Sunk Key को शाफ़्ट से कमज़ोर बनाया जाता है ताकि ओवरलोड होने पर बलिदान (Safety Fuse की तरह) पहले Key दे, महँगी शाफ़्ट बच जाए!",
        "reelHook": "🎯 Direct Exam Points: Unwin's Formula d = 6√t | Fillet Weld Throat = 0.707 s | Caulking & Fullering = बॉयलर रिवेट को Leak-Proof बनाने हेतु!",
        "def": "मशीन के भागों को जोड़ने हेतु <b>Permanent Joints</b> (Riveted, Welded) और <b>Temporary Joints</b> (Bolted, Cotter, Knuckle, Keys, Couplings) उपयोग किए जाते हैं।",
        "points": [
          "<b>Riveted Joints:</b> Lap (प्लेटें ऊपर-नीचे) व Butt (आमने-सामने + Cover Plate)। 3 विफलताएँ: Tearing, Shearing, Crushing। <b>Caulking & Fullering</b> से जोड़ को Leak-Proof बनाया जाता है।",
          "<b>Welded Joints:</b> <b>Butt Weld</b> Tension/Compression में और <b>Fillet Weld</b> न्यूनतम काट <b>Throat (t = 0.707·s)</b> पर Shear में डिज़ाइन होता है।",
          "<b>Bolted Joints:</b> <b>Bolt of Uniform Strength</b> (शैंक को पतला या बीच से खोखला करना) का उपयोग <b>Shock / Impact Load</b> झेलने की ऊर्जा क्षमता बढ़ाने के लिए होता है।",
          "<b>Cotter vs Knuckle Joint:</b> <b>Cotter Joint</b> अक्षीय <b>Tension और Compression दोनों</b> झेलता है (Taper 1:24 से 1:30); <b>Knuckle Joint</b> केवल <b>Tension</b> झेलता है (थोड़ा कोणीय घुमाव संभव)।",
          "<b>Keys (चाबी):</b> शाफ़्ट व हब का सापेक्ष घूर्णन रोकती है (Shear व Crushing झेलती है)। <b>Sunk Key:</b> w = d/4, t = d/6। <b>Woodruff Key</b> (अर्धचंद्राकार — Tapered Shafts व ऑटोमोबाइल में)। <b>Feather Key</b> (अक्षीय सरकने की आज़ादी देती है)।",
          "<b>Couplings:</b> <b>Rigid</b> (Muff/Sleeve, Flange Coupling — Co-axial Shafts) और <b>Flexible</b> (Bushed-Pin Flange, Oldham's, Universal Joint)।"
        ],
        "examples": [
          "कनेक्टिंग रॉड के Big-End बोल्ट <b>Bolts of Uniform Strength</b> बनाए जाते हैं ताकि इंजन के झटकों (Shock Loads) में न टूटें।"
        ],
        "formulas": [
          "Unwin's Formula (Rivet Dia): d = 6 · √t  (mm, जब t > 8 mm हो)",
          "Tearing Efficiency: η_t = (p − d) / p  |  Overall Efficiency = Min(P_t, P_s, P_c) / P_solid",
          "Fillet Weld Throat Thickness: t = 0.707 · s  |  Parallel Fillet Strength: P = 0.707 · s · l · τ",
          "Square Key (Shear & Crushing बराबर होने पर): σ_c = 2 · τ"
        ],
        "trick": "<b>3 चाबियों (Keys) की स्मार्ट ट्रिक:</b> <b>Sunk Key</b> = जनरल (w=d/4, t=d/6) | <b>Woodruff</b> = अर्धचंद्राकार (Auto/Tapered) | <b>Feather Key</b> = जो गियर को शाफ़्ट पर आगे-पीछे सरकने दे!",
        "examFacts": [
          "<b>Lozenge (Diamond) Riveted Joint</b> सबसे अधिक दक्षता (Highest Efficiency) वाला रिवेट जोड़ है जो पुलों (Bridges) में उपयोग होता है।",
          "<b>Protected Flange Coupling</b> में बोल्ट के सिरों को फ्लैंज के उभार से ढक दिया जाता है ताकि ऑपरेटर के कपड़े न फँसें।",
          "एक Key को हमेशा शाफ़्ट की तुलना में थोड़े <b>नरम/कमज़ोर पदार्थ</b> का बनाया जाता है ताकि ओवरलोड पर Key टूट जाए और महँगा गियर/शाफ़्ट सुरक्षित रहे।"
        ],
        "numericals": [],
        "traps": [
          "<b>Trap 1:</b> छात्र समझते हैं कि <b>Bolt of Uniform Strength</b> की Static Strength ज़्यादा होती है — ग़लत! यह मुख्यतः <b>Shock / Impact Energy Absorption</b> बढ़ाता है!",
          "<b>Trap 2:</b> <b>Knuckle Joint</b> को Compression में उपयोग नहीं किया जा सकता (केवल Tension हेतु)!"
        ],
        "mcqs": [
          {
            "q": "बॉयलर के Riveted Joints को भाप-रोधी (Leak-Proof) बनाने के लिए किस प्रक्रिया का उपयोग किया जाता है?",
            "opts": [
              "Knurling",
              "Caulking और Fullering",
              "Peening",
              "Honing"
            ],
            "ans": 1,
            "exp": "Caulking और Fullering द्वारा प्लेटों के किनारों को दबाकर जोड़ को पूरी तरह Leak-Proof बनाया जाता है।"
          },
          {
            "q": "Tapered Shafts और ऑटोमोबाइल में किस अर्धचंद्राकार (Semicircular) Key का उपयोग होता है?",
            "opts": [
              "Gib-Head Key",
              "Sunk Key",
              "Woodruff Key",
              "Saddle Key"
            ],
            "ans": 2,
            "exp": "Woodruff Key अर्धचंद्राकार डिस्क जैसी होती है जो Tapered Shaft में खुद को आसानी से एडजस्ट कर लेती है।"
          },
          {
            "q": "Fillet Weld की विफलता सामान्यतः किस तल पर और किस प्रतिबल से होती है?",
            "opts": [
              "Leg पर Tension से",
              "Throat (0.707 s) पर Shear से",
              "Root पर Compression से",
              "Bending से"
            ],
            "ans": 1,
            "exp": "Fillet Weld का न्यूनतम क्षेत्रफल 45° पर Throat (t = 0.707 s) होता है और यह Shear में फेल होता है।"
          }
        ],
        "story": "बॉयलर की प्लेटें <b>Rivets</b> से जुड़ती हैं और किनारों को हथौड़े से दबाकर (<b>Caulking/Fullering</b>) लीक-प्रूफ़ बनाते हैं। <b>Fillet Weld</b> हमेशा अपने सबसे पतले गले (Throat = 0.707s) पर टूटती है। <b>Knuckle Joint</b> सिर्फ़ खिंचाव (जैसे ट्रैक्टर-ट्रॉली) के लिए है, जबकि <b>Cotter Joint</b> खिंचाव-दबाव दोनों झेलता है। और <b>Key</b> शाफ़्ट का फ्यूज़ है — ओवरलोड पर खुद टूटकर महँगी शाफ़्ट बचा लेती है!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (6-8 Qs)",
        "formulaOnlyNote": "⚠️ यहाँ Unwin's Formula (d = 6√t) और Fillet Throat (0.707 s) सीधे MCQ में पूछे जाते हैं — भारी डिज़ाइन न्यूमेरिकल नहीं आता!"
      },
      {
        "id": "dom_springs",
        "title": "Helical & Leaf Springs (हेलिकल व पत्ती स्प्रिंग)",
        "subtitle": "Spring Index (C) • Wahl Factor (K) • Cutting Springs • Series/Parallel • Nipping",
        "diagram": "joints_springs",
        "darkMeme": "💀 Helical Spring को बीच से 2 टुकड़ों में काट दो तो वह कमज़ोर नहीं होती, बल्कि हर टुकड़े की Stiffness दोगुनी (2k) हो जाती है! मतलब टूटने के बाद भी इंसान पहले से दोगुना सख़्त (Stiff) बन जाता है!",
        "reelHook": "🔥 Spring का सबसे ज़्यादा रिपीट होने वाला सवाल: 1) Close-Coiled तार में मुख्य प्रतिबल = Torsional Shear | 2) काटकर n बराबर टुकड़े करो ⇒ हर टुकड़े की स्टिफ़नेस = n·k!",
        "def": "<b>Spring</b> एक लचीला मशीन अवयव है जो झटके की ऊर्जा (Strain Energy) सोखता है। Close-Coiled Helical Spring में तार मुख्य रूप से <b>Torsional Shear Stress</b> और Leaf Spring में पत्तियाँ <b>Bending Stress</b> झेलती हैं।",
        "points": [
          "<b>Spring Index (C = D / d):</b> कॉइल का औसत व्यास (D) ÷ तार का व्यास (d)। मानक सीमा: <b>4 से 12</b> (C < 4 पर बनाना कठिन, C > 12 पर बकलिंग का खतरा)।",
          "<b>Wahl Stress Factor (K):</b> Direct Shear + Curvature Stress दोनों का संयुक्त कारक: K = (4C−1)/(4C−4) + 0.615/C।",
          "<b>Close-Coiled vs Open-Coiled:</b> Close-Coiled (Helix Angle < 10°) में केवल <b>Torsion</b>; Open-Coiled (Helix Angle > 10°) में <b>Torsion + Bending दोनों</b>।",
          "<b>Leaf Spring (Semi-Elliptic):</b> यह <b>Beam of Uniform Strength</b> की तरह काम करती है। <b>Nipping</b> (पत्तियों के बीच शुरुआती गैप रखकर बोल्ट कसना) से सभी पत्तियों पर प्रतिबल समान (Equalize) हो जाता है।"
        ],
        "examples": [
          "बाइक का सस्पेंशन <b>Close-Coiled Helical Spring</b> और ट्रक/बस की कमानी <b>Multi-Leaf Spring</b> होती है।"
        ],
        "formulas": [
          "Max Shear Stress: τ = K · (8 W D) / (π d³) = K · (8 W C) / (π d²)",
          "Deflection: δ = (8 W D³ n) / (G d⁴) = (8 W C³ n) / (G d)",
          "Stiffness (Spring Rate): k = W / δ = (G d⁴) / (8 D³ n)  ⇒  <b>k ∝ 1 / n</b>",
          "Series Springs: 1/k_eq = 1/k₁ + 1/k₂  |  Parallel Springs: k_eq = k₁ + k₂"
        ],
        "trick": "<b>Spring को काटकर Parallel जोड़ने की 2-सेकंड ट्रिक:</b> यदि k स्टिफ़नेस वाली स्प्रिंग को <b>m बराबर टुकड़ों</b> में काटकर सभी को <b>Parallel</b> जोड़ दें, तो नई स्टिफ़नेस सीधे <b>m² · k</b> हो जाएगी! (जैसे 2 टुकड़े + Parallel = 2²k = <b>4k</b>!)",
        "examFacts": [
          "यदि किसी स्प्रिंग के तार का व्यास d दोगुना (2d) कर दिया जाए (बाकी सब समान), तो उसकी Stiffness <b>16 गुना (2⁴)</b> बढ़ जाती है!",
          "<b>Concentric (Nested) Springs</b> में दोनों स्प्रिंग की हेलिक्स दिशा <b>विपरीत (Opposite Hand)</b> रखी जाती है ताकि वे आपस में फँसें (Lock) नहीं।"
        ],
        "numericals": [
          {
            "q": "एक Helical Spring की Stiffness k = 30 N/mm है। इसे 2 बराबर भागों में काटकर दोनों को Parallel में जोड़ा गया। परिणामी Stiffness ज्ञात करें।",
            "given": "k = 30 N/mm, m = 2 बराबर टुकड़े",
            "formula": "प्रत्येक टुकड़ा = m·k ;  Parallel में कुल k_eq = m² · k",
            "sol": "प्रत्येक टुकड़ा = 2 × 30 = 60 N/mm.  Parallel में k_eq = 60 + 60 = 120 N/mm (अर्थात् 2² × 30 = 120)",
            "ans": "120 N/mm"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र स्प्रिंग के Series/Parallel को Electrical Resistors जैसा मान लेते हैं — ग़लत! स्प्रिंग में <b>Parallel = k₁ + k₂</b> (बढ़ती है) और <b>Series = k₁k₂/(k₁+k₂)</b> (घटती है)!",
          "<b>Trap 2:</b> <b>Leaf Spring</b> में मुख्य प्रतिबल Shear नहीं, बल्कि <b>Bending Stress</b> होता है!"
        ],
        "mcqs": [
          {
            "q": "Leaf Spring में 'Nipping' क्यों की जाती है?",
            "opts": [
              "वज़न कम करने के लिए",
              "सभी पत्तियों में प्रतिबल समान (Equalize Stress) करने के लिए",
              "घर्षण बढ़ाने के लिए",
              "जंग रोकने के लिए"
            ],
            "ans": 1,
            "exp": "Nipping में Master Leaf पर शुरुआती Compressive Stress डालकर सभी पत्तियों पर अंतिम Bending Stress समान किया जाता है।"
          },
          {
            "q": "Close-Coiled Helical Spring का Spring Index (C) क्या होता है?",
            "opts": [
              "d / D",
              "D / d",
              "D × d",
              "L / d"
            ],
            "ans": 1,
            "exp": "Spring Index C = Mean Coil Diameter (D) / Wire Diameter (d) (सामान्यतः 4 से 12)।"
          },
          {
            "q": "दो समान स्प्रिंग (प्रत्येक k) को Series में जोड़ने पर तुल्य Stiffness कितनी होगी?",
            "opts": [
              "2k",
              "k",
              "k / 2",
              "4k"
            ],
            "ans": 2,
            "exp": "Series में 1/k_eq = 1/k + 1/k = 2/k ⇒ k_eq = k/2।"
          }
        ],
        "story": "बाइक के शॉकर में लगी <b>Helical Spring</b> को दबाने पर उसके तार पर असल में मरोड़ (<b>Torsional Shear</b>) लगता है। मज़ेदार बात: स्प्रिंग को बीच से आधा काट दो तो वह और कड़क (2× Stiff) हो जाती है! और ट्रक की <b>Leaf Spring</b> में पत्तियों के बीच शुरुआती गैप रखकर बोल्ट कसना (<b>Nipping</b>) सभी पत्तियों पर बराबर लोड बाँटता है।",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (6-8 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "dom_bearings",
        "title": "Journal & Rolling Contact Bearings (जर्नल व रोलिंग बेयरिंग्स)",
        "subtitle": "Hydrodynamic Lubrication • Sommerfeld No. • Ball vs Roller • L10 Bearing Life",
        "diagram": "bearings",
        "darkMeme": "💀 Ball Bearing पर लोड आधा कर दो तो उसकी लाइफ 8 गुना बढ़ जाती है, और लोड दोगुना कर दो तो लाइफ 1/8 रह जाती है — यानी Overthinking (लोड) आधा करते ही तुम्हारी ज़िंदगी की शांति 8 गुना बढ़ जाएगी!",
        "reelHook": "🎯 100% Fixed Numerical Trick: Ball Bearing के लिए Exponent k = 3 और Roller Bearing के लिए k = 10/3 (3.33)! Rating Life L₁₀ मतलब 90% बेयरिंग सुरक्षित!",
        "def": "<b>Bearing</b> घूमने वाली शाफ़्ट को सहारा देती है और घर्षण कम करती है। मुख्यतः दो प्रकार हैं: <b>Sliding Contact (Journal)</b> और <b>Rolling Contact (Anti-friction: Ball & Roller)</b>।",
        "points": [
          "<b>Hydrodynamic Journal Bearing:</b> शाफ़्ट के घूमने से अपने आप तेल की दाब फिल्म (Wedge Action) बन जाती है — बाहरी पंप की ज़रूरत नहीं। Power Plant के <b>Steam Turbines व Generators</b> में यही उपयोग होती है।",
          "<b>Hydrostatic Bearing:</b> बाहरी पंप द्वारा दबाव से तेल भेजा जाता है — शून्य स्पीड पर भी जीरो घर्षण।",
          "<b>Rolling Contact (Anti-Friction) Bearing:</b> <b>Ball Bearing</b> (Point Contact — हल्का लोड, उच्च स्पीड, k = 3) और <b>Roller Bearing</b> (Line Contact — भारी लोड, k = 10/3)।",
          "<b>Thrust Bearing:</b> शाफ़्ट के अक्ष के समानांतर <b>Axial Load</b> सहने हेतु। <b>Tapered Roller Bearing:</b> भारी Radial और Axial दोनों लोड एक साथ झेलती है।",
          "<b>Rating Life (L₁₀):</b> वह जीवनकाल जिसे किसी बैच के <b>90% बेयरिंग</b> बिना थकान (Spalling/Pitting) के पूरा कर लेते हैं (अर्थात् केवल 10% फेल)। <b>Median Life (L₅₀) = 5 × L₁₀</b>।"
        ],
        "examples": [
          "<b>Babbitt Metal</b> (Tin/Lead alloy) Journal Bearing की लाइनिंग में उपयोग होता है क्योंकि इसकी <b>Embeddability</b> (धूल के कणों को सोखकर शाफ़्ट को खरोंच से बचाना) शानदार होती है।"
        ],
        "formulas": [
          "Bearing Life: L₁₀ = (C / P)^k  (Million Revolutions)  [Ball: k = 3  |  Roller: k = 10/3]",
          "Life in Hours: L_h = (L₁₀ × 10⁶) / (60 · N)",
          "Sommerfeld Number: S = (r / c)² · (μ N / p)  [Dimensionless]",
          "Petroff's Equation (Lightly Loaded Concentric Journal): f = 2π² · (r / c) · (μ N / p)"
        ],
        "trick": "<b>L₁₀ और L₅₀ का रिश्ता:</b> <b>L₁₀ = 90% Reliability</b> (10% fail) और <b>Average/Median Life L₅₀ = 5 × L₁₀</b>! <br/>और Ball Bearing में लोड आधा ⇒ लाइफ <b>2³ = 8 गुना</b>!",
        "examFacts": [
          "<b>McKee's Curve (f vs ZN/p):</b> बाएँ हिस्से में Boundary/Thin Film Lubrication और दाएँ (सीधी रेखा) हिस्से में <b>Hydrodynamic (Thick Film) Lubrication</b> होता है।",
          "<b>Bearing Modulus (K):</b> वह न्यूनतम ZN/p मान जिस पर घर्षण न्यूनतम होता है — सुरक्षित संचालन के लिए <b>ZN/p ≥ 3K</b> रखा जाता है।",
          "<b>Self-Aligning Ball Bearing</b> शाफ़्ट के हल्के Misalignment (झुकाव) को आसानी से सह लेती है।"
        ],
        "numericals": [
          {
            "q": "एक Ball Bearing की Dynamic Load Capacity C = 30 kN है और उस पर Equivalent Load P = 10 kN कार्य कर रहा है। इसकी Rating Life (L₁₀) निकालें।",
            "given": "C = 30 kN, P = 10 kN, Ball Bearing ⇒ k = 3",
            "formula": "L₁₀ = (C / P)³ Million Revolutions",
            "sol": "L₁₀ = (30 / 10)³ = 3³ = 27 Million Revolutions",
            "ans": "27 Million Revolutions"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>L₁₀</b> को 10% Reliability मान लेते हैं — ग़लत! L₁₀ का अर्थ 10% Failure अर्थात् <b>90% Reliability</b> है!",
          "<b>Trap 2:</b> <b>Anti-Friction Bearing</b> का अर्थ Journal Bearing नहीं, बल्कि <b>Rolling Contact (Ball/Roller) Bearing</b> होता है (कम Starting Friction के कारण)!"
        ],
        "mcqs": [
          {
            "q": "Rolling Contact Bearings की Rating Life (L₁₀) का अर्थ कितने प्रतिशत बेयरिंग का सुरक्षित चलना है?",
            "opts": [
              "10%",
              "50%",
              "90%",
              "99%"
            ],
            "ans": 2,
            "exp": "L₁₀ वह जीवनकाल है जिसे समूह के 90% बेयरिंग बिना विफलता (केवल 10% फेल) के पार कर लेते हैं।"
          },
          {
            "q": "Steam Turbine के भारी और तेज़ घूमने वाले रोटर में किस प्रकार का बेयरिंग उपयोग किया जाता है?",
            "opts": [
              "Ball Bearing",
              "Needle Bearing",
              "Hydrodynamic Journal Bearing",
              "Thrust Ball Bearing"
            ],
            "ans": 2,
            "exp": "उच्च गति व भारी लोड पर तेल की फिल्म वाली Hydrodynamic Journal Bearing का जीवनकाल लगभग अनंत होता है।"
          },
          {
            "q": "Roller Bearing के लिए Load-Life समीकरण में घातांक (k) का मान कितना होता है?",
            "opts": [
              "2",
              "3",
              "10/3 (3.33)",
              "4"
            ],
            "ans": 2,
            "exp": "Ball Bearing (Point Contact) के लिए k = 3, और Roller Bearing (Line Contact) के लिए k = 10/3 होता है।"
          }
        ],
        "story": "सीधे लोहे से लोहा रगड़ेगा तो घिसकर जल जाएगा — इसलिए बीच में <b>Bearing</b> लगती है। पंखे व बाइक में गोलियों वाली <b>Ball Bearing</b> (लोड आधा करो तो लाइफ 8 गुना!) और भारी स्टीम टरबाइन में तेल की चिकनी परत पर तैरने वाली <b>Hydrodynamic Journal Bearing</b> लगती है जिसमें घर्षण लगभग नगण्य रहता है!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Rank Booster (6-8 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier2",
    "priorityBadge": "⚡ Tier 2 • Rank Booster (6-8 Qs)"
  },
  {
    "id": "eng_mechanics",
    "name": "Engineering Mechanics (इंजीनियरिंग यांत्रिकी)",
    "icon": "⚖️",
    "category": "tech",
    "weight": "Medium (5–7 Marks)",
    "topics": [
      {
        "id": "em_statics_trusses",
        "title": "Laws of Forces, Equilibrium, Lami's Theorem & Trusses (बल व ट्रस)",
        "subtitle": "Parallelogram Law • Varignon's Theorem • Couple • Perfect Truss (m = 2j − 3)",
        "diagram": "columns",
        "darkMeme": "💀 Perfect Truss का नियम है m = 2j − 3 — अगर एक भी Member कम हुआ (Deficient Truss) तो पूरा पुल गिर जाएगा! बिल्कुल तैयारी की तरह, अगर एक भी ज़रूरी Subject छोड़ दिया तो Cutoff के पास जाकर बैलेंस बिगड़ जाता है!",
        "reelHook": "🔥 3 सीधे 1-लाइनर: Lami's Theorem = ठीक 3 Coplanar Concurrent Forces | Couple = Resultant Force Zero (केवल Pure Rotation) | Perfect Truss = m = 2j − 3!",
        "def": "<b>Statics</b> विश्राम अवस्था में स्थित पिंडों पर लगने वाले बलों के संतुलन का अध्ययन है। 2D संतुलन के 3 समीकरण हैं: <b>ΣF_x = 0, ΣF_y = 0, ΣM = 0</b>।",
        "points": [
          "<b>Parallelogram Law of Forces:</b> दो बलों P व Q (कोण θ) का परिणामी <b>R = √(P² + Q² + 2PQ cos θ)</b>। (θ=0° पर Max R = P+Q; θ=180° पर Min R = |P−Q|; θ=90° पर R = √(P²+Q²))।",
          "<b>Lami's Theorem:</b> यदि एक ही बिंदु पर लगने वाले <b>3 समतलीय बल (Coplanar Concurrent)</b> संतुलन में हों, तो प्रत्येक बल अपने विपरीत कोण के sin के समानुपाती होता है।",
          "<b>Varignon's Theorem (Principle of Moments):</b> किसी बिंदु के परितः अनेक बलों के आघूर्णों का योग उनके परिणामी बल के आघूर्ण के बराबर होता है।",
          "<b>Couple (बल-युग्म):</b> दो बराबर, समानांतर व विपरीत बल (दूरी d) — कुल बल <b>F = 0</b>, Moment M = F·d (Free Vector, केवल Pure Rotation करता है; इसे किसी एकल बल से संतुलित नहीं किया जा सकता!)।",
          "<b>Trusses (कैंची ढाँचा):</b> <b>Perfect Truss: m = 2j − 3</b> (j = joints, m = members)। <b>Deficient: m < 2j − 3</b> (गिर जाएगा)। <b>Redundant: m > 2j − 3</b>। Truss के सदस्य केवल Axial Tension या Compression झेलते हैं (Zero Bending)।"
        ],
        "examples": [
          "रेलवे के लोहे के पुल और छत के शेड <b>Perfect Triangular Truss</b> से बनाए जाते हैं क्योंकि त्रिभुज सबसे मज़बूत ज्यामितीय आकृति है।"
        ],
        "formulas": [
          "Resultant of 2 Forces: R = √(P² + Q² + 2 P Q cos θ)  |  tan α = (Q sin θ) / (P + Q cos θ)",
          "Lami's Theorem: P / sin α = Q / sin β = R / sin γ",
          "Perfect Plane Truss: m = 2j − 3  (Space 3D Truss: m = 3j − 6)",
          "Two Equal Forces (P = Q) at angle θ: R = 2 P cos(θ / 2)  [θ = 120° पर R = P!]"
        ],
        "trick": "<b>दो बराबर बलों का जादुई कोण — 120°:</b> यदि दो बराबर बल P और P के बीच का कोण <b>120°</b> हो, तो उनका परिणामी भी ठीक <b>P के बराबर (R = P)</b> होता है! (एग्ज़ाम में बिना पेन उठाए सीधे टिक करो!)",
        "examFacts": [
          "<b>Principle of Transmissibility</b> केवल <b>Rigid Bodies (दृढ़ पिंडों)</b> के बाहरी प्रभावों के लिए लागू होता है (Deformable पिंडों के अंदरूनी प्रतिबलों के लिए नहीं)।",
          "यदि किसी Truss के किसी अनलोडेड Joint पर 3 सदस्य मिलें और उनमें से 2 एक सीधी रेखा में हों, तो तीसरे सदस्य में बल हमेशा <b>शून्य (Zero-Force Member)</b> होता है।"
        ],
        "numericals": [],
        "traps": [
          "<b>Trap 1:</b> <b>Couple</b> को कभी भी किसी एकल बल (Single Force) से संतुलित नहीं किया जा सकता — इसे संतुलित करने के लिए बराबर व विपरीत <b>Couple</b> ही चाहिए!",
          "<b>Trap 2:</b> <b>Method of Sections</b> का उपयोग तब करते हैं जब ट्रस के किसी <b>एक या दो विशेष सदस्यों</b> में बल निकालना हो (Method of Joints पूरे ट्रस के लिए)!"
        ],
        "mcqs": [
          {
            "q": "दो बराबर बलों (प्रत्येक P) के बीच कितना कोण होने पर उनका परिणामी भी P के बराबर होगा?",
            "opts": [
              "60°",
              "90°",
              "120°",
              "180°"
            ],
            "ans": 2,
            "exp": "R = 2P cos(θ/2) = P ⇒ cos(θ/2) = 1/2 ⇒ θ/2 = 60° ⇒ θ = 120°।"
          },
          {
            "q": "एक समतल (2D) Perfect Truss में सदस्यों की संख्या (m) और जोड़ों की संख्या (j) का संबंध क्या है?",
            "opts": [
              "m = 2j − 3",
              "m = 3j − 6",
              "m = 2j + 3",
              "m = j − 2"
            ],
            "ans": 0,
            "exp": "2D Perfect Truss के लिए m = 2j − 3 और 3D Space Truss के लिए m = 3j − 6 होता है।"
          },
          {
            "q": "एक बल-युग्म (Couple) उत्पन्न करता है —",
            "opts": [
              "केवल रेखीय गति (Translation)",
              "केवल शुद्ध घूर्णन (Pure Rotation)",
              "दोनों",
              "कोई गति नहीं"
            ],
            "ans": 1,
            "exp": "Couple के दोनों बलों का योग शून्य होता है, इसलिए यह केवल शुद्ध घूर्णन (Pure Rotation) उत्पन्न करता है।"
          }
        ],
        "story": "अगर 3 लोग एक रस्सी के गांठ को 3 दिशाओं से खींचें और गांठ न हिले, तो हर बल अपने सामने वाले कोण के sin के अनुपात में होता है — यही <b>Lami's Theorem</b> है। और पुलों के लोहे के त्रिकोणीय ढाँचे को <b>Truss</b> कहते हैं — इसके हर डंडे में सिर्फ़ सीधा खिंचाव या दबाव होता है (मोड़ नहीं), और परफ़ेक्ट ट्रस के लिए <b>m = 2j − 3</b> होना चाहिए!",
        "estMin": 16,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Basics (4-5 Qs)",
        "formulaOnlyNote": "⚠️ Lami's Theorem, Perfect Truss (m=2j−3) और 120° बराबर बल का नियम सीधे ऑब्जेक्टिव में आता है — कोई लंबा गणित नहीं!"
      },
      {
        "id": "em_friction_machines",
        "title": "Friction & Simple Lifting Machines (घर्षण व सरल भारोत्तोलक मशीनें)",
        "subtitle": "Coulomb Laws • Angle of Repose • MA, VR, Efficiency • Self-Locking (<50%)",
        "diagram": "joints_springs",
        "darkMeme": "💀 Self-Locking Machine (जैसे Screw Jack) की Efficiency हमेशा 50% से कम होती है — मतलब अगर सिस्टम को सुरक्षित (Self-Locking) रखना है तो आधी से ज़्यादा एनर्जी घर्षण में कुर्बान करनी ही पड़ेगी! Life में Safety और Speed एक साथ नहीं मिलती!",
        "reelHook": "🚨 Exam Trap: Dry Friction कभी भी 'संपर्क के क्षेत्रफल (Area of Contact)' पर निर्भर नहीं करता — चौड़ा टायर हो या पतला, घर्षण केवल μ और Normal Reaction (N) पर निर्भर है!",
        "def": "<b>Friction</b> संपर्क में रखी दो सतहों के बीच सापेक्ष गति का विरोध करने वाला बल है। <b>Simple Lifting Machine</b> वह युक्ति है जो कम प्रयास (Effort P) लगाकर भारी भार (Load W) उठाती है।",
        "points": [
          "<b>Coulomb's Laws of Dry Friction:</b> 1) F हमेशा गति के विपरीत दिशा में लगता है, 2) Limiting Friction <b>F = μ · N</b>, 3) यह <b>Area of Contact से स्वतंत्र</b> होता है, 4) <b>Static Friction > Kinetic/Dynamic > Rolling Friction</b>।",
          "<b>Angle of Friction (φ):</b> tan φ = μ। <b>Angle of Repose (α):</b> नत तल का वह अधिकतम कोण जिस पर वस्तु अपने आप फिसलना शुरू करे — सदैव <b>α = φ</b>!",
          "<b>Lifting Machines शब्दावली:</b><br/>• <b>Mechanical Advantage (MA) = W / P</b><br/>• <b>Velocity Ratio (VR) = Effort की दूरी / Load की दूरी</b> (घर्षण से स्वतंत्र!)<br/>• <b>Efficiency (η) = MA / VR</b> (Ideal Machine में η = 100%, MA = VR)।",
          "<b>Reversible vs Self-Locking Machine:</b> यदि Effort हटाने पर लोड अपने आप नीचे गिर जाए तो <b>Reversible (η ≥ 50%)</b>; यदि लोड वहीं रुका रहे तो <b>Self-Locking / Non-Reversible (η < 50%)</b>।",
          "<b>Law of Machine:</b> <b>P = m·W + C</b> (जहाँ C = Friction Effort)। <b>Max MA = 1/m</b> और <b>Max Efficiency = 1 / (m · VR)</b>।"
        ],
        "examples": [
          "कार का टायर बदलते समय उपयोग होने वाला <b>Screw Jack</b> हमेशा <b>Self-Locking (η < 50%)</b> बनाया जाता है ताकि हाथ हटाते ही कार नीचे न गिर जाए!"
        ],
        "formulas": [
          "Limiting Friction: F_max = μ · N  |  μ = tan φ = tan(Angle of Repose)",
          "Efficiency of Lifting Machine: η = MA / VR = (W / P) / VR",
          "Law of Machine: P = m · W + C  |  Max Efficiency: η_max = 1 / (m · VR)",
          "Max Efficiency of Screw Jack: η_max = (1 − sin φ) / (1 + sin φ)",
          "VR of Simple Screw Jack = (2 π R) / p  |  VR of Simple Wheel & Axle = D / d"
        ],
        "trick": "<b>Reversible बनाम Self-Locking की 50% सीमा:</b> <b>η ≥ 50%</b> = Reversible (लोड गिर जाएगा) | <b>η < 50%</b> = <b>Self-Locking</b> (सुरक्षित रुका रहेगा)!",
        "examFacts": [
          "<b>Velocity Ratio (VR)</b> मशीन की ज्यामिति पर निर्भर करता है — घर्षण बदलने से <b>VR कभी नहीं बदलता</b>, केवल MA और Efficiency बदलते हैं!",
          "किसी क्षैतिज सतह पर वस्तु को धकेलने (Push) की तुलना में <b>खींचना (Pull) आसान</b> होता है क्योंकि खींचने से Normal Reaction (N) घटता है, जिससे घर्षण कम हो जाता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'संपर्क क्षेत्रफल दोगुना करने पर घर्षण बल क्या होगा?' में 'दोगुना' टिक करते हैं — ग़लत! सही उत्तर: <b>कोई बदलाव नहीं (Unchanged)</b>!",
          "<b>Trap 2:</b> घर्षण बढ़ने से <b>Velocity Ratio (VR) पर कोई असर नहीं पड़ता</b> — केवल MA और Efficiency घटती है!"
        ],
        "table": {
          "headers": [
            "मशीन प्रकार",
            "Condition (दक्षता η)",
            "Effort हटाने पर लोड"
          ],
          "rows": [
            [
              "Ideal Machine",
              "η = 100% (MA = VR)",
              "कोई घर्षण नहीं"
            ],
            [
              "Reversible Machine",
              "η ≥ 50%",
              "लोड अपने आप नीचे उतरता है"
            ],
            [
              "Self-Locking Machine",
              "η < 50% (जैसे Screw Jack)",
              "लोड वहीं अटका (Safe) रहता है"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "सूखे घर्षण का बल (Force of Dry Friction) निम्न में से किस पर निर्भर नहीं करता?",
            "opts": [
              "Normal Reaction (N)",
              "सतह के खुरदरेपन (μ)",
              "संपर्क सतह के क्षेत्रफल (Area of Contact)",
              "पदार्थ की प्रकृति"
            ],
            "ans": 2,
            "exp": "Coulomb के नियम के अनुसार घर्षण बल F = μN केवल μ और N पर निर्भर करता है, Area of Contact से स्वतंत्र होता है।"
          },
          {
            "q": "एक Self-Locking Lifting Machine की दक्षता (Efficiency) हमेशा कितनी होती है?",
            "opts": [
              "50% से अधिक",
              "50% से कम (< 50%)",
              "ठीक 75%",
              "100%"
            ],
            "ans": 1,
            "exp": "Self-Locking (Non-Reversible) मशीन के लिए दक्षता सदैव 50% से कम होती है।"
          },
          {
            "q": "नत तल पर Angle of Repose (α) किसके बराबर होता है?",
            "opts": [
              "90° − φ",
              "Angle of Friction (φ)",
              "2φ",
              "tan φ"
            ],
            "ans": 1,
            "exp": "जब नत तल का कोण α = φ (Angle of Friction) होता है, तो वस्तु ठीक फिसलने की स्थिति में आ जाती है।"
          }
        ],
        "story": "रफ़ ज़मीन पर भारी संदूक खिसकाने में जो रुकावट है वही <b>Friction</b> है — कमाल की बात यह है कि यह संदूक के तले के क्षेत्रफल (Area) पर निर्भर नहीं करता! और कार उठाने वाला <b>Screw Jack</b> जानबूझकर 50% से कम दक्षता (<b>Self-Locking</b>) का बनाया जाता है ताकि हाथ छोड़ते ही कार वापस नीचे न गिर जाए!",
        "estMin": 16,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Basics (4-5 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "em_centroid_moi_dynamics",
        "title": "Centroid, Moment of Inertia & Dynamics (केंद्रक, MOI व गति)",
        "subtitle": "Parallel & Perpendicular Axis • Standard MOI • Projectile (45°) • Collision (e)",
        "diagram": "sfd_bmd",
        "darkMeme": "💀 किसी पिंड के Centre of Gravity (CG) से गुजरने वाले अक्ष के परितः Moment of Inertia हमेशा MINIMUM होता है — यानी जब तक तुम अपने असली केंद्र (Core Focus) पर टिके रहोगे, ज़िंदगी घुमाना सबसे आसान होगा!",
        "reelHook": "🎯 एक ही बार में सारे MOI हर (Denominator) रट लो: Rectangle = 12 (Base 3) | Triangle = 36 (Base 12) | Circle = 64 (Polar 32)! और Projectile Max Range = 45°!",
        "def": "<b>Centroid</b> समतल आकृति का ज्यामितीय केंद्र है और <b>Moment of Inertia (I)</b> घूर्णन/बंकन के प्रति जड़त्व का माप है। <b>Dynamics</b> बलों के प्रभाव में गतिशील पिंडों का अध्ययन है।",
        "points": [
          "<b>Parallel Axis Theorem:</b> <b>I_AB = I_G + A·h²</b> (हमेशा CG से गुजरने वाले अक्ष के परितः I न्यूनतम होता है)।",
          "<b>Perpendicular Axis Theorem:</b> <b>I_zz = I_xx + I_yy</b> (केवल 2D समतल लैमिना के लिए)।",
          "<b>Standard Centroids (आधार से):</b> Triangle = <b>h/3</b>, Semicircle = <b>4r/(3π)</b>, Solid Cone = <b>h/4</b>, Hollow Cone = <b>h/3</b>, Solid Hemisphere = <b>3r/8</b>, Hollow Hemisphere = <b>r/2</b>।",
          "<b>Projectile Motion:</b> पथ <b>Parabolic</b> होता है। अधिकतम क्षैतिज परास (Max Range) <b>θ = 45°</b> पर (R_max = u²/g)। उच्चतम बिंदु पर ऊर्ध्वाधर वेग 0 और क्षैतिज वेग u cos θ (न्यूनतम वेग) होता है।",
          "<b>Collision & Coefficient of Restitution (e):</b> <b>e = (v₂ − v₁)/(u₁ − u₂)</b>। Perfectly Elastic: <b>e = 1</b> (KE व Momentum दोनों संरक्षित); Perfectly Plastic/Inelastic: <b>e = 0</b> (केवल Momentum संरक्षित, KE में हानि)।",
          "<b>D'Alembert's Principle:</b> F − m·a = 0 (गतिकी की समस्या को स्थैतिकी में बदलना)।"
        ],
        "examples": [
          "दो प्रक्षेपण कोण <b>θ और (90° − θ)</b> (जैसे 30° और 60°) पर समान वेग से पत्थर फेंकने पर <b>समान क्षैतिज दूरी (Same Range)</b> प्राप्त होती है!"
        ],
        "formulas": [
          "Rectangle: I_G = bd³/12, I_base = bd³/3  |  Triangle: I_G = bh³/36, I_base = bh³/12",
          "Circle: I_G = πd⁴/64, Polar J = πd⁴/32  |  Radius of Gyration: k = √(I / A)",
          "Projectile: Time of Flight T = (2u sin θ)/g | Max Height H = (u² sin²θ)/(2g) | Range R = (u² sin 2θ)/g",
          "Work-Energy Theorem: Net Work = ΔKE = ½ m(v² − u²)  |  Impulse = F · Δt = m(v − u)"
        ],
        "trick": "<b>3D Centroid रटने की देसी ट्रिक — 'Cone 4, Hemi 3/8':</b> Solid Cone = <b>h/4</b> (Hollow = h/3) | Solid Hemisphere = <b>3r/8</b> (Hollow = r/2) | Semicircle = <b>4r/3π</b>!",
        "examFacts": [
          "समान त्रिज्या (r) वाले <b>Solid Sphere (2/5 mr²)</b>, <b>Solid Cylinder (1/2 mr²)</b> और <b>Hollow Ring (mr²)</b> को ढलान पर लुढ़काने पर <b>Solid Sphere सबसे पहले नीचे पहुँचेगा</b> (क्योंकि इसका I सबसे कम है)!",
          "<b>Impulse</b> और <b>Momentum</b> दोनों की इकाई समान (N·s या kg·m/s) होती है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Solid Cone (h/4)</b> और <b>Triangle (h/3)</b> का Centroid आपस में मिला देते हैं — 2D Triangle = h/3, 3D Solid Cone = <b>h/4</b>!",
          "<b>Trap 2:</b> Inelastic Collision में <b>Linear Momentum हमेशा संरक्षित रहता है</b>, केवल Kinetic Energy नष्ट होती है!"
        ],
        "table": {
          "headers": [
            "आकृति (2D / 3D)",
            "Centroid (आधार से)",
            "Moment of Inertia (Centroidal)"
          ],
          "rows": [
            [
              "Rectangle (b × d)",
              "d / 2",
              "b d³ / 12"
            ],
            [
              "Triangle (b × h)",
              "h / 3",
              "b h³ / 36"
            ],
            [
              "Circle (Dia d)",
              "Center (d/2)",
              "π d⁴ / 64  (Polar = πd⁴/32)"
            ],
            [
              "Semicircle (Rad r)",
              "4r / (3π)",
              "0.11 r⁴"
            ],
            [
              "Solid Cone / Hemisphere",
              "h/4  |  3r/8",
              "Mass MOI: (3/10)mr² | (2/5)mr²"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "एक ठोस शंकु (Solid Cone, ऊँचाई h) का गुरुत्व केंद्र (CG) उसके आधार से कितनी ऊँचाई पर होता है?",
            "opts": [
              "h / 2",
              "h / 3",
              "h / 4",
              "3h / 8"
            ],
            "ans": 2,
            "exp": "Solid Cone का CG आधार से h/4 पर और Hollow Cone का h/3 पर होता है।"
          },
          {
            "q": "प्रक्षेप्य गति (Projectile Motion) में अधिकतम क्षैतिज दूरी (Max Range) किस कोण पर प्राप्त होती है?",
            "opts": [
              "30°",
              "45°",
              "60°",
              "90°"
            ],
            "ans": 1,
            "exp": "R = (u² sin 2θ)/g अधिकतम तब होगा जब sin 2θ = 1 ⇒ 2θ = 90° ⇒ θ = 45°।"
          },
          {
            "q": "किसी नत तल पर एक साथ लुढ़काए जाने पर Solid Sphere, Solid Cylinder और Hollow Ring में से सबसे पहले नीचे कौन पहुँचेगा?",
            "opts": [
              "Hollow Ring",
              "Solid Cylinder",
              "Solid Sphere",
              "तीनों एक साथ"
            ],
            "ans": 2,
            "exp": "Solid Sphere का Mass Moment of Inertia (2/5 mr²) सबसे कम होने के कारण इसका रेखीय त्वरण सबसे अधिक होता है।"
          }
        ],
        "story": "किसी आकृति को एक पिन की नोक पर जिस बिंदु पर बैलेंस किया जा सके वही <b>Centroid</b> है। घूमने का विरोध <b>Moment of Inertia (I)</b> है — गोला (Solid Sphere) सबसे कम विरोध करता है इसलिए ढलान पर सबसे पहले नीचे पहुँचता है। और भाला/पत्थर सबसे दूर फेंकने का जादुई कोण हमेशा <b>45°</b> होता है!",
        "estMin": 16,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Basics (4-5 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      }
    ],
    "tier": "tier3",
    "priorityBadge": "✅ Tier 3 • Basics (4-5 Qs)"
  },
  {
    "id": "ic_rac_ht",
    "name": "IC Engines, Compressors, RAC & Heat Transfer (आईसी इंजन, प्रशीतन व ऊष्मा)",
    "icon": "❄️",
    "category": "tech",
    "weight": "Very High (10–14 Marks)",
    "topics": [
      {
        "id": "ic_4stroke_knocking",
        "title": "IC Engines — 2-Stroke/4-Stroke, Knocking, Octane & Cetane",
        "subtitle": "SI vs CI Engine • Detonation • Ignition Delay • Morse & Willan's Test",
        "diagram": "ic_engine",
        "darkMeme": "💀 Petrol (SI) में जो चीज़ Knocking रोकती है, वही Diesel (CI) में Knocking बढ़ा देती है — बिल्कुल दो अलग मिज़ाज के लोगों जैसा, एक को आपकी ज़्यादा केयर पसंद है और दूसरे को वही चीज़ ओवर-पज़ेसिव लगती है!",
        "reelHook": "🔥 100% Fixed Question: Petrol Engine = Quantity Governing (Throttle Valve) | Diesel Engine = Quality Governing (Fuel Injector) | Stoichiometric A/F Ratio ≈ 14.7 : 1!",
        "def": "<b>Internal Combustion (IC) Engine</b> में ईंधन का दहन सिलेंडर के अंदर होता है। <b>SI Engine (Petrol)</b> स्पार्क प्लग व <b>Otto Cycle</b> पर, तथा <b>CI Engine (Diesel)</b> उच्च संपीड़न दाब व <b>Diesel/Dual Cycle</b> पर कार्य करता है।",
        "points": [
          "<b>4-Stroke Engine:</b> 4 पिस्टन स्ट्रोक्स = <b>2 क्रैंक चक्कर (720°)</b> में 1 पावर स्ट्रोक। Poppet Valves (Camshaft द्वारा, क्रैंक की आधी गति N/2 पर चलते हैं!), उच्च Thermal Efficiency।",
          "<b>2-Stroke Engine:</b> 2 स्ट्रोक्स = <b>1 क्रैंक चक्कर (360°)</b> में 1 पावर स्ट्रोक। Valves की जगह <b>Ports</b> (Inlet, Transfer, Exhaust) व <b>Scavenging</b> (ताज़ी हवा से धुआँ निकालना); हल्का फ्लाईव्हील, पर तेल व ईंधन की खपत अधिक।",
          "<b>Knocking in SI (Petrol — End Charge Auto-ignition):</b> रोकने के उपाय — Compression Ratio <b>घटाएँ</b>, <b>High Octane Fuel (TEL)</b>, Spark Plug केंद्र में, Engine Speed बढ़ाएँ, Inlet Temp कम रखें।",
          "<b>Knocking in CI (Diesel — Long Ignition Delay):</b> रोकने के उपाय — Compression Ratio <b>बढ़ाएँ</b>, <b>High Cetane Fuel</b>, Supercharging करें, Intake Air गरम करें।",
          "<b>ईंधन रेटिंग:</b> <b>Octane Number (Petrol)</b> = Iso-octane (100) + n-Heptane (0)। <b>Cetane Number (Diesel)</b> = n-Cetane (100) + α-methylnaphthalene (0)।",
          "<b>Friction Power (FP) परीक्षण:</b> <b>Morse Test</b> (केवल Multi-Cylinder Engines — SI/CI दोनों), <b>Willan's Line Method</b> (केवल CI / Diesel Engines), Motoring Test।"
        ],
        "examples": [
          "बाइक में 4-स्ट्रोक SI इंजन (r = 8–10), और ट्रक/बड़े जेनरेटर में Turbocharged 4-स्ट्रोक CI इंजन (r = 16–20) लगता है।"
        ],
        "formulas": [
          "Indicated Power: IP = (P_mi · L · A · N · k) / (60 × n)  [4-Stroke: n = 2 ; 2-Stroke: n = 1]",
          "Brake Power: BP = (2 π N T) / 60  |  Friction Power: FP = IP − BP",
          "Mechanical Efficiency: η_mech = BP / IP  |  Thermal Efficiency: η_bth = BP / (m_f × CV)",
          "Volumetric Efficiency: η_vol = Actual Air Sucked / Swept Volume  (Supercharging से > 100% हो सकती है!)"
        ],
        "trick": "<b>SI बनाम CI Knocking की उल्टी ट्रिक:</b> Petrol में <b>High Octane + Low r + Fast Speed</b> = No Knock! Diesel में ठीक उल्टा → <b>High Cetane + High r + Hot Air</b> = No Knock! <br/><b>Governing:</b> SI = Quan<b>t</b>ity (<b>T</b>hrottle), CI = Qua<b>l</b>ity (Fue<b>l</b>)!",
        "examFacts": [
          "4-Stroke इंजन में <b>Camshaft की गति</b> हमेशा <b>Crankshaft की आधी (N/2)</b> होती है।",
          "<b>Carburetor</b> केवल Petrol (SI) इंजन में हवा-पेट्रोल मिलाने हेतु लगता है; Diesel (CI) में <b>Fuel Injector</b> केवल शुद्ध हवा के संपीड़न के बाद डीजल छिड़कता है।",
          "<b>Supercharging / Turbocharging</b> से Petrol इंजन में Knocking का खतरा <b>बढ़ता है</b>, जबकि Diesel इंजन में Knocking <b>घटती है</b>!"
        ],
        "numericals": [
          {
            "q": "एक 4-सिलेंडर इंजन की Indicated Power (IP) = 60 kW और Friction Power (FP) = 12 kW है। Brake Power और Mechanical Efficiency ज्ञात करें।",
            "given": "IP = 60 kW, FP = 12 kW",
            "formula": "BP = IP − FP  ;  η_mech = (BP / IP) × 100",
            "sol": "BP = 60 − 12 = 48 kW.   η_mech = (48 / 60) × 100 = 80%",
            "ans": "BP = 48 kW और η_mech = 80%"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Willan's Line Method</b> को Petrol इंजन पर लगा देते हैं — ग़लत! यह केवल <b>Diesel (CI) Engine</b> के लिए है, और <b>Morse Test</b> केवल Multi-Cylinder के लिए!",
          "<b>Trap 2:</b> <b>2-Stroke</b> इंजन में 4-Stroke की तुलना में दोगुने पावर स्ट्रोक होते हैं, लेकिन व्यावहारिक पावर दोगुनी नहीं (~1.6–1.7 गुना) होती क्योंकि Scavenging लॉस होता है।"
        ],
        "table": {
          "headers": [
            "गुण (Parameter)",
            "SI Engine (Petrol)",
            "CI Engine (Diesel)"
          ],
          "rows": [
            [
              "Cycle & Compression Ratio",
              "Otto Cycle (r = 6 – 10)",
              "Diesel/Dual (r = 14 – 22)"
            ],
            [
              "Fuel Quality Rating",
              "Octane No. (85 – 95)",
              "Cetane No. (45 – 55)"
            ],
            [
              "Governing Method",
              "Quantity (Throttle Valve)",
              "Quality (Fuel Injection)"
            ],
            [
              "Supercharging का असर",
              "Knocking बढ़ती है",
              "Knocking घटती है (बेहतरीन!)"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "4-Stroke IC इंजन में Camshaft की गति, Crankshaft की गति (N) की कितनी होती है?",
            "opts": [
              "2N",
              "N",
              "N / 2",
              "N / 4"
            ],
            "ans": 2,
            "exp": "प्रत्येक 2 क्रैंक चक्कर (720°) में एक वॉल्व केवल 1 बार खुलता है, इसलिए Camshaft = N/2।"
          },
          {
            "q": "Willan's Line Method का उपयोग किस प्रकार के इंजन की Friction Power ज्ञात करने में होता है?",
            "opts": [
              "केवल Petrol (SI) Engine",
              "केवल Diesel (CI) Engine",
              "Gas Turbine",
              "Steam Engine"
            ],
            "ans": 1,
            "exp": "Willan's Line Method (Fuel Consumption vs BP ग्राफ़) केवल CI (Diesel) इंजन के लिए मान्य है।"
          },
          {
            "q": "Diesel इंजन में Knocking कम करने के लिए कौन-सा उपाय सबसे प्रभावी है?",
            "opts": [
              "Compression Ratio घटाना",
              "High Cetane ईंधन व Supercharging",
              "Intake Air को बहुत ठंडा करना",
              "Octane Number बढ़ाना"
            ],
            "ans": 1,
            "exp": "High Cetane Fuel व Supercharging से Ignition Delay कम होता है, जिससे डीजल Knocking रुकती है।"
          }
        ],
        "story": "4-स्ट्रोक इंजन बस 4 सांसें लेता है: 1) हवा-ईंधन अंदर खींचा (Suction), 2) ज़ोर से दबाया (Compression), 3) स्पार्क/आग से धमाका (Power — यहीं से गाड़ी चलती है!), 4) धुआँ बाहर (Exhaust)। अगर धमाका ग़लत वक़्त पर होकर इंजन खटखटाने लगे तो उसे <b>Knocking</b> कहते हैं — पेट्रोल में High Octane और डीजल में High Cetane डालकर इसे शांत करते हैं!",
        "estMin": 18,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Direct Facts (6-8 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "ic_compressors",
        "title": "Air Compressors — Reciprocating, Centrifugal & Axial (एयर कंप्रेसर)",
        "subtitle": "Isothermal vs Adiabatic Work • Intercooling • Clearance • Surging & Choking",
        "diagram": "pumps",
        "darkMeme": "💀 Compressor में कम से कम काम (Minimum Work) तभी लगता है जब तापमान स्थिर (Isothermal) रखा जाए — बिल्कुल पढ़ाई या झगड़े में दिमाग ठंडा (Isothermal) रखने जैसा! गरम (Adiabatic) हुए तो दोगुनी ऊर्जा बर्बाद होगी!",
        "reelHook": "🎯 Rotary Compressor के 2 सबसे बड़े खतरे: 1) Surging (कम फ्लो पर हवा का उल्टा बहना व भारी कंपन), 2) Choking (उच्च फ्लो पर Mach = 1 होकर प्रवाह रुक जाना)!",
        "def": "<b>Air Compressor</b> बाहरी यांत्रिक कार्य लेकर हवा का दाब बढ़ाता है। यह <b>Positive Displacement</b> (Reciprocating, Roots Blower, Vane) या <b>Dynamic / Rotary</b> (Centrifugal, Axial Flow) प्रकार का होता है।",
        "points": [
          "<b>Minimum Compression Work:</b> <b>Isothermal (PV = C)</b> में सबसे कम कार्य लगता है, <b>Adiabatic (PV^γ = C)</b> में सबसे अधिक, और Polytropic (PVⁿ = C) बीच में होता है।",
          "<b>Multi-Stage Compression + Perfect Intercooling:</b> हवा को चरणों में दबाकर बीच में ठंडा करने से 1) <b>Work Input घटता है</b> (Isothermal के करीब), 2) <b>Volumetric Efficiency बढ़ती है</b>, 3) समान्य दाब अनुपात मिलता है।",
          "<b>Optimum Intermediate Pressure (2-Stage):</b> <b>P_i = √(P₁ · P₂)</b> (प्रत्येक स्टेज का Pressure Ratio बराबर)।",
          "<b>Clearance Volume (V_c) का असर:</b> Clearance बढ़ने पर <b>Volumetric Efficiency घटती है</b>, लेकिन <b>प्रति kg हवा का Work Input नहीं बदलता!</b>",
          "<b>Rotary Compressors:</b><br/>• <b>Roots Blower:</b> Constant Volume Compression (बाहरी संपीड़न), कम दाब (1–2 bar), कम दक्षता।<br/>• <b>Centrifugal Compressor:</b> Radial Flow, Pressure Ratio ~4:1 प्रति स्टेज।<br/>• <b>Axial Flow Compressor:</b> Jet Engines / Gas Turbines में — High Mass Flow, छोटा फ्रंटल एरिया, Pressure Ratio ~1.2:1 प्रति स्टेज (कई स्टेज लगते हैं)।"
        ],
        "examples": [
          "टायर में हवा भरने वाली दुकान पर <b>Reciprocating Compressor</b>, और लड़ाकू जेट इंजन के आगे <b>Multi-Stage Axial Flow Compressor</b> लगा होता है।"
        ],
        "formulas": [
          "Optimum Intercooler Pressure (2-Stage): P_i = √(P₁ · P₂)",
          "N-Stage Equal Pressure Ratio: r_stage = (P_out / P_in)^(1/N)",
          "Volumetric Efficiency (with Clearance C = V_c / V_s): η_vol = 1 + C − C · (P₂ / P₁)^(1/n)",
          "Isothermal Efficiency: η_iso = Isothermal Work / Actual Indicated Work"
        ],
        "trick": "<b>कंप्रेसर का क्लासिक ट्रैप:</b> Clearance Volume (C) बढ़ने से <b>η_vol घटती है</b>, लेकिन <b>Work Done per kg of Air पर कोई असर नहीं पड़ता (Unchanged)!</b>",
        "examFacts": [
          "<b>Free Air Delivered (FAD):</b> कंप्रेसर द्वारा दी गई हवा का वह आयतन जिसे मानक वायुमंडलीय दाब व तापमान (NTP) पर मापा जाए।",
          "<b>Surging</b> (अस्थिर बैक-फ्लो और तेज़ कंपन) Centrifugal व Axial दोनों Dynamic Compressors में <b>Low Mass Flow</b> पर होती है।",
          "<b>Stalling</b> (ब्लेड से हवा का Separation) Axial Flow Compressor में होता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र समझते हैं कि Clearance Volume बढ़ने से प्रति kg काम बढ़ जाएगा — ग़लत! Clearance की हवा वापस फैलकर उतना ही काम लौटा देती है, इसलिए <b>Work/kg अपरिवर्तित</b> रहता है (केवल Volumetric Efficiency घटती है)!",
          "<b>Trap 2:</b> <b>Roots Blower</b> में <b>Isentropic/Internal Compression नहीं होता</b> — इसमें पूरा Compression Constant Volume पर बैक-फ्लो से होता है!"
        ],
        "table": {
          "headers": [
            "Compressor Type",
            "Flow / Pressure",
            "मुख्य अनुप्रयोग (Application)"
          ],
          "rows": [
            [
              "Reciprocating",
              "Low Flow, Very High Pressure",
              "वर्कशॉप, एयर ब्रेक, टायर स्टेशन"
            ],
            [
              "Roots Blower",
              "High Flow, Low Pressure (< 2 bar)",
              "2-Stroke Scavenging, Supercharging"
            ],
            [
              "Centrifugal",
              "Medium-High Flow, PR ~4:1/stage",
              "टर्बोचार्जर, प्रोसेस इंडस्ट्री"
            ],
            [
              "Axial Flow",
              "Very High Flow, PR ~1.2:1/stage",
              "जेट इंजन, बड़े गैस टरबाइन प्लांट"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "2-Stage Air Compressor में न्यूनतम कार्य के लिए Intermediate Pressure (P_i) कितना होना चाहिए?",
            "opts": [
              "(P₁ + P₂) / 2",
              "√(P₁ · P₂)",
              "P₂ / P₁",
              "(P₁ · P₂)²"
            ],
            "ans": 1,
            "exp": "Perfect Intercooling में P_i = √(P₁·P₂) होने पर दोनों स्टेज का Pressure Ratio व Work बराबर होता है।"
          },
          {
            "q": "Reciprocating Compressor में Clearance Volume बढ़ाने पर प्रति kg हवा के कार्य (Work/kg) पर क्या प्रभाव पड़ता है?",
            "opts": [
              "बढ़ता है",
              "घटता है",
              "अपरिवर्तित (Unchanged) रहता है",
              "शून्य हो जाता है"
            ],
            "ans": 2,
            "exp": "Clearance बढ़ने से केवल Volumetric Efficiency घटती है; प्रति kg हवा पर किया गया शुद्ध कार्य नहीं बदलता।"
          },
          {
            "q": "हवाई जहाज़ के जेट इंजन और बड़े गैस टरबाइन में किस कंप्रेसर का उपयोग होता है?",
            "opts": [
              "Reciprocating",
              "Roots Blower",
              "Axial Flow Compressor",
              "Vane Compressor"
            ],
            "ans": 2,
            "exp": "Axial Flow Compressor का फ्रंटल एरिया कम होता है और यह बहुत अधिक Mass Flow व उच्च दक्षता देता है।"
          }
        ],
        "story": "कंप्रेसर हवा को दबाकर टंकी में भरने की मशीन है। अगर हवा को एक ही झटके में बहुत ज़्यादा दबाओगे तो वह बहुत गरम हो जाएगी और ज़्यादा बिजली लगेगी — इसलिए उसे 2–3 स्टेज में दबाकर बीच-बीच में ठंडा (<b>Intercooling</b>) किया जाता है। जेट इंजन में बहुत ज़्यादा हवा चाहिए इसलिए वहाँ <b>Axial Flow Compressor</b> लगता है।",
        "estMin": 18,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Direct Facts (6-8 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "rac_vcr_var",
        "title": "Refrigeration — VCR Cycle, VAR Cycle, Air Ref. & Refrigerants",
        "subtitle": "1 TR (3.5 kW) • Subcooling/Superheating • LiBr vs NH₃ • Eco Refrigerants",
        "diagram": "vcr_cycle",
        "darkMeme": "💀 VCR Cycle में Subcooling करने से Refrigeration Effect बढ़ता है और COP हमेशा बढ़ता है, जबकि Superheating से Compressor Work भी बढ़ जाता है — मतलब ओवर-रिएक्ट (Superheat) मत करो, थोड़ा कूल (Subcool) रहो तभी लाइफ़ का COP बढ़ेगा!",
        "reelHook": "🚨 Exam Trap: Ammonia-Water VAR में NH₃ Refrigerant है, लेकिन LiBr-Water VAR में WATER (पानी) Refrigerant है! 80% छात्र LiBr टिक करके नेगेटिव मार्किंग ले लेते हैं!",
        "def": "<b>Refrigeration</b> किसी स्थान का तापमान वातावरण से कम बनाए रखने की कला है। घरेलू फ्रिज व AC <b>Vapour Compression (VCR)</b> चक्र पर, और वेस्ट-हीट प्लांट्स <b>Vapour Absorption (VAR)</b> चक्र पर चलते हैं।",
        "points": [
          "<b>1 Ton of Refrigeration (1 TR):</b> 0°C पर 1 टन (1000 kg) बर्फ़ को 24 घंटे में पिघलाने की शीतलन दर = <b>3.5 kW = 210 kJ/min = 50 kcal/min</b>।",
          "<b>VCR Cycle (4 मुख्य अंग):</b> 1) Compressor (Isentropic), 2) Condenser (P=C Heat Rej.), 3) <b>Expansion Valve / Capillary Tube (Isenthalpic Throttling h₃ = h₄ — Irreversible!)</b>, 4) Evaporator (P=C Cooling)।",
          "<b>Subcooling (Under-cooling):</b> कंडेंसर के बाद द्रव को और ठंडा करना ⇒ <b>COP हमेशा बढ़ता है!</b>",
          "<b>VAR Cycle (Low Grade Heat / Waste Heat से चलता है):</b> Compressor की जगह Absorber + Liquid Pump + Generator।<br/>• <b>NH₃–Water:</b> <b>NH₃ = Refrigerant</b>, Water = Absorbent (0°C से नीचे बर्फ़ प्लांट हेतु)।<br/>• <b>LiBr–Water:</b> <b>Water = Refrigerant</b>, LiBr = Absorbent (केवल > 0°C AC हेतु)।",
          "<b>Electrolux Refrigerator (3-Fluid System):</b> कोई पंप/कंप्रेसर नहीं (No Moving Parts — बिल्कुल शांत!)। <b>NH₃</b> (Refrigerant) + <b>Water</b> (Absorbent) + <b>Hydrogen</b> (आंशिक दाब घटाकर वाष्पीकरण तेज़ करता है!)।",
          "<b>Bell-Coleman Cycle (Air Refrigeration):</b> <b>Reversed Brayton Cycle</b> — हवाई जहाज़ (Aircraft) में उपयोग होता है (हवा हल्की और लीक होने पर सुरक्षित है)।"
        ],
        "examples": [
          "आधुनिक फ्रिज व कार AC में ओज़ोन परत को बचाने हेतु R-12 (CFC) बंद करके <b>R-134a (Zero ODP)</b> और <b>R-600a (Isobutane)</b> उपयोग किया जाता है।"
        ],
        "formulas": [
          "1 TR = 3.517 kW ≈ 3.5 kW = 210 kJ/min",
          "COP of VCR = (h₁ − h₄) / (h₂ − h₁)  |  Power Required (kW) = (3.5 × TR) / COP",
          "Max COP of VAR System = [ T_e / (T_c − T_e) ] × [ (T_g − T_c) / T_g ]",
          "Bell-Coleman (Air) COP = 1 / [ r_p^((γ−1)/γ) − 1 ]",
          "Refrigerant Naming (R-mnp): R-(C−1)(H+1)(F)  [जैसे R-12 = CCl₂F₂; R-22 = CHClF₂]"
        ],
        "trick": "<b>Refrigerant पहचानने की ट्रिक:</b><br/>• <b>R-717 = Ammonia (NH₃)</b> (700 + Molecular Weight 17 = 717!)<br/>• <b>R-718 = Water (H₂O)</b> (700 + 18 = 718!)<br/>• <b>R-744 = CO₂</b> (700 + 44 = 744!) — Inorganic के लिए सीधे 700 + MW जोड़ दो!",
        "examFacts": [
          "<b>CFCs (जैसे R-11, R-12)</b> में मौजूद <b>Chlorine (Cl)</b> परमाणु ओज़ोन परत (O₃) को नष्ट करते हैं।",
          "<b>R-134a</b> (HFC) का Ozone Depletion Potential (ODP) <b>शून्य (Zero)</b> होता है।",
          "VCR में <b>Evaporator Temp बढ़ाने</b> या <b>Condenser Temp घटाने</b> पर COP बढ़ता है।"
        ],
        "numericals": [
          {
            "q": "एक 4 TR क्षमता के रेफ्रिजरेटर का COP = 3.5 है। इसे चलाने हेतु आवश्यक कंप्रेसर पावर (kW में) निकालें।",
            "given": "Capacity = 4 TR = 4 × 3.5 = 14 kW,  COP = 3.5",
            "formula": "Power = (3.5 × TR) / COP",
            "sol": "Power = 14 / 3.5 = 4 kW",
            "ans": "4 kW"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> <b>Electrolux Refrigerator</b> में <b>Hydrogen (H₂)</b> गैस कूलिंग नहीं करती, बल्कि Evaporator में NH₃ का <b>Partial Pressure घटाकर</b> वाष्पीकरण की दर बढ़ाती है!",
          "<b>Trap 2:</b> <b>Expansion Valve</b> (Throttling) लगाने से Entropy बढ़ती है (Irreversible) — अगर इसकी जगह Expansion Turbine लगा दें तो COP बढ़ेगा, पर लागत ज़्यादा होने से नहीं लगाते।"
        ],
        "mcqs": [
          {
            "q": "R-717 किस रेफ्रिजरेंट का रासायनिक कोड है?",
            "opts": [
              "पानी (H₂O)",
              "अमोनिया (NH₃)",
              "CO₂",
              "R-134a"
            ],
            "ans": 1,
            "exp": "Inorganic Refrigerant कोड = 700 + Molecular Weight; NH₃ का MW = 17 ⇒ 700 + 17 = R-717।"
          },
          {
            "q": "LiBr–Water Vapour Absorption System में Refrigerant कौन-सा पदार्थ होता है?",
            "opts": [
              "Lithium Bromide",
              "Water (पानी)",
              "Ammonia",
              "Hydrogen"
            ],
            "ans": 1,
            "exp": "LiBr-Water सिस्टम में Water Refrigerant और Lithium Bromide Absorbent होता है।"
          },
          {
            "q": "हवाई जहाज़ (Aircraft) में प्रयुक्त Bell-Coleman Cycle किस चक्र का उल्टा रूप है?",
            "opts": [
              "Otto Cycle",
              "Rankine Cycle",
              "Brayton (Joule) Cycle",
              "Diesel Cycle"
            ],
            "ans": 2,
            "exp": "Air Refrigeration (Bell-Coleman Cycle) असल में Reversed Brayton Cycle है।"
          }
        ],
        "story": "फ्रिज ठंड पैदा नहीं करता, बल्कि अंदर की गर्मी उठाकर पीछे वाली जाली (Condenser) से कमरे में फेंक देता है! <b>1 Ton AC</b> का मतलब है जितनी ठंडक 24 घंटे में 1 टन बर्फ़ पिघलने से मिलती है (= <b>3.5 kW</b>)। जहाँ बिजली न हो बल्कि बेकार भाप या सोलर गर्मी हो, वहाँ बिना कंप्रेसर वाला <b>VAR (Ammonia/LiBr)</b> सिस्टम चलता है।",
        "estMin": 18,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Direct Facts (6-8 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "rac_psychrometry",
        "title": "Psychrometry & Air Conditioning (साइक्रोमेट्री व वातानुकूलन)",
        "subtitle": "DBT, WBT, DPT • Relative/Specific Humidity • SHF • Summer/Winter AC",
        "diagram": "vcr_cycle",
        "darkMeme": "💀 Desert Cooler (हवा कूलर) मई की सूखी लू में AC को भी टक्कर देता है, लेकिन अगस्त की उमस (High Humidity) में बस चिपचिपा पसीना देता है — क्योंकि Saturated Air (100% RH) पर DBT = WBT = DPT हो जाता है और कूलिंग रुक जाती है!",
        "reelHook": "🔥 1-Second Exam Checklist: Summer AC = Cooling + Dehumidification | Winter AC = Heating + Humidification | Desert Cooler = Constant WBT (Evaporative Cooling)!",
        "def": "<b>Psychrometry</b> शुष्क वायु और जलवाष्प के मिश्रण (Moist Air) के गुणों का विज्ञान है। इसका उपयोग एयर कंडीशनिंग (AC) और कूलिंग टावर के डिज़ाइन में होता है।",
        "points": [
          "<b>3 प्रमुख तापमान:</b> <b>DBT</b> (सामान्य थर्मामीटर), <b>WBT</b> (गीले कपड़े वाला थर्मामीटर), <b>DPT</b> (जिस तापमान पर पहली ओस की बूँद बने)।",
          "<b>संबंध:</b> Unsaturated Air में <b>DBT > WBT > DPT</b>; Saturated Air (100% RH) में <b>DBT = WBT = DPT</b> (Wet Bulb Depression = 0)।",
          "<b>Specific Humidity (ω):</b> प्रति kg सूखी हवा में जलवाष्प का द्रव्यमान (kg/kg of dry air)। <b>Relative Humidity (RH):</b> P_v / P_vs।",
          "<b>Sensible Heating / Cooling:</b> केवल तापमान बदलता है — <b>ω और DPT नियत (Constant)</b> रहते हैं (Psychrometric Chart पर क्षैतिज रेखा)।",
          "<b>Cooling & Dehumidification (Summer AC):</b> हवा को उसके <b>Dew Point Temp (DPT) से नीचे</b> वाली कूलिंग कॉइल से गुजारा जाता है ⇒ तापमान व नमी दोनों घटते हैं।",
          "<b>Evaporative Cooling (Desert Cooler):</b> <b>Constant WBT & Constant Enthalpy</b> रेखा पर चलता है (DBT घटता है, ω व RH बढ़ती है)।"
        ],
        "examples": [
          "मानव आराम (Human Comfort) की आदर्श स्थिति: <b>22°C–25°C तापमान</b> और <b>40%–60% Relative Humidity</b>। <b>Sling Psychrometer</b> एक साथ DBT और WBT मापता है।"
        ],
        "formulas": [
          "Specific Humidity: ω = 0.622 · P_v / (P_b − P_v)  |  Relative Humidity: φ = P_v / P_vs",
          "Sensible Heat Factor: SHF = SH / (SH + LH)",
          "Bypass Factor (Cooling Coil): BPF = (T_out − T_coil) / (T_in − T_coil)  |  Coil Efficiency = 1 − BPF",
          "Wet Bulb Depression = DBT − WBT  |  Dew Point Depression = DBT − DPT"
        ],
        "trick": "<b>Psychrometric Chart की दिशाएँ (आँख बंद करके टिक करो!):</b> दाएँ (→) = Sensible Heating | बाएँ (←) = Sensible Cooling | ऊपर (↑) = Humidification | नीचे (↓) = Dehumidification | नीचे-बाएँ (↙) = <b>Summer AC</b> | ऊपर-दाएँ (↗) = <b>Winter AC</b>!",
        "examFacts": [
          "<b>Chemical Dehumidification</b> (Silica Gel द्वारा नमी सोखना) में हवा का <b>DBT बढ़ता है</b> और WBT लगभग नियत रहता है (क्योंकि गुप्त ऊष्मा संवेदी ऊष्मा में बदल जाती है!)।",
          "Sensible Heating करने पर हवा की <b>Specific Humidity (ω) नियत</b> रहती है, लेकिन <b>Relative Humidity (RH) घटती है</b>!"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र समझते हैं कि हवा को गरम (Sensible Heating) करने से ω घटती है — ग़लत! <b>ω नियत रहती है</b>, केवल <b>Relative Humidity (RH) घटती है</b>!",
          "<b>Trap 2:</b> <b>Cooling & Dehumidification</b> के लिए कॉइल का तापमान (ADP) हवा के <b>DPT से कम</b> होना अनिवार्य है!"
        ],
        "mcqs": [
          {
            "q": "Sensible Heating (केवल हवा को गरम करना) के दौरान Relative Humidity (RH) और Specific Humidity (ω) पर क्या प्रभाव पड़ता है?",
            "opts": [
              "दोनों बढ़ते हैं",
              "ω नियत रहती है, RH घटती है",
              "ω घटती है, RH बढ़ती है",
              "दोनों नियत रहते हैं"
            ],
            "ans": 1,
            "exp": "पानी की मात्रा न बदलने से ω व DPT स्थिर रहते हैं, पर तापमान बढ़ने से P_vs बढ़ जाता है जिससे RH (= P_v/P_vs) घटती है।"
          },
          {
            "q": "Saturated Air (100% RH) के लिए Wet Bulb Depression (DBT − WBT) का मान कितना होता है?",
            "opts": [
              "अधिकतम",
              "शून्य (Zero)",
              "100°C",
              "अनंत"
            ],
            "ans": 1,
            "exp": "100% संतृप्त हवा में DBT = WBT = DPT होता है, अतः अंतर शून्य होता है।"
          },
          {
            "q": "गर्मियों के एयर कंडीशनिंग (Summer AC) में कौन-सा साइक्रोमेट्रिक प्रक्रम होता है?",
            "opts": [
              "Sensible Cooling",
              "Cooling and Dehumidification",
              "Heating and Humidification",
              "Evaporative Cooling"
            ],
            "ans": 1,
            "exp": "Summer AC में तापमान और आर्द्रता (पसीने की नमी) दोनों कम किए जाते हैं (Cooling & Dehumidification)।"
          }
        ],
        "story": "गर्मी में सिर्फ़ तापमान नहीं, हवा की नमी (उमस) भी परेशान करती है। सूखा थर्मामीटर <b>DBT</b> और गीले कपड़े वाला <b>WBT</b> बताता है। <b>AC</b> हवा को ठंडा करके उसकी नमी पानी बनाकर बाहर टपका देता है (Cooling & Dehumidification), जबकि <b>कूलर</b> पानी की भाप मिलाकर हवा ठंडी करता है (इसलिए उमस में कूलर फेल हो जाता है!)।",
        "estMin": 18,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Direct Facts (6-8 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "ht_modes_exchangers",
        "title": "Heat Transfer — Conduction, Convection, Radiation & Heat Exchangers",
        "subtitle": "Fourier, Newton, Stefan-Boltzmann • Critical Radius • Fins • LMTD & NTU",
        "diagram": "condenser",
        "darkMeme": "💀 Critical Radius (r_c = k/h) से कम त्रिज्या वाले बिजली के तार पर Insulation चढ़ाओ तो गर्मी रुकती नहीं, बल्कि और तेज़ी से बाहर निकलती है — मतलब कभी-कभी किसी समस्या पर पर्दा डालने (Insulation) से वह छिपती नहीं, और ज़्यादा फैल जाती है!",
        "reelHook": "🔥 4 Dimensionless Numbers 100% Fixed: Nusselt (hL/k) = Convection | Biot (hL_c/k < 0.1) = Lumped Analysis | Prandtl (μCp/k) = Fluid Property | Grashof = Free Convection!",
        "def": "तापमान के अंतर के कारण ऊष्मा का संचरण 3 विधियों से होता है: <b>Conduction (ठोसों में)</b>, <b>Convection (तरल प्रवाह से)</b> और <b>Radiation (निर्वात में भी, विद्युत-चुंबकीय तरंगों से)</b>।",
        "points": [
          "<b>Conduction (Fourier's Law):</b> Q = −k A (dT/dx)। Thermal Conductivity (k) क्रम: <b>Diamond > Silver > Copper > Aluminium > Steel > Water > Air</b>। धातुओं में T बढ़ने पर k घटती है (लगभग), गैसों में बढ़ती है।",
          "<b>Critical Radius of Insulation:</b> वह त्रिज्या जिस पर Heat Loss अधिकतम हो: <b>Cylinder/Pipe: r_c = k / h</b> ; <b>Sphere: r_c = 2k / h</b>।",
          "<b>Fins (Extended Surfaces):</b> जब बाहर <b>h कम हो (जैसे हवा)</b> तब Fins सबसे प्रभावी होते हैं (Effectiveness ε > 2 होनी चाहिए)।",
          "<b>Convection (Newton's Law):</b> Q = h A ΔT। <b>Forced Convection</b> = f(Re, Pr); <b>Free/Natural Convection</b> = f(Gr, Pr)।",
          "<b>Radiation:</b> <b>Stefan-Boltzmann Law:</b> E_b = σ T⁴ (σ = 5.67×10⁻⁸ W/m²K⁴)। <b>Kirchhoff's Law:</b> ε = α। <b>Wien's Law:</b> λ_max · T = 2898 μm·K। <b>Shape Factor:</b> F₁₁ + F₁₂ + ... = 1; Flat/Convex सतह के लिए F₁₁ = 0।",
          "<b>Heat Exchangers:</b> समान तापमानों पर <b>Counter-Flow</b> का LMTD व दक्षता <b>Parallel-Flow से अधिक</b> होती है। Phase Change (Boiler/Condenser) में दोनों का LMTD बराबर होता है!"
        ],
        "examples": [
          "बाइक के इंजन सिलेंडर पर बने लोहे के पंख <b>Fins</b> हैं, और थर्मस की अंदरूनी चमकदार चाँदी जैसी परत <b>Radiation</b> से ऊष्मा हानि रोकती है (ε ≈ 0)।"
        ],
        "formulas": [
          "Thermal Resistance: Wall = L/(kA) | Convection = 1/(hA) | Cylinder = ln(r₂/r₁)/(2πkL)",
          "Critical Radius: Cylinder r_c = k / h  |  Sphere r_c = 2k / h",
          "Thermal Diffusivity: α = k / (ρ · Cp)  (m²/s — ऊष्मा कितनी तेज़ी से फैलती है)",
          "LMTD = (θ₁ − θ₂) / ln(θ₁ / θ₂)  |  यदि θ₁ = θ₂ (Balanced Counter-Flow) तो LMTD = θ₁ = θ₂",
          "Prandtl Number: Pr = ν / α = (μ Cp) / k  (Liquid Metals के लिए Pr << 1, Oils के लिए Pr >> 1)"
        ],
        "trick": "<b>Biot vs Nusselt का महान अंतर (Exam Trap!):</b> दोनों का सूत्र <b>hL/k</b> दिखता है, पर <b>Biot Number में k_solid</b> (ठोस का) और <b>Nusselt Number में k_fluid</b> (तरल का) होता है!",
        "examFacts": [
          "<b>Lumped Capacitance Method</b> (अंदर तापमान एकसमान मानना) केवल तभी मान्य है जब <b>Biot Number (Bi) < 0.1</b> हो।",
          "<b>Radiation Shield</b> (N समान शील्ड्स) लगाने से Radiation Heat Transfer <b>1 / (N + 1)</b> गुना रह जाता है (1 शील्ड लगाने पर आधा = 50% कम)!",
          "<b>Black Body</b> सबसे अच्छी अवशोषक (α = 1) और सबसे अच्छी उत्सर्जक (ε = 1) दोनों होती है।"
        ],
        "numericals": [
          {
            "q": "एक स्टीम पाइप पर लगे इंसुलेशन की k = 0.16 W/m·K है और बाहर हवा का h = 8 W/m²·K है। Critical Radius (r_c) ज्ञात करें।",
            "given": "k = 0.16 W/m·K, h = 8 W/m²·K (Cylinder)",
            "formula": "r_c = k / h",
            "sol": "r_c = 0.16 / 8 = 0.02 m = 20 mm (2 cm)",
            "ans": "20 mm (2 cm)"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र Boiler/Condenser (जहाँ एक तरल का तापमान नियत रहता है) में Counter-Flow को ज़्यादा LMTD वाला टिक कर देते हैं — ग़लत! Phase Change में <b>Parallel और Counter-Flow दोनों का LMTD बराबर</b> होता है!",
          "<b>Trap 2:</b> <b>Biot Number</b> में <b>k_solid</b> और <b>Nusselt Number</b> में <b>k_fluid</b> होता है — भूलना मत!"
        ],
        "mcqs": [
          {
            "q": "दो समानांतर प्लेटों के बीच 1 समान Radiation Shield रखने से ऊष्मा अंतरण (Heat Transfer) कितना रह जाता है?",
            "opts": [
              "1/4",
              "1/2 (आधा)",
              "1/3",
              "कोई बदलाव नहीं"
            ],
            "ans": 1,
            "exp": "N शील्ड्स के लिए ऊष्मा अंतरण = 1/(N+1) गुना; N = 1 पर 1/2 (50% कमी)।"
          },
          {
            "q": "Lumped System Analysis के लिए Biot Number (Bi) का मान कितना होना चाहिए?",
            "opts": [
              "Bi > 10",
              "Bi = 1",
              "Bi < 0.1",
              "Bi > 1"
            ],
            "ans": 2,
            "exp": "Bi < 0.1 का अर्थ है कि ठोस के अंदर का चालन प्रतिरोध नगण्य है और पूरा पिंड एकसमान तापमान पर है।"
          },
          {
            "q": "उच्चतम Thermal Conductivity (k) किस पदार्थ की होती है?",
            "opts": [
              "Copper",
              "Silver",
              "Diamond (हीरा)",
              "Aluminium"
            ],
            "ans": 2,
            "exp": "Diamond (गैर-धातु होते हुए भी k ≈ 2300 W/m·K) की ऊष्मीय चालकता सर्वाधिक है (धातुओं में Silver > Copper > Gold > Al)।"
          }
        ],
        "story": "गर्मी 3 तरीके से सफ़र करती है: लोहे की छड़ को एक तरफ़ गरम करो तो दूसरी तरफ़ गरम होना <b>Conduction</b>; गरम हवा का ऊपर उठना <b>Convection</b>; और सूरज की धूप का खाली अंतरिक्ष से धरती पर आना <b>Radiation</b>! दो तरलों के बीच गर्मी बदलने के लिए उल्टी दिशा में बहाना (<b>Counter-Flow Heat Exchanger</b>) सबसे असरदार होता है।",
        "estMin": 18,
        "tier": "tier3",
        "priorityBadge": "✅ Tier 3 • Direct Facts (6-8 Qs)",
        "hasExamNumerical": true
      }
    ],
    "tier": "tier3",
    "priorityBadge": "✅ Tier 3 • Direct Facts (6-8 Qs)"
  },
  {
    "id": "production_mat",
    "name": "Production, Material Science, Metrology & Industrial (उत्पादन व पदार्थ विज्ञान)",
    "icon": "🔧",
    "category": "tech",
    "weight": "Very High (11–14 Marks)",
    "topics": [
      {
        "id": "prod_iron_carbon",
        "title": "Material Science, Crystal Structure, Fe-C Diagram & Heat Treatment",
        "subtitle": "BCC/FCC/HCP • Eutectoid (0.8%/727°C) • Annealing, Normalizing, Tempering, Alloys",
        "diagram": "iron_carbon",
        "darkMeme": "💀 Hardening (तेज़ Quenching) से स्टील Martensite बनकर बेहद कठोर तो हो जाती है, पर इतनी भंगुर (Brittle) हो जाती है कि एक झटके में चूर-चूर! इसलिए Tempering (थोड़ा नरम होना) ज़रूरी है — ज़िंदगी में भी ज़्यादा सख़्त बने रहोगे तो एक दिन टूट जाओगे!",
        "reelHook": "🔥 3 जादुई बिंदु (Fe-C Diagram): Eutectoid = 0.8% C, 727°C (Pearlite) | Eutectic = 4.3% C, 1147°C (Ledeburite) | Cementite = 6.67% C (सबसे कठोर)!",
        "def": "<b>Material Science</b> धातुओं की आंतरिक क्रिस्टल संरचना और यांत्रिक गुणों का संबंध बताती है। <b>Fe-Fe₃C Diagram</b> स्टील (< 2% C) व कास्ट आयरन (2–6.67% C) के फेज़ दर्शाता है।",
        "points": [
          "<b>Crystal Structures:</b><br/>• <b>BCC (APF = 0.68, CN = 8, Atoms = 2):</b> α-Iron (Ferrite), δ-Iron, Cr, W, Mo (मज़बूत पर कम Ductile)।<br/>• <b>FCC (APF = 0.74, CN = 12, Atoms = 4):</b> γ-Iron (Austenite), Cu, Al, Ni, Au, Ag (सबसे अधिक Ductile!)।<br/>• <b>HCP (APF = 0.74, CN = 12, Atoms = 6):</b> Mg, Zn, Ti, Cd (कम Ductile/Brittle)।",
          "<b>Fe-C Diagram की 3 अभिक्रियाएँ:</b><br/>• <b>Peritectic (1495°C, 0.18% C):</b> Liquid + δ → Austenite<br/>• <b>Eutectic (1147°C, 4.3% C):</b> Liquid → <b>Ledeburite</b> (Austenite + Cementite)<br/>• <b>Eutectoid (727°C, 0.8% C):</b> Austenite → <b>Pearlite</b> (Ferrite + Cementite)",
          "<b>Heat Treatment (Cooling Rate के अनुसार):</b><br/>• <b>Annealing (Furnace Cooling):</b> सबसे नरम, Internal Stress खत्म, Coarse Pearlite।<br/>• <b>Normalizing (Still Air Cooling):</b> Fine Pearlite, बेहतर मज़बूती व Grain Refinement।<br/>• <b>Hardening (Water/Brine Quenching):</b> <b>Martensite</b> (BCT संरचना — सबसे कठोर व भंगुर)।<br/>• <b>Tempering (Reheat < 727°C):</b> भंगुरता घटाकर <b>Toughness बढ़ाना</b>।",
          "<b>Surface/Case Hardening:</b> Carburizing, <b>Nitriding</b> (500°C पर NH₃ गैस — <b>बिना Quenching के सबसे कठोर सतह!</b>), Cyaniding, Induction/Flame Hardening।",
          "<b>प्रमुख मिश्रधातुएँ (Alloys):</b> Brass (Cu+Zn), Bronze (Cu+Sn), Gunmetal (Cu+Sn+Zn), <b>18-4-1 HSS</b> (18% W, 4% Cr, 1% V), <b>18-8 Stainless Steel</b> (18% Cr, 8% Ni), <b>Invar</b> (36% Ni — शून्य प्रसार), <b>Monel</b> (Ni+Cu)।"
        ],
        "examples": [
          "<b>Grey Cast Iron</b> (Flake Graphite) में उच्च <b>Damping Capacity</b> होती है (मशीन बेड), जबकि <b>Spheroidal/Nodular Cast Iron</b> में गोलाकार ग्रेफ़ाइट (Mg मिलाकर) होने से यह Ductile होता है।"
        ],
        "formulas": [
          "Atomic Packing Factor: SC = 0.52 | BCC = 0.68 | FCC = 0.74 | HCP = 0.74",
          "Curie Point of Iron (चुंबकीय → अचुंबकीय): 768°C (A₂ तापमान)",
          "Gibbs Phase Rule (Constant Pressure): P + F = C + 1"
        ],
        "trick": "<b>Brass vs Bronze — 'Bra-Z, Bro-T':</b> Bra<b>ss</b> (Z नहीं) = Cu + <b>Z</b>inc | Bro<b>nze</b> (Z है) = Cu + <b>T</b>in! <br/><b>HSS 18-4-1:</b> 18 <b>W</b> (Tungsten — लाल गरम पर कठोरता) + 4 <b>Cr</b> + 1 <b>V</b>!",
        "examFacts": [
          "<b>TTT Diagram (Time-Temp-Transformation)</b> या S-Curve समतापीय रूपांतरण दर्शाता है; <b>Austempering</b> से <b>Bainite</b> और <b>Martempering</b> से बिना दरार के Martensite बनता है।",
          "<b>Spheroidizing Annealing</b> का उपयोग High Carbon Steel की <b>Machinability</b> बढ़ाने में होता है।",
          "<b>Stainless Steel</b> में जंगरोधी गुण मुख्य रूप से <b>Chromium (> 12%)</b> के कारण होता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Nitriding</b> में Quenching टिक कर देते हैं — ग़लत! Nitriding में Quenching की कोई ज़रूरत नहीं होती, इसलिए कोई Distortion नहीं होता!",
          "<b>Trap 2:</b> <b>Austenite (γ-Iron)</b> कमरे के तापमान पर <b>अचुंबकीय (Non-magnetic)</b> और FCC होता है, जबकि Ferrite (α-Iron) चुंबकीय और BCC होता है!"
        ],
        "table": {
          "headers": [
            "प्रमुख धातु/मिश्रधातु",
            "संघटन (Composition)",
            "मुख्य उपयोग"
          ],
          "rows": [
            [
              "Brass / Muntz Metal",
              "Cu + Zn (60% Cu, 40% Zn)",
              "वाल्व, रेडिएटर, कारतूस"
            ],
            [
              "Bronze / Gunmetal",
              "Cu + Sn (+ 2% Zn in Gunmetal)",
              "बेयरिंग बुश, बॉयलर फिटिंग्स"
            ],
            [
              "18-4-1 HSS",
              "18% W, 4% Cr, 1% V",
              "हाई स्पीड कटिंग टूल्स"
            ],
            [
              "Invar",
              "64% Fe + 36% Ni",
              "मापन टेप, पेंडुलम (Zero Expansion)"
            ],
            [
              "Babbitt Metal",
              "Tin/Lead + Antimony + Copper",
              "Journal Bearing लाइनिंग"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "Iron-Carbon Diagram में Eutectoid अभिक्रिया (Austenite → Pearlite) किस बिंदु पर होती है?",
            "opts": [
              "4.3% C, 1147°C",
              "0.8% C, 727°C",
              "2.0% C, 910°C",
              "0.18% C, 1495°C"
            ],
            "ans": 1,
            "exp": "0.8% C और 727°C पर Eutectoid अभिक्रिया द्वारा Pearlite बनता है।"
          },
          {
            "q": "बिना Quenching किए स्टील की सतह को सर्वाधिक कठोर बनाने की Case Hardening विधि कौन-सी है?",
            "opts": [
              "Carburizing",
              "Nitriding",
              "Flame Hardening",
              "Normalizing"
            ],
            "ans": 1,
            "exp": "Nitriding (500–550°C पर NH₃ गैस) में Quenching नहीं करनी पड़ती और सबसे कठोर केस मिलता है।"
          },
          {
            "q": "Stainless Steel को जंगरोधी (Corrosion Resistant) बनाने वाला मुख्य तत्व कौन-सा है?",
            "opts": [
              "Nickel",
              "Carbon",
              "Chromium",
              "Tungsten"
            ],
            "ans": 2,
            "exp": "Chromium (> 12%) सतह पर Chromium Oxide की अदृश्य सुरक्षा परत बनाकर जंग रोकता है।"
          }
        ],
        "story": "लोहे में ज़रा-सा कार्बन मिला दो तो उसका पूरा मिज़ाज बदल जाता है: 2% से कम कार्बन = <b>Steel</b>, 2% से ज़्यादा = <b>Cast Iron</b>, और ठीक <b>0.8% C (727°C)</b> पर सबसे सुंदर संतुलित संरचना <b>Pearlite</b> बनती है! भट्ठी में धीरे ठंडा करो तो लोहा नरम (<b>Annealing</b>), हवा में मध्यम (<b>Normalizing</b>), और पानी में झटके से डुबोओ तो बेहद कठोर <b>Martensite (Hardening)</b> बन जाता है।",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "prod_casting",
        "title": "Metal Casting — Patterns, Moulding Sand, Gating, Special Castings & Defects",
        "subtitle": "Allowances (Shake = −ve) • Chvorinov's Rule • Centrifugal & Investment • Defects",
        "diagram": "welding_casting",
        "darkMeme": "💀 Pattern के सभी Allowances पॉज़िटिव (+) होते हैं सिवाय एक <b>Shake (Rapping) Allowance</b> के जो Negative (−) होता है — बिल्कुल हर ग्रुप के उस एक नेगेटिव दोस्त की तरह जो हर प्लान में पहले 'नहीं हो पाएगा भाई' बोलता है!",
        "reelHook": "🎯 Casting के 4 Fixed MCQs: Negative Allowance = Shake | Core Support = Chaplets | Hollow Pipes बिना Core = True Centrifugal | Turbine Blades = Investment (Lost-Wax) Casting!",
        "def": "<b>Metal Casting</b> में पिघली धातु को साँचे (Mould Cavity) में ढालकर ठोस उत्पाद बनाया जाता है। जटिल आकृतियाँ व बड़े इंजन ब्लॉक बनाने की यह सर्वोत्तम विधि है।",
        "points": [
          "<b>5 Pattern Allowances:</b> 1) <b>Shrinkage</b> (सिकुड़न — Pattern Maker's Shrinkage Rule द्वारा), 2) <b>Draft/Taper</b> (साँचे से आसानी से निकालने हेतु), 3) <b>Machining</b>, 4) <b>Shake / Rapping (एकमात्र Negative Allowance!)</b>, 5) <b>Distortion/Camber</b> (U/V आकार हेतु)।",
          "<b>Moulding Sand गुण:</b> <b>Permeability</b> (गैस बाहर निकलने की क्षमता — कम होने पर Blow Holes), <b>Refractoriness</b> (उच्च ताप सहना), <b>Collapsibility</b> (ठोस होते समय सिकुड़न की जगह देना — कम होने पर Hot Tears), <b>Green Strength</b>।",
          "<b>Gating System:</b> Pouring Basin → <b>Tapered Sprue</b> (Air Aspiration रोकने हेतु) → Sprue Base Well → Runner → Gate → Cavity → <b>Riser</b> (Shrinkage की पूर्ति हेतु)।",
          "<b>Chills & Chaplets:</b> <b>Chills</b> (मोटे हिस्से को जल्दी ठंडा कर Directional Solidification करना); <b>Chaplets</b> (साँचे में Core को सहारा देना)।",
          "<b>Special Castings:</b> <b>True Centrifugal</b> (बिना Core के खोखले पाइप — Cast Iron pipes), <b>Investment / Lost-Wax</b> (गहने, गैस टरबाइन ब्लेड्स — उत्कृष्ट फिनिश), <b>Die Casting</b> (Al, Zn, Mg के तेज़ उत्पादन हेतु; Hot Chamber = कम गलनांक Zn/Pb, Cold Chamber = Al/Brass), <b>Shell Moulding</b> (Thermosetting Phenolic Resin)।"
        ],
        "examples": [
          "<b>Cupola Furnace</b> का उपयोग मुख्यतः <b>Cast Iron</b> पिघलाने के लिए किया जाता है (ईंधन = Coke, Flux = Limestone CaCO₃)।"
        ],
        "formulas": [
          "Chvorinov's Rule (Solidification Time): t_s = k · (V / A)²  [Riser का (V/A) Casting से बड़ा होना चाहिए!]",
          "Optimal Riser Shape: Sphere (आदर्श), व्यावहारिक = Cylinder (Side Riser: H = D, Top Riser: H = D/2)"
        ],
        "trick": "<b>Casting Defects का 3-सेकंड मैच:</b> गैस फँसी ⇒ <b>Blow Holes</b> (कम Permeability) | धातु कम गरम ⇒ <b>Cold Shut / Misrun</b> | सिकुड़न में रुकावट ⇒ <b>Hot Tears</b> | मोल्ड हल्का खिसका ⇒ <b>Shift</b>!",
        "examFacts": [
          "<b>Green Sand</b> का अर्थ हरा रंग नहीं, बल्कि <b>नमी युक्त (4–8% पानी वाली)</b> बालू है।",
          "<b>Pattern</b> के बीच से ऊर्ध्वाधर तल को <b>Parting Line</b>, ऊपरी बॉक्स को <b>Cope</b> और निचले बॉक्स को <b>Drag</b> कहते हैं।",
          "<b>Die Casting</b> का उपयोग Ferrous Metals (स्टील/कास्ट आयरन) के लिए नहीं किया जाता क्योंकि उनका गलनांक बहुत अधिक होता है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Sprue</b> को सीधा बेलनाकार मान लेते हैं — ग़लत! Sprue हमेशा <b>नीचे की ओर पतला (Tapered/Parabolic)</b> बनाया जाता है ताकि हवा अंदर न खिंचे (No Aspiration Effect)!",
          "<b>Trap 2:</b> <b>Hot Chamber Die Casting</b> में Aluminium नहीं ढाला जाता (Al लोहे के प्लंजर से क्रिया करता है) — Aluminium के लिए <b>Cold Chamber Die Casting</b> लगता है!"
        ],
        "table": {
          "headers": [
            "Special Casting",
            "खास पहचान / उपयोग (Exam Keyword)"
          ],
          "rows": [
            [
              "True Centrifugal",
              "बिना Core के सममित खोखले पाइप (CI Pipes)"
            ],
            [
              "Investment (Lost-Wax)",
              "जटिल आकार, गैस टरबाइन ब्लेड्स, सर्जिकल व गहने"
            ],
            [
              "Cold Chamber Die",
              "Aluminium व Brass के बड़े पैमाने के पार्ट्स"
            ],
            [
              "Shell Moulding",
              "Phenolic Resin + बारीक रेत (उच्च सटीकता)"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "Sprue को नीचे की ओर पतला (Tapered) क्यों बनाया जाता है?",
            "opts": [
              "धातु बचाने के लिए",
              "Air Aspiration Effect रोकने के लिए",
              "तापमान घटाने के लिए",
              "Core को सहारा देने के लिए"
            ],
            "ans": 1,
            "exp": "नीचे गिरती धातु का वेग बढ़ता है जिससे क्षेत्रफल घटता है; Tapered Sprue वैक्यूम और हवा के खिंचाव (Aspiration) को रोकता है।"
          },
          {
            "q": "बिना Core का उपयोग किए खोखले पाइप (Hollow Pipes) बनाने के लिए कौन-सी कास्टिंग उपयोग होती है?",
            "opts": [
              "Die Casting",
              "Investment Casting",
              "True Centrifugal Casting",
              "Slush Casting"
            ],
            "ans": 2,
            "exp": "True Centrifugal Casting में घूमते साँचे के अपकेंद्रीय बल से धातु दीवारों पर चिपकती है और बीच में अपने आप खोखला छेद बनता है।"
          },
          {
            "q": "Cupola Furnace में मुख्य रूप से किस धातु को पिघलाया जाता है?",
            "opts": [
              "Aluminium",
              "Cast Iron",
              "Copper",
              "Stainless Steel"
            ],
            "ans": 1,
            "exp": "Cupola Furnace सबसे किफ़ायती भट्ठी है जिसका उपयोग मुख्यतः Cast Iron पिघलाने में होता है।"
          }
        ],
        "story": "कुल्फ़ी जमाने के साँचे की तरह पिघले लोहे को रेत के साँचे में डालकर इंजन ब्लॉक बनाना ही <b>Casting</b> है। ठंडा होते समय लोहा सिकुड़ता है, इसलिए ऊपर एक अतिरिक्त टंकी (<b>Riser</b>) लगाते हैं जो खाली जगह भरती रहे। और खोखले पाइप बिना किसी अंदरूनी कोर के सिर्फ़ साँचे को तेज़ घुमाकर (<b>Centrifugal Casting</b>) बना लिए जाते हैं!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "prod_welding_forming",
        "title": "Welding Processes, Gas Flames & Metal Forming (वेल्डिंग व फ़ॉर्मिंग)",
        "subtitle": "3 Flames • DCEN/DCEP • TIG/MIG/SAW/Thermit • Soldering/Brazing • Forging/Rolling/Extrusion",
        "diagram": "welding_casting",
        "darkMeme": "💀 Brazing और Soldering में Base Metal कभी नहीं पिघलता, सिर्फ़ बीच का Filler Metal पिघलकर दोनों को जोड़ देता है — बिल्कुल उस एक समझदार दोस्त की तरह जो खुद पिघलकर (मेहनत करके) दो झगड़ते हुए कपल का पैचअप कराता है!",
        "reelHook": "🔥 Sheet Metal का सबसे बड़ा ट्रैप: Blanking में Clearance हमेशा PUNCH पर दिया जाता है (Die = Blank Size), जबकि Punching/Piercing में Clearance हमेशा DIE पर दिया जाता है (Punch = Hole Size)!",
        "def": "<b>Welding</b> दो धातुओं को स्थायी रूप से जोड़ने की, और <b>Metal Forming</b> (Forging, Rolling, Extrusion, Drawing) बिना चिप काटे प्लास्टिक विरूपण द्वारा धातु को आकार देने की प्रक्रियाएँ हैं।",
        "points": [
          "<b>Oxy-Acetylene Flames (3 प्रकार):</b><br/>• <b>Neutral (O₂:C₂H₂ = 1:1, 3200°C):</b> Mild Steel, Cast Iron, Al, Cu।<br/>• <b>Carburizing / Reducing (अधिक C₂H₂, 3 Zones):</b> High Carbon Steel, Monel, Stellite।<br/>• <b>Oxidizing (अधिक O₂, सबसे गरम 3300°C):</b> केवल <b>Brass व Bronze</b>।",
          "<b>DC Arc Polarity:</b> <b>DCEN (Straight):</b> Electrode (−), Work (+) ⇒ 2/3 ऊष्मा Workpiece पर (मोटी प्लेट, गहरी Penetration)। <b>DCEP (Reverse):</b> Electrode (+) ⇒ पतली शीट व Al/Mg (ऑक्साइड परत तोड़ने हेतु)।",
          "<b>प्रमुख वेल्डिंग:</b> <b>TIG</b> (Non-consumable Tungsten, पतली Al/SS शीट), <b>MIG</b> (Consumable Wire, तेज़), <b>SAW</b> (दानेदार फ्लक्स के नीचे ढका आर्क — मोटी प्लेटें), <b>Thermit</b> (Al + Fe₂O₃ — रेल पटरी), <b>Spot/Seam Resistance</b> (H = I²Rt — कार शीट बॉडी), <b>Friction / Ultrasonic</b> (Solid-State — बिना पिघलाए)।",
          "<b>Soldering (< 450°C, Pb-Sn) vs Brazing (> 450°C, Cu-Zn Spelter):</b> दोनों में Base Metal नहीं पिघलता और धातु <b>Capillary Action</b> से जोड़ में भरती है।",
          "<b>Hot Working vs Cold Working:</b> Recrystallization Temp से ऊपर = <b>Hot Working</b> (कोई Strain Hardening नहीं, बड़ा विरूपण, खराब फिनिश); नीचे = <b>Cold Working</b> (Strain Hardening ↑, मज़बूती ↑, Ductility ↓, बेहतरीन फिनिश)।",
          "<b>Forming प्रक्रियाएँ:</b> <b>Extrusion</b> (टूथपेस्ट की तरह डाई से दबाना — केवल Compressive Stress, जटिल Cross-section), <b>Wire Drawing</b> (Tensile Stress से तार पतला करना), <b>Deep Drawing</b> (कप/बर्तन बनाना), <b>Coining & Embossing</b>।"
        ],
        "examples": [
          "रेल की पटरी = <b>Thermit Welding</b> | साइकिल का रिम = <b>Seam Welding</b> | LPG सिलेंडर की शीट = <b>Deep Drawing + SAW</b>।"
        ],
        "formulas": [
          "Resistance Welding Heat: H = I² · R · t (Joules)",
          "Arc Welding Power Source: <b>Drooping Characteristics (Constant Current)</b>",
          "Rolling Max Draft (बिना फिसले): Δh_max = μ² · R  (जहाँ R = Roll Radius)",
          "Punching / Blanking Shear Force: F = π · d · t · τ_u  (Perimeter × Thickness × Shear Strength)"
        ],
        "trick": "<b>Blanking बनाम Punching Clearance की 1-सेकंड ट्रिक:</b> जो टुकड़ा तुम्हारे <b>काम का (Useful)</b> है, उसका आकार Exact रखो और <b>Clearance दूसरे पर</b> दो!<br/>• <b>Blanking</b> (कटा टुकड़ा काम का = Die Exact) ⇒ <b>Clearance on Punch</b>!<br/>• <b>Punching</b> (छेद काम का = Punch Exact) ⇒ <b>Clearance on Die</b>!",
        "examFacts": [
          "<b>Gas Welding</b> में ऑक्सीजन सिलेंडर का रंग <b>काला (Black)</b> और एसिटिलीन सिलेंडर का रंग <b>मैरून (Maroon)</b> होता है (Acetylene पर Left-hand Thread होती है ताकि गलती से मिक्स न हो!)।",
          "<b>Fullering</b> (क्रॉस-सेक्शन घटाकर लंबाई बढ़ाना) और <b>Upsetting</b> (लंबाई घटाकर व्यास बढ़ाना — जैसे बोल्ट का सिर) Forging के मुख्य ऑपरेशंस हैं।",
          "<b>Springback</b> (मोड़ने के बाद शीट का थोड़ा वापस खुलना) Cold Bending का दोष है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Acetylene Cylinder</b> में भी Right-Hand Thread मान लेते हैं — ग़लत! सुरक्षा के लिए एसिटिलीन पर <b>Left-Hand Thread</b> होती है!",
          "<b>Trap 2:</b> <b>Extrusion</b> में धातु पर केवल <b>Triaxial Compressive Stress</b> लगता है (इसलिए Brittle धातु भी Extrude हो सकती है), जबकि Wire Drawing में Tensile + Compressive लगता है!"
        ],
        "mcqs": [
          {
            "q": "Blanking ऑपरेशन में Clearance किस पर प्रदान किया जाता है?",
            "opts": [
              "Die पर",
              "Punch पर",
              "दोनों पर आधा-आधा",
              "कोई Clearance नहीं"
            ],
            "ans": 1,
            "exp": "Blanking में Die का आकार सटीक (Blank के बराबर) रखा जाता है और Clearance Punch पर दिया जाता है।"
          },
          {
            "q": "TIG (GTAW) वेल्डिंग में किस प्रकार के इलेक्ट्रोड का उपयोग होता है?",
            "opts": [
              "Consumable Mild Steel",
              "Non-Consumable Tungsten",
              "Consumable Copper",
              "Carbon Rod"
            ],
            "ans": 1,
            "exp": "TIG (Tungsten Inert Gas) में Non-Consumable Tungsten इलेक्ट्रोड और Argon/Helium गैस लगती है।"
          },
          {
            "q": "Brazing और Soldering को अलग करने वाली तापमान सीमा (Temperature Limit) कितनी है?",
            "opts": [
              "250°C",
              "450°C",
              "727°C",
              "1000°C"
            ],
            "ans": 1,
            "exp": "Filler Metal का गलनांक 450°C से नीचे हो तो Soldering, और 450°C से ऊपर (लेकिन Base Metal के गलनांक से नीचे) हो तो Brazing।"
          }
        ],
        "story": "दो लोहे के टुकड़ों को पिघलाकर एक कर देना <b>Welding</b> है। गैस वेल्डिंग में पीतल (Brass) के लिए सबसे गरम <b>Oxidizing Flame</b> और स्टील के लिए <b>Neutral Flame</b> चलता है। रेल की पटरी जोड़ने में <b>Thermit Welding</b> और एल्युमिनियम की पतली शीट में <b>TIG Welding</b> लगती है। बिना चिप काटे धातु को टूथपेस्ट जैसा निचोड़कर आकार देना <b>Extrusion</b> कहलाता है!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "prod_machining",
        "title": "Metal Cutting, Machine Tools & Non-Traditional Machining (मशीनिंग)",
        "subtitle": "Rake Angle • Taylor's Tool Life • Lathe, Shaper, Milling, Grinding • EDM/ECM/USM",
        "diagram": "gears",
        "darkMeme": "💀 Tool Life पर सबसे ज़्यादा असर Cutting Speed (V) का पड़ता है — स्पीड थोड़ी बढ़ाई नहीं कि टूल जलकर राख! बिल्कुल रफ़्तार से सिलेबस भगाने जैसा: बिना समझे तेज़ भागे तो एग्ज़ाम हॉल में दिमाग की Tool Life ख़त्म!",
        "reelHook": "🎯 Non-Traditional Machining के 4 Fixed Questions: EDM = Spark Erosion (Conductive) | ECM = Electrolysis (Zero Tool Wear!) | USM = Brittle/Glass (Abrasive Slurry) | LBM = Micro Holes!",
        "def": "<b>Machining</b> में कटिंग टूल द्वारा अतिरिक्त धातु को चिप्स के रूप में हटाकर सटीक आकार दिया जाता है। कठोर या जटिल धातुओं के लिए <b>Non-Traditional Machining (NTM)</b> उपयोग होती है।",
        "points": [
          "<b>Single Point Tool & Rake Angle:</b> <b>Positive Rake</b> (नरम/Ductile धातु — कम बल), <b>Negative Rake</b> (अत्यंत कठोर/Brittle धातु व Carbide Tools — टूल टिप मज़बूत!), <b>Nose Radius</b> बढ़ाने से Surface Finish सुधरती है।",
          "<b>3 Chips:</b> Continuous (Ductile, High V, High Rake), Discontinuous (Brittle/Cast Iron, Low V), Continuous with BUE (Medium V, High Friction)।",
          "<b>Lathe Machine:</b> <b>3-Jaw Chuck</b> (Self-centering — गोल जॉब), <b>4-Jaw Chuck</b> (Independent — अनियमित जॉब), <b>Lead Screw</b> में <b>Acme Thread (29°)</b>, <b>Half-Nut</b> केवल Threading में लगता है।",
          "<b>Shaper vs Planer:</b> Shaper में <b>Tool</b> चलता है (छोटा जॉब, Quick Return); Planer में <b>Workpiece/Table</b> चलता है (बड़ा जॉब)।",
          "<b>Milling:</b> <b>Up Milling</b> (विपरीत दिशा, चिप 0 → Max, जॉब को ऊपर खींचती है), <b>Down/Climb Milling</b> (समान दिशा, Max → 0, बेहतर फिनिश, Backlash Eliminator चाहिए)। <b>Straddle Milling</b> = 2 साइड कटर से समानांतर सतहें।",
          "<b>Grinding & Superfinishing:</b> <b>Loading</b> (नरम धातु छिद्रों में फँसना), <b>Glazing</b> (दाने चिकने होकर चमकना), <b>Dressing</b> (पुनः तेज़ करना), <b>Truing</b> (सही गोल आकार देना)। <b>Honing</b> (अंदरूनी सिलेंडर बोर की क्रॉस-हैच फिनिश), <b>Lapping</b> (सर्वोच्च सपाट फिनिश)।",
          "<b>Non-Traditional Machining:</b> <b>EDM</b> (Spark Erosion + Dielectric Kerosene — केवल Conductive धातु), <b>ECM</b> (Faraday's Law — <b>Zero Tool Wear</b>, High MRR, Conductive), <b>USM</b> (Ultrasonic + Abrasive — केवल <b>Brittle / Glass / Ceramic</b> के लिए सर्वश्रेष्ठ!)।"
        ],
        "examples": [
          "इंजन सिलेंडर के अंदरूनी बोर को चिकना करने (और तेल रुकने लायक क्रॉस-हैच बनाने) के लिए <b>Honing</b> की जाती है।"
        ],
        "formulas": [
          "Cutting Speed: V = (π · D · N) / 1000  (m/min, जब D mm में हो)",
          "Taylor's Tool Life Equation: V · T^n = C  (HSS: n=0.1–0.15 | Carbide: n=0.25–0.4 | Ceramic: n=0.5–0.7)",
          "Merchant's Circle Relation: 2φ + β − α = 90°  |  Chip Ratio r = t / t_c (< 1)",
          "Tool Life Sensitivity Order: Cutting Velocity (V) > Feed (f) > Depth of Cut (d)"
        ],
        "trick": "<b>NTM (Modern Machining) का 1-लाइन कोड:</b> <b>ECM = Zero Tool Wear</b> (Electrolysis) | <b>EDM = Spark</b> (Dielectric) | <b>USM = Glass/Brittle</b> (Non-conductive भी काटता है!)!",
        "examFacts": [
          "<b>Crater Wear</b> टूल के <b>Rake Face</b> पर (उच्च तापमान/Diffusion से) और <b>Flank Wear</b> टूल के <b>Flank Face</b> पर (घर्षण/Abrasion से) होता है।",
          "<b>Cutting Fluids</b> का कार्य ठंडा करना और लुब्रिकेशन है; Cast Iron की मशीनिंग <b>सूखी (Dry)</b> की जाती है (या कंप्रेस्ड एयर से) क्योंकि ग्रेफ़ाइट खुद लुब्रिकेंट है।",
          "<b>Broaching</b> में एक ही पास (Single Pass) में Roughing व Finishing दोनों एक साथ हो जाती हैं (Keyway काटने हेतु)।"
        ],
        "numericals": [
          {
            "q": "Taylor's Equation V·T^0.5 = C के अनुसार यदि Cutting Speed को आधा (Half) कर दिया जाए, तो Tool Life कितनी गुनी हो जाएगी?",
            "given": "n = 0.5, V₂ = V₁ / 2",
            "formula": "V₁ · T₁^n = V₂ · T₂^n  ⇒  (T₂ / T₁)^0.5 = V₁ / V₂ = 2",
            "sol": "दोनों पक्षों का वर्ग करने पर: T₂ / T₁ = 2² = 4 (Tool Life 4 गुनी हो जाएगी!)",
            "ans": "4 गुनी (4 times)"
          },
          {
            "q": "50 mm व्यास के जॉब को लेथ पर 600 RPM पर टर्न किया जा रहा है। Cutting Speed (m/min में) ज्ञात करें (π = 3.14)।",
            "given": "D = 50 mm, N = 600 RPM",
            "formula": "V = (π · D · N) / 1000",
            "sol": "V = (3.14 × 50 × 600) / 1000 = 3.14 × 30 = 94.2 m/min",
            "ans": "94.2 m/min"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>USM (Ultrasonic Machining)</b> को Ductile धातुओं के लिए बेस्ट समझ लेते हैं — ग़लत! USM केवल <b>Hard & Brittle (Glass, Quartz, Ceramic)</b> के लिए बेस्ट है (Ductile धातु में यह काम नहीं करता)!",
          "<b>Trap 2:</b> लेथ के <b>Lead Screw</b> में Square नहीं, बल्कि <b>Acme Thread (29°)</b> होती है ताकि Half-Nut आसानी से जुड़-अलग हो सके!"
        ],
        "mcqs": [
          {
            "q": "किस Non-Traditional Machining प्रक्रिया में Tool Wear लगभग शून्य (Zero Tool Wear) होता है?",
            "opts": [
              "EDM",
              "ECM (Electrochemical Machining)",
              "USM",
              "AJM"
            ],
            "ans": 1,
            "exp": "ECM में टूल और जॉब के बीच कोई भौतिक संपर्क या स्पार्क नहीं होता (केवल Faraday Electrolysis), इसलिए Tool Wear लगभग शून्य होता है।"
          },
          {
            "q": "लेथ मशीन के Lead Screw पर किस प्रकार की चूड़ी (Thread) कटी होती है?",
            "opts": [
              "V-Thread (60°)",
              "Acme Thread (29°)",
              "Buttress Thread",
              "Knuckle Thread"
            ],
            "ans": 1,
            "exp": "Acme Thread (29° कोण) की मदद से Half-Nut को बिना अटके आसानी से Engage/Disengage किया जा सकता है।"
          },
          {
            "q": "काँच (Glass) और सिरेमिक जैसे कठोर व भंगुर (Brittle) अचालक पदार्थों में छेद करने की सर्वोत्तम विधि कौन-सी है?",
            "opts": [
              "EDM",
              "ECM",
              "USM (Ultrasonic Machining)",
              "Plasma Arc"
            ],
            "ans": 2,
            "exp": "EDM और ECM के लिए धातु का सुचालक (Conductive) होना ज़रूरी है; काँच जैसे Brittle अचालक के लिए USM सर्वोत्तम है।"
          }
        ],
        "story": "बढ़ई जैसे लकड़ी छीलता है, वैसे ही <b>Lathe, Shaper और Milling</b> मशीनें लोहे से चिप्स छीलकर पुर्जे बनाती हैं। स्पीड बहुत तेज़ रखोगे तो टूल जल्दी घिस जाएगा (<b>Taylor's Law: VTⁿ = C</b>)। और जो धातुएँ इतनी कठोर हों कि कोई टूल न काट सके, उन्हें बिजली की चिंगारी (<b>EDM</b>), रसायन (<b>ECM — Zero Tool Wear</b>) या अल्ट्रासोनिक झटकों (<b>USM — काँच हेतु</b>) से काटा जाता है!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "prod_metrology",
        "title": "Limits, Fits, Tolerances & Metrology (सहिष्णुता एवं मापन यंत्र)",
        "subtitle": "Clearance/Transition/Interference • Taylor's Gauge • Vernier/Micrometer • Sine Bar",
        "diagram": "limits_fits",
        "darkMeme": "💀 Interference Fit में Shaft हमेशा Hole से बड़ा होता है, यानी ज़बरदस्ती Press करके फिट करना पड़ता है — ठीक वैसे ही जैसे कुछ लोगों को अपनी लाइफ़ में ज़बरदस्ती फिट करने की कोशिश में दोनों तरफ़ Stress बढ़ जाता है! इसलिए Clearance Fit रखो, सुकून मिलेगा!",
        "reelHook": "🔥 Hole Basis (H) के साथ Shaft अक्षर रट लो: a–h = Clearance Fit | j, k, m, n = Transition Fit | p–z = Interference Fit! और GO Gauge = Maximum Metal Limit!",
        "def": "<b>Metrology</b> सटीक मापन का विज्ञान है। <b>Limits, Fits & Tolerances</b> बड़े पैमाने पर बने पुर्जों की <b>Interchangeability (परस्पर विनिमेयता)</b> सुनिश्चित करते हैं।",
        "points": [
          "<b>Tolerance:</b> Upper Limit − Lower Limit। <b>Allowance:</b> दो जुड़ने वाले पुर्जों के बीच जानबूझकर रखा गया अंतर (<b>Min Hole − Max Shaft</b>; +ve = Clearance, −ve = Interference)।",
          "<b>3 Fits (Hole Basis System — H का Lower Deviation = 0):</b><br/>• <b>Clearance Fit (Shaft a–h):</b> Hole हमेशा Shaft से बड़ा (आसान घुमाव)।<br/>• <b>Transition Fit (Shaft j, k, m, n):</b> कभी Clearance, कभी Interference (Push Fit)।<br/>• <b>Interference Fit (Shaft p–z):</b> Shaft हमेशा Hole से बड़ा (Shrink / Press Fit)।",
          "<b>Taylor's Principle of Gauge Design:</b> <b>GO Gauge</b> को <b>Maximum Metal Limit (MML)</b> पर (Hole का छोटा साइज, Shaft का बड़ा साइज) और <b>NO-GO Gauge</b> को <b>Minimum Metal Limit</b> पर बनाया जाता है।",
          "<b>प्रमुख मापन यंत्र:</b> <b>Vernier Caliper</b> (LC = 0.02 mm), <b>Micrometer</b> (LC = 0.01 mm, Ratchet Stop एकसमान दबाव हेतु), <b>Vernier Bevel Protractor</b> (LC = 5 minutes), <b>Sine Bar</b> (कोण मापन, max 45° तक), <b>Slip Gauges</b> (Wringing द्वारा जुड़ते हैं), <b>Optical Flat</b> (Light Interference द्वारा Flatness), <b>Talysurf / Profilometer</b> (Surface Roughness Ra)।"
        ],
        "examples": [
          "<b>Plug Gauge</b> से अंदरूनी छेद (Hole) और <b>Ring / Snap Gauge</b> से बाहरी शाफ़्ट (Shaft) की तेज़ गो/नो-गो जाँच होती है।"
        ],
        "formulas": [
          "Tolerance = Upper Limit − Lower Limit  |  Allowance = Min Hole − Max Shaft",
          "Vernier LC = 1 MSD − 1 VSD (0.02 mm)  |  Micrometer LC = Pitch / Divs = 0.5/50 = 0.01 mm",
          "Sine Bar: sin θ = (h₂ − h₁) / L  (L = दोनों रोलर्स के केंद्रों की दूरी; θ ≤ 45°)",
          "Standard Tolerance Unit: i = 0.45 ∛D + 0.001 D  (microns में, IT01 से IT16 तक कुल 18 ग्रेड!)"
        ],
        "trick": "<b>GO Gauge याद रखने का फ़ंडा:</b> <b>GO = MML (Maximum Metal)</b>! सोचो — Hole में ज़्यादा लोहा कब होगा जब छेद <b>छोटा</b> हो (Min Hole)! Shaft में ज़्यादा लोहा कब होगा जब शाफ़्ट <b>मोटा</b> हो (Max Shaft)!",
        "examFacts": [
          "<b>Hole Basis System</b> को Shaft Basis से ज़्यादा पसंद किया जाता है क्योंकि अलग-अलग साइज़ के Drill/Reamer खरीदना महँगा पड़ता है, जबकि Shaft को लेथ पर किसी भी साइज़ में टर्न किया जा सकता है।",
          "<b>Three-Wire Method</b> का उपयोग Screw Thread का <b>Effective (Pitch) Diameter</b> सटीक मापने में होता है।",
          "<b>Autocollimator</b> अत्यंत छोटे कोणीय विक्षेपण (Straightness/Flatness) मापने का प्रकाशीय यंत्र है।"
        ],
        "numericals": [
          {
            "q": "एक Hole का साइज 40 (+0.04 / 0.00) mm और Shaft का साइज 40 (−0.02 / −0.05) mm है। Maximum व Minimum Clearance तथा Allowance निकालें।",
            "given": "Hole: Max = 40.04, Min = 40.00 mm.  Shaft: Max = 39.98, Min = 39.95 mm",
            "formula": "Max Cl = Max Hole − Min Shaft ;  Min Cl (Allowance) = Min Hole − Max Shaft",
            "sol": "Max Cl = 40.04 − 39.95 = 0.09 mm.   Min Cl (Allowance) = 40.00 − 39.98 = +0.02 mm (Clearance Fit)",
            "ans": "Max Cl = 0.09 mm, Allowance = +0.02 mm"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Sine Bar</b> की अधिकतम सीमा 60° या 90° मान लेते हैं — ग़लत! सटीक मापन के लिए अधिकतम कोण <b>45°</b> है!",
          "<b>Trap 2:</b> <b>Tolerance</b> और <b>Allowance</b> अलग हैं: Tolerance एक ही पुर्जे की सीमा है, जबकि Allowance दो जुड़ने वाले पुर्जों (Hole & Shaft) का अंतर है!"
        ],
        "mcqs": [
          {
            "q": "Sine Bar का उपयोग अधिकतम कितने डिग्री तक के कोणों को सटीकता से मापने में किया जाता है?",
            "opts": [
              "30°",
              "45°",
              "60°",
              "90°"
            ],
            "ans": 1,
            "exp": "45° के बाद sin θ के मान में बदलाव बहुत कम होने से कोणीय त्रुटि बढ़ जाती है, इसलिए Sine Bar केवल 45° तक ही उपयोग होता है।"
          },
          {
            "q": "Screw Thread का Effective Diameter (Pitch Diameter) मापने की सबसे सटीक विधि कौन-सी है?",
            "opts": [
              "Vernier Caliper",
              "Three-Wire Method",
              "Sine Bar",
              "Feeler Gauge"
            ],
            "ans": 1,
            "exp": "Three-Wire Method (+ Micrometer) द्वारा स्क्रू थ्रेड का Effective/Pitch Diameter अत्यंत सटीकता से मापा जाता है।"
          },
          {
            "q": "H7–p6 किस प्रकार के Fit का उदाहरण है?",
            "opts": [
              "Clearance Fit",
              "Transition Fit",
              "Interference Fit",
              "Loose Running Fit"
            ],
            "ans": 2,
            "exp": "Hole H के साथ Shaft अक्षर p से z तक Interference Fit होते हैं।"
          }
        ],
        "story": "अगर लाखों नट-बोल्ट बन रहे हैं तो कोई भी नट किसी भी बोल्ट पर फिट होना चाहिए — इसी को <b>Interchangeability</b> कहते हैं। इसके लिए हर साइज पर थोड़ी छूट (<b>Tolerance</b>) दी जाती है। <b>GO Gauge</b> चेक करता है कि पुर्जा ज़्यादा मोटा/छोटा न हो (Maximum Metal Limit), और सूक्ष्म माप के लिए <b>Micrometer (0.01 mm)</b> व कोण के लिए <b>Sine Bar (45° तक)</b> लगते हैं।",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)",
        "hasExamNumerical": true
      },
      {
        "id": "prod_industrial",
        "title": "Industrial Engineering — Break-Even, EOQ, ABC & PERT/CPM",
        "subtitle": "No Profit-No Loss • Wilson EOQ • Critical Path • Plant Maintenance",
        "diagram": "thermal_plant",
        "darkMeme": "💀 Break-Even Point (BEP) वह बिंदु है जहाँ न लाभ है न हानि (No Profit, No Loss) — बिल्कुल सरकारी नौकरी की तैयारी के बीच के 2 साल, जहाँ घर से पैसा आता नहीं पर उम्मीद ज़िंदा है! बस BEP पार करते ही सीधा Profit (JE Salary)!",
        "reelHook": "🔥 PERT बनाम CPM का 1-लाइन अंतर: PERT = Probabilistic (3 Time Estimates: t_o, t_m, t_p — नए R&D प्रोजेक्ट) | CPM = Deterministic (1 Time — निर्माण/प्लांट मेंटेनेंस)!",
        "def": "<b>Industrial Engineering</b> संयंत्र के संसाधनों (Man, Machine, Material, Money) के सर्वोत्तम उपयोग, उत्पादन नियंत्रण और रखरखाव (Maintenance) का विज्ञान है।",
        "points": [
          "<b>Break-Even Analysis:</b> <b>Break-Even Point (BEP)</b> वह उत्पादन मात्रा है जहाँ कुल आय = कुल लागत (Fixed Cost + Variable Cost) ⇒ Profit = 0।",
          "<b>EOQ (Economic Order Quantity — Wilson's Formula):</b> वह आदर्श ऑर्डर मात्रा जहाँ <b>Ordering Cost = Inventory Carrying (Holding) Cost</b> होती है (कुल लागत न्यूनतम)।",
          "<b>ABC Inventory Control (Pareto 80-20 Rule):</b> <b>A-Items</b> (~10% संख्या, ~70% मूल्य — सबसे कड़ा कंट्रोल), <b>B-Items</b> (~20% संख्या, ~20% मूल्य), <b>C-Items</b> (~70% संख्या, ~10% मूल्य — ढीला कंट्रोल)।",
          "<b>PERT vs CPM:</b><br/>• <b>PERT:</b> Event-oriented, Probabilistic (3 समय: Optimistic t_o, Most Likely t_m, Pessimistic t_p — <b>Beta Distribution</b>)।<br/>• <b>CPM:</b> Activity-oriented, Deterministic (1 समय, Time-Cost Trade-off / Crashing)।<br/>• <b>Critical Path:</b> नेटवर्क का <b>सबसे लंबा पथ (Longest Path)</b> जिस पर <b>Slack / Float = ZERO</b> होता है!",
          "<b>Plant Maintenance (MPPGCL के लिए ज़रूरी!):</b> 1) <b>Breakdown</b> (खराब होने के बाद मरम्मत), 2) <b>Preventive</b> (समय-समय पर पहले से जांच/ऑयलिंग), 3) <b>Predictive / Condition-Based</b> (Vibration/Temp सेंसर से खराबी का पहले अनुमान — पावर प्लांट टरबाइन हेतु सर्वश्रेष्ठ!)।"
        ],
        "examples": [
          "MPPGCL थर्मल पावर प्लांट में वार्षिक ओवरहॉलिंग <b>CPM (Critical Path Method)</b> से प्लान की जाती है ताकि शटडाउन कम से कम दिनों का हो।"
        ],
        "formulas": [
          "Break-Even Quantity: Q_BEP = Fixed Cost (F) / (Selling Price s − Variable Cost v)",
          "EOQ (Wilson): Q* = √[ (2 · D · C_o) / C_h ]  [जहाँ D = Annual Demand, C_o = Ordering Cost, C_h = Holding Cost]",
          "PERT Expected Time: t_e = (t_o + 4 t_m + t_p) / 6  |  Standard Deviation σ = (t_p − t_o) / 6",
          "Margin of Safety = Actual Sales − Break-Even Sales"
        ],
        "trick": "<b>Critical Path का उल्टा नाम याद रखो:</b> नाम सुनने में 'छोटा' लगता है, लेकिन Critical Path हमेशा नेटवर्क का <b>सबसे लंबा समय लेने वाला पथ (Longest Path, Zero Float)</b> होता है!",
        "examFacts": [
          "<b>Work Study = Method Study + Work Measurement (Time Study)</b>। (F.W. Taylor = Scientific Management के जनक, Frank Gilbreth = Motion Study / Therbligs)।",
          "<b>Gantt Chart</b> का उपयोग उत्पादन शेड्यूलिंग (Production Scheduling) के लिए किया जाता है।",
          "<b>Dummy Activity</b> (डॉटेड तीर) PERT/CPM में केवल तार्किक संबंध दिखाती है — यह <b>कोई समय या संसाधन नहीं लेती</b>!"
        ],
        "numericals": [],
        "traps": [
          "<b>Trap 1:</b> छात्र PERT में <b>t_e = (t_o + t_m + t_p)/3</b> कर देते हैं — ग़लत! बीच वाले Most Likely (t_m) को <b>4 से गुणा</b> करके 6 से भाग देना है: <b>(t_o + 4t_m + t_p)/6</b>!",
          "<b>Trap 2:</b> <b>ABC Analysis</b> वस्तु की संख्या या वज़न पर नहीं, बल्कि उसके <b>वार्षिक उपभोग मूल्य (Annual Usage Value = Demand × Unit Cost)</b> पर आधारित है!"
        ],
        "mcqs": [
          {
            "q": "PERT नेटवर्क में Expected Time (t_e) का सही सूत्र क्या है?",
            "opts": [
              "(t_o + t_m + t_p) / 3",
              "(t_o + 4t_m + t_p) / 6",
              "(t_o + 2t_m + t_p) / 4",
              "(t_p − t_o) / 6"
            ],
            "ans": 1,
            "exp": "Beta Distribution के अनुसार t_e = (t_o + 4t_m + t_p) / 6 और मानक विचलन σ = (t_p − t_o) / 6 होता है।"
          },
          {
            "q": "EOQ (Economic Order Quantity) बिंदु पर कौन-सी दो लागतें आपस में बराबर होती हैं?",
            "opts": [
              "Fixed और Variable Cost",
              "Ordering Cost और Inventory Carrying (Holding) Cost",
              "Selling और Purchase Cost",
              "Labour और Material Cost"
            ],
            "ans": 1,
            "exp": "EOQ वह मात्रा है जहाँ वार्षिक Ordering Cost और Holding Cost बराबर होकर कुल इन्वेंट्री लागत न्यूनतम होती है।"
          },
          {
            "q": "Critical Path पर स्थित गतिविधियों का Slack (Float) कितना होता है?",
            "opts": [
              "अधिकतम",
              "धनात्मक",
              "शून्य (Zero)",
              "ऋणात्मक"
            ],
            "ans": 2,
            "exp": "Critical Path सबसे लंबा पथ है और इस पर कोई अतिरिक्त समय (Float/Slack = 0) नहीं होता।"
          }
        ],
        "story": "फैक्ट्री घाटे में न जाए इसके लिए जितने पीस बेचने पर 'न नफ़ा न नुकसान' हो, वह <b>Break-Even Point</b> है। एक बार में कितना कच्चा माल मँगाएँ कि खर्च सबसे कम आए — यही <b>EOQ</b> है। और किसी बड़े पावर प्लांट ओवरहॉलिंग प्रोजेक्ट का सबसे लंबा व ज़रूरी रास्ता (जिसमें 1 दिन की देरी पूरे प्रोजेक्ट को लेट कर दे) ही <b>Critical Path (Zero Float)</b> है!",
        "estMin": 18,
        "tier": "tier2",
        "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)",
        "formulaOnlyNote": "⚠️ Break-Even, EOQ और PERT (t_e = (t_o+4t_m+t_p)/6) के सीधे फ़ॉर्मूले व कॉन्सेप्ट MCQ में आते हैं!"
      }
    ],
    "tier": "tier2",
    "priorityBadge": "⚡ Tier 2 • Scoring Theory (10-12 Qs)"
  },
  {
    "id": "mp_gk_power",
    "name": "MP GK, MPPGCL Plants & Power Science (MP विशेष व विज्ञान)",
    "icon": "⚡",
    "category": "nontech",
    "weight": "High Non-Tech (10–12 Marks)",
    "topics": [
      {
        "id": "gk_mppgcl_plants",
        "title": "MPPGCL Profile, Thermal, Hydro & Solar Power Plants of MP",
        "subtitle": "HQ Jabalpur • Singaji, Satpura, Sanjay Gandhi, Amarkantak • Rewa Solar",
        "diagram": "mp_power_map",
        "darkMeme": "💀 MPPGCL का पेपर देने जा रहे हो और तुम्हें यही नहीं पता कि 'श्री सिंगाजी प्लांट खंडवा में है और हेडक्वार्टर शक्ति भवन जबलपुर में है', तो समझो तुम बिना टिकट ट्रेन में बैठकर TT को आँख दिखा रहे हो!",
        "reelHook": "🎯 MP की 4 थर्मल ट्रिक — 'सिं-खं, स-बै, सं-उ, अ-अ': सिंगाजी=खंडवा | सतपुड़ा=सारनी (बैतूल) | संजय गांधी=बिरसिंहपुर (उमरिया) | अमरकंटक=चचाई (अनूपपुर)!",
        "def": "<b>MPPGCL (Madhya Pradesh Power Generating Company Limited)</b> मध्य प्रदेश शासन की प्रमुख विद्युत उत्पादन कंपनी है (MPSEB के पुनर्गठन से निर्मित)। इसका मुख्यालय <b>शक्ति भवन, रामपुर, जबलपुर</b> में स्थित है।",
        "points": [
          "<b>1. श्री सिंगाजी ताप विद्युत परियोजना (SSTPP):</b> स्थान — <b>दोंगलिया (मूँदी), जिला खंडवा</b> (इंदिरा सागर जलाशय, नर्मदा नदी)। यह MPPGCL का सबसे बड़ा व आधुनिक <b>Supercritical (2×660 MW + 2×600 MW = 2520 MW)</b> प्लांट है।",
          "<b>2. सतपुड़ा ताप विद्युत गृह (STPS):</b> स्थान — <b>सारनी, जिला बैतूल</b> (स्थापना 1967, USA सहयोग, तवा/सतपुड़ा डैम, पाथाखेड़ा कोयला क्षेत्र)।",
          "<b>3. संजय गांधी ताप विद्युत गृह (SGTPS):</b> स्थान — <b>बिरसिंहपुर, जिला उमरिया</b> (जोहिला नदी, क्षमता 1340 MW)।",
          "<b>4. अमरकंटक ताप विद्युत गृह (ATPS):</b> स्थान — <b>चचाई, जिला अनूपपुर</b> (स्थापना 1965, सोन नदी, सोहागपुर कोयला क्षेत्र)।",
          "<b>MP के प्रमुख जल विद्युत (Hydro) संयंत्र:</b> <b>गांधी सागर</b> (मंदसौर, चंबल नदी — 1960, MP का पहला जल विद्युत केंद्र), <b>बाणसागर टोंस</b> (रीवा/सिरमौर, सोन नदी), <b>इंदिरा सागर</b> (1000 MW, खंडवा, नर्मदा), <b>ओंकारेश्वर</b> (520 MW, खंडवा, नर्मदा), <b>पेंच</b> (छिंदवाड़ा/सिवनी), <b>बरगी / रानी अवंतीबाई</b> (जबलपुर, नर्मदा), <b>राजघाट</b> (बेतवा)।",
          "<b>सौर व अन्य मेगा प्लांट्स:</b> <b>रीवा अल्ट्रा मेगा सोलर (गुढ़, रीवा — 750 MW)</b> (दिल्ली मेट्रो को बिजली), <b>ओंकारेश्वर फ्लोटिंग सोलर</b> (खंडवा — विश्व के बड़े तैरते सोलर प्लांट्स में), <b>विंध्याचल सुपर थर्मल (सिंगरौली — 4760 MW, NTPC — भारत का सबसे बड़ा!)</b>।"
        ],
        "examples": [
          "MP की 3 बिजली वितरण कंपनियाँ (DISCOMs): <b>पूर्व क्षेत्र (जबलपुर)</b>, <b>मध्य क्षेत्र (भोपाल)</b>, <b>पश्चिम क्षेत्र (इंदौर)</b>। ट्रांसमिशन कंपनी = <b>MPPTCL (जबलपुर)</b>।"
        ],
        "formulas": [
          "MPPGCL मुख्यालय: शक्ति भवन, जबलपुर | MP की ऊर्जा राजधानी: सिंगरौली (बैढ़न)",
          "MP का पहला ताप विद्युत गृह: चाँदनी ताप विद्युत गृह (नेपानगर, बुरहानपुर — 1953)",
          "MP का पहला जल विद्युत गृह: गांधी सागर (मंदसौर, चंबल नदी — 1960)"
        ],
        "trick": "<b>MPPGCL बनाम NTPC का सबसे बड़ा ट्रैप:</b> <b>विंध्याचल (सिंगरौली)</b> और <b>गाडरवारा / खरगोन</b> थर्मल प्लांट <b>NTPC</b> के हैं, MPPGCL के नहीं! MPPGCL के 4 मुख्य थर्मल = <b>सिंगाजी, सतपुड़ा, संजय गांधी, अमरकंटक</b>!",
        "examFacts": [
          "<b>चुटका परमाणु विद्युत परियोजना (Chutka Nuclear Power Plant)</b> मध्य प्रदेश के <b>मंडला जिले</b> में प्रस्तावित/निर्माणाधीन है।",
          "MP में सर्वाधिक पवन ऊर्जा (Wind Energy) संयंत्र <b>देवास (जामगोदरानी)</b> और मालवा क्षेत्र में हैं।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'MPPGCL का मुख्यालय' में <b>भोपाल</b> टिक कर देते हैं — ग़लत! बिजली कंपनियों (MPPGCL & MPPTCL) का मुख्यालय <b>शक्ति भवन, जबलपुर</b> में है!",
          "<b>Trap 2:</b> <b>चाँदनी ताप विद्युत गृह (1953)</b> नेपानगर (बुरहानपुर) में अख़बारी कागज़ कारखाने हेतु बना MP का पहला थर्मल प्लांट था!"
        ],
        "table": {
          "headers": [
            "MPPGCL प्लांट",
            "स्थान व जिला",
            "नदी / जल स्रोत",
            "विशेष तथ्य"
          ],
          "rows": [
            [
              "श्री सिंगाजी (SSTPP)",
              "दोंगलिया, खंडवा",
              "इंदिरा सागर (नर्मदा)",
              "2520 MW (Supercritical 660 MW)"
            ],
            [
              "सतपुड़ा (STPS)",
              "सारनी, बैतूल",
              "तवा / सतपुड़ा डैम",
              "1967, USA के सहयोग से"
            ],
            [
              "संजय गांधी (SGTPS)",
              "बिरसिंहपुर, उमरिया",
              "जोहिला नदी",
              "1340 MW क्षमता"
            ],
            [
              "अमरकंटक (ATPS)",
              "चचाई, अनूपपुर",
              "सोन नदी",
              "1965, सोहागपुर कोयला"
            ],
            [
              "गांधी सागर (Hydro)",
              "मंदसौर",
              "चंबल नदी",
              "1960, MP का प्रथम Hydro"
            ]
          ]
        },
        "mcqs": [
          {
            "q": "MPPGCL का मुख्यालय 'शक्ति भवन' किस शहर में स्थित है?",
            "opts": [
              "भोपाल",
              "इंदौर",
              "जबलपुर",
              "ग्वालियर"
            ],
            "ans": 2,
            "exp": "MPPGCL और MPPTCL दोनों का मुख्यालय शक्ति भवन, रामपुर, जबलपुर में है।"
          },
          {
            "q": "संजय गांधी ताप विद्युत गृह (SGTPS) मध्य प्रदेश के किस जिले में स्थित है?",
            "opts": [
              "बैतूल",
              "उमरिया (बिरसिंहपुर)",
              "खंडवा",
              "अनूपपुर"
            ],
            "ans": 1,
            "exp": "संजय गांधी थर्मल प्लांट बिरसिंहपुर, जिला उमरिया में जोहिला नदी के किनारे स्थित है।"
          },
          {
            "q": "मध्य प्रदेश का प्रथम ताप विद्युत गृह (First Thermal Power Plant, 1953) कौन-सा था?",
            "opts": [
              "सतपुड़ा",
              "चाँदनी (नेपानगर)",
              "अमरकंटक",
              "श्री सिंगाजी"
            ],
            "ans": 1,
            "exp": "चाँदनी ताप विद्युत गृह (1953, नेपानगर, बुरहानपुर) MP का पहला थर्मल प्लांट था।"
          }
        ],
        "story": "तुम जिस कंपनी का एग्ज़ाम देने जा रहे हो (<b>MPPGCL</b>), उसका हेडक्वार्टर <b>शक्ति भवन, जबलपुर</b> में है! इसके 4 बड़े कोयला प्लांट्स की कहानी याद कर लो: सबसे नया और विशाल <b>श्री सिंगाजी (खंडवा)</b>, सबसे पुराना बड़ा <b>सतपुड़ा (सारनी, बैतूल)</b>, <b>संजय गांधी (उमरिया)</b> और <b>अमरकंटक (अनूपपुर)</b>। साथ ही <b>रीवा सोलर पार्क</b> से दिल्ली मेट्रो चलती है और <b>सिंगरौली</b> MP की ऊर्जा राजधानी है!",
        "estMin": 15,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 10-12 Marks",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "gk_mp_general",
        "title": "Madhya Pradesh Geography, Rivers, Parks, Culture & Polity",
        "subtitle": "State Symbols • Narmada/Mahi • Tiger Reserves • 3 UNESCO Sites • Dhoopgarh",
        "diagram": "mp_power_map",
        "darkMeme": "💀 MP को 'टाइगर स्टेट' और 'नदियों का मायका' कहा जाता है — और अगर तुम MP से होकर भी धूपगढ़ (1350 m) या माही नदी वाला सवाल गलत कर दो, तो जंगल के टाइगर से ज़्यादा दुख रिजल्ट वाले दिन होगा!",
        "reelHook": "🔥 3 UNESCO स्थल ट्रिक — 'ख-साँ-भी (86-89-03)': खजुराहो (1986) → साँची (1989) → भीमबेटका (2003)! और पश्चिम बहने वाली 3 नदियाँ = नर्मदा, माही, ताप्ती ('नमस्ते')!",
        "def": "मध्य प्रदेश का गठन <b>1 नवंबर 1956</b> (पुनर्गठन 1 नवंबर 2000) को हुआ। क्षेत्रफल (3,08,252 वर्ग किमी) की दृष्टि से यह राजस्थान के बाद भारत का <b>दूसरा सबसे बड़ा राज्य</b> है।",
        "points": [
          "<b>राजकीय प्रतीक:</b> पशु = <b>बारहसिंगा (ब्रेडरी)</b>, पक्षी = <b>दूधराज (शाहबुलबुल)</b>, वृक्ष = <b>बरगद</b>, पुष्प = <b>सफ़ेद लिली</b>, खेल = <b>मलखंब</b>, मछली = <b>महाशीर</b>, फसल = <b>सोयाबीन</b>, नृत्य = <b>राई</b>, नाट्य = <b>माच</b>।",
          "<b>प्रमुख नदियाँ:</b> <b>नर्मदा</b> (अमरकंटक से खंभात की खाड़ी, कुल 1312 km / MP में 1077 km — पश्चिम की ओर, रिफ़्ट वैली, एस्चुअरी बनाती है), <b>चंबल</b> (जानापाव पहाड़ी, इंदौर), <b>सोन</b> (अमरकंटक), <b>बेतवा</b> (कुमरा गाँव, रायसेन — 'MP की गंगा'), <b>माही</b> (धार — कर्क रेखा को 2 बार काटती है!), <b>ताप्ती</b> (मुलताई, बैतूल)।",
          "<b>राष्ट्रीय उद्यान व टाइगर रिज़र्व:</b> <b>कान्हा किसली</b> (मंडला — प्रथम व सबसे बड़ा, 1955), <b>बांधवगढ़</b> (उमरिया — सर्वाधिक बाघ घनत्व, 32 पहाड़ियों से घिरा), <b>कूनो</b> (श्योपुर — नामीबिया/अफ़्रीका चीता प्रोजेक्ट), <b>पन्ना</b> (हीरा + केन नदी), <b>पेंच</b> (मोगली लैंड), <b>सतपुड़ा, माधव, संजय, वन विहार (भोपाल)</b>।",
          "<b>3 UNESCO विश्व धरोहर:</b> खजुराहो (छतरपुर, चंदेल वंश, 1986), साँची स्तूप (रायसेन, अशोक, 1989), भीमबेटका शैलचित्र (रायसेन, 2003)।",
          "<b>खनिज व जलप्रपात:</b> हीरा = <b>पन्ना</b>, ताँबा = <b>मलाजखंड (बालाघाट)</b>, मैंगनीज़ = भरवेली (बालाघाट)। जलप्रपात = धुआँधार (भेड़ाघाट, जबलपुर), चचाई (बीहड़ नदी, रीवा), बहुती (सेलर नदी — MP का सबसे ऊँचा ~198 m)।"
        ],
        "examples": [
          "<b>धूपगढ़ (1350 m)</b> सतपुड़ा की महादेव पहाड़ी (पचमढ़ी, नर्मदापुरम) में स्थित मध्य प्रदेश की सबसे ऊँची चोटी है।"
        ],
        "formulas": [
          "MP विधानसभा = 230  |  लोकसभा = 29  |  राज्यसभा = 11  |  उच्च न्यायालय = जबलपुर (खंडपीठ: इंदौर, ग्वालियर)",
          "कर्क रेखा (Tropic of Cancer): MP के 14 जिलों से होकर गुज़रती है",
          "पड़ोसी राज्य (5): उत्तर प्रदेश, राजस्थान, गुजरात, महाराष्ट्र, छत्तीसगढ़"
        ],
        "trick": "<b>पड़ोसी 5 राज्य और कर्क रेखा 14 जिले!</b> और याद रखो: <b>नर्मदा और ताप्ती</b> डेल्टा नहीं, बल्कि <b>एस्चुअरी (ज्वारनदमुख)</b> बनाती हैं!",
        "examFacts": [
          "मध्य प्रदेश में <b>तानसेन समारोह (ग्वालियर)</b>, <b>खजुराहो नृत्य समारोह</b> और <b>कालिदास समारोह (उज्जैन)</b> प्रमुख सांस्कृतिक उत्सव हैं।",
          "<b>उज्जैन</b> (शिप्रा नदी के तट पर) में हर 12 वर्ष में <b>सिंहस्थ कुंभ</b> लगता है और यहाँ महाकालेश्वर ज्योतिर्लिंग है (दूसरा ज्योतिर्लिंग ओंकारेश्वर, खंडवा में)।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 'MP की गंगा' में नर्मदा टिक कर देते हैं — ध्यान दें: <b>प्रदूषण के आधार पर 'MP की गंगा' = बेतवा</b>, जबकि <b>पवित्रता के आधार पर 'MP की जीवनरेखा' = नर्मदा</b>!",
          "<b>Trap 2:</b> <b>साँची का स्तूप</b> और <b>भीमबेटका</b> भोपाल जिले में नहीं, बल्कि <b>रायसेन जिले</b> में स्थित हैं!"
        ],
        "mcqs": [
          {
            "q": "प्रसिद्ध 'साँची का स्तूप' (UNESCO धरोहर) मध्य प्रदेश के किस जिले में स्थित है?",
            "opts": [
              "भोपाल",
              "विदिशा",
              "रायसेन",
              "सीहोर"
            ],
            "ans": 2,
            "exp": "साँची का स्तूप और भीमबेटका की गुफाएँ दोनों रायसेन जिले में स्थित हैं।"
          },
          {
            "q": "मध्य प्रदेश का प्रसिद्ध ताँबा उत्पादक क्षेत्र 'मलाजखंड' किस जिले में स्थित है?",
            "opts": [
              "पन्ना",
              "बालाघाट",
              "सिंगरौली",
              "कटनी"
            ],
            "ans": 1,
            "exp": "मलाजखंड (ताँबा) और भरवेली (मैंगनीज़) दोनों बालाघाट जिले में स्थित हैं।"
          },
          {
            "q": "कौन-सी नदी कर्क रेखा (Tropic of Cancer) को दो बार काटती है?",
            "opts": [
              "नर्मदा",
              "ताप्ती",
              "माही",
              "चंबल"
            ],
            "ans": 2,
            "exp": "धार जिले से निकलने वाली माही नदी कर्क रेखा को दो बार काटती है।"
          }
        ],
        "story": "मध्य प्रदेश भारत का दिल है (गठन: 1 नवंबर 1956)। यहाँ की जीवनरेखा <b>नर्मदा</b> उल्टी (पूर्व से पश्चिम) बहती है, <b>माही नदी</b> कर्क रेखा को दो बार काटती है, और सबसे ऊँची चोटी <b>धूपगढ़ (1350 m, पचमढ़ी)</b> है। MP के 3 UNESCO सितारे हैं — <b>खजुराहो, साँची स्तूप और भीमबेटका</b>, और <b>कान्हा-बांधवगढ़-पन्ना-कूनो</b> इसे देश का टाइगर स्टेट बनाते हैं!",
        "estMin": 15,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 10-12 Marks",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      },
      {
        "id": "gk_power_science",
        "title": "Indian Power Sector Institutions, Units & Everyday Science",
        "subtitle": "NTPC, BHEL Bhopal, PGCIL • 50 Hz Grid • 1 kWh = 3.6 MJ • Instruments",
        "diagram": "thermal_plant",
        "darkMeme": "💀 भारत में बिजली की Frequency 50 Hz और 1 Unit = 1 kWh = 3.6 MJ होती है — ये नहीं याद तो घर का बिजली का बिल देखकर भी सिर्फ़ रोना ही आएगा, कैलकुलेट नहीं कर पाओगे!",
        "reelHook": "🔥 1 Metric HP = 735.5 Watts (Mechanical में यही पूछते हैं!) | 1 British HP = 746 Watts | Electricity Act = 2003!",
        "def": "MPPGCL के Non-Tech भाग में भारतीय विद्युत क्षेत्र के संस्थान, ऊर्जा नवीकरणीय लक्ष्य और सामान्य विज्ञान के मूल मात्रक व यंत्रों से सीधे प्रश्न पूछे जाते हैं।",
        "points": [
          "<b>भारतीय बिजली ग्रिड:</b> मानक आवृत्ति = <b>50 Hz</b> (±0.5 Hz बैंड), घरेलू सिंगल-फ़ेज़ सप्लाई = <b>230 V, 50 Hz AC</b>, थ्री-फ़ेज़ = <b>415 V</b>।",
          "<b>प्रमुख ऊर्जा संस्थान:</b> <b>NTPC</b> (1975, सबसे बड़ी थर्मल कंपनी), <b>BHEL</b> (भोपाल यूनिट — ब्रिटेन के सहयोग से, हैवी टरबाइन/ट्रांसफॉर्मर), <b>PGCIL</b> (Power Grid — नेशनल ग्रिड), <b>NHPC</b> (हाइड्रो), <b>NPCIL</b> (परमाणु), <b>CEA</b> (Central Electricity Authority)।",
          "<b>Electricity Act 2003:</b> इसके अंतर्गत राज्य बिजली बोर्डों का विभाजन Generation (MPPGCL), Transmission (MPPTCL) व Distribution (DISCOMs) में हुआ।",
          "<b>महत्वपूर्ण विज्ञान मात्रक व यंत्र:</b> <b>Pyrometer</b> (>1000°C भट्ठी ताप), <b>Tachometer</b> (शाफ़्ट RPM), <b>Anemometer</b> (हवा का वेग), <b>Hygrometer</b> (वायु आर्द्रता), <b>Hydrometer</b> (द्रव का आपेक्षिक घनत्व / Specific Gravity), <b>Barometer</b> (वायुमंडलीय दाब)।"
        ],
        "examples": [
          "अगर घर में 1000 W का हीटर 1 घंटे चलता है, तो ठीक <b>1 Unit (1 kWh = 3.6 × 10⁶ Joules)</b> बिजली खर्च होती है।"
        ],
        "formulas": [
          "1 Unit = 1 kWh = 3.6 MJ = 3.6 × 10⁶ Joules",
          "1 Metric HP = 735.5 Watts  |  1 British (Electrical) HP = 746 Watts",
          "1 Bar = 10⁵ Pa = 100 kPa  |  1 Calorie = 4.186 Joules",
          "Ohm's Law: V = I · R  |  Power P = V · I · cos φ  (AC में cos φ = Power Factor)"
        ],
        "trick": "<b>Hygrometer vs Hydrometer कभी मिक्स मत करना:</b> Hy<b>g</b>rometer = <b>G</b>as/हवा की नमी (Humidity) | Hy<b>d</b>rometer = <b>D</b>ensity (द्रव का घनत्व)!",
        "examFacts": [
          "<b>Solar Cell (Photovoltaic)</b> प्रकाश ऊर्जा को सीधे <b>DC विद्युत ऊर्जा</b> में बदलता है (अर्धचालक = Silicon)।",
          "<b>Transformer</b> केवल <b>AC (Alternating Current)</b> पर कार्य करता है (Faraday's Mutual Induction), DC पर इसकी वाइंडिंग जल जाएगी!",
          "<b>Superheater, Boiler, Condenser</b> आदि की जाँच के लिए <b>Ultrasonic Testing (NDT)</b> उपयोग होती है।"
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र <b>Hydrometer</b> को आर्द्रता (Humidity) मापने वाला यंत्र मान लेते हैं — ग़लत! आर्द्रता = <b>Hygrometer</b>, द्रव घनत्व = <b>Hydrometer</b>!",
          "<b>Trap 2:</b> <b>Transformer</b> Frequency (50 Hz) को कभी नहीं बदलता — यह केवल Voltage और Current को बदलता है!"
        ],
        "mcqs": [
          {
            "q": "BHEL (भारत हेवी इलेक्ट्रिकल्स लिमिटेड) का मध्य प्रदेश में विशाल कारखाना कहाँ स्थित है?",
            "opts": [
              "इंदौर",
              "भोपाल",
              "जबलपुर",
              "रीवा"
            ],
            "ans": 1,
            "exp": "BHEL की भोपाल इकाई (ब्रिटेन के सहयोग से स्थापित) देश के सबसे बड़े भारी विद्युत उपकरण कारखानों में से एक है।"
          },
          {
            "q": "द्रवों का आपेक्षिक घनत्व (Specific Gravity) मापने के लिए किस यंत्र का उपयोग किया जाता है?",
            "opts": [
              "Hygrometer",
              "Hydrometer",
              "Anemometer",
              "Pyrometer"
            ],
            "ans": 1,
            "exp": "ट्रिक: Hydrometer = Density (द्रव घनत्व), Hygrometer = Humidity (हवा की नमी)।"
          },
          {
            "q": "1 Metric Horsepower (HP) कितने वॉट (Watts) के बराबर होता है?",
            "opts": [
              "735.5 W",
              "746 W",
              "1000 W",
              "550 W"
            ],
            "ans": 0,
            "exp": "1 Metric HP = 735.5 W (मैकेनिकल इंजीनियरिंग मानक) और 1 British HP = 746 W होता है।"
          }
        ],
        "story": "हमारे देश का पूरा बिजली ग्रिड <b>50 Hz</b> की धड़कन पर चलता है। घर के मीटर में जो <b>1 Unit</b> बिल आता है, वो असल में <b>1 kWh = 3.6 × 10⁶ Joules</b> ऊर्जा होती है। भोपाल का विशाल <b>BHEL</b> प्लांट टरबाइन-ट्रांसफॉर्मर बनाता है और <b>Electricity Act 2003</b> ने ही बिजली बोर्ड को Generation (MPPGCL), Transmission और Distribution में बाँटा!",
        "estMin": 15,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 10-12 Marks",
        "hasExamNumerical": false,
        "formulaOnlyNote": "📌 इस टॉपिक से MPPGCL JE में न्यूमेरिकल नहीं, सीधे कॉन्सेप्ट, तथ्य और Exam Trap वाले सवाल पूछे जाते हैं।"
      }
    ],
    "tier": "nontech",
    "priorityBadge": "🎯 Non-Tech • Easy 10-12 Marks"
  },
  {
    "id": "reasoning_aptitude",
    "name": "Reasoning & Quantitative Aptitude (तर्कशक्ति व अंकगणित)",
    "icon": "🧠",
    "category": "nontech",
    "weight": "High Non-Tech (13–15 Marks)",
    "topics": [
      {
        "id": "ra_reasoning_core",
        "title": "Number Series, Coding-Decoding, Blood Relation & Direction",
        "subtitle": "EJOTY + Opposite Letters • Pythagoras Triplets • Family Tree Shortcut",
        "darkMeme": "💀 Blood Relation के सवालों में लिखा होता है: 'एक तस्वीर की तरफ़ इशारा करते हुए मोहन ने कहा — इसके मामा के पिता मेरी माँ के इकलौते ससुर हैं!' भाई, इतनी कॉम्प्लिकेटेड तो हमारी रिश्तेदारी भी नहीं होती — बस 3 लाइन का Family Tree बनाओ और 10 सेकंड में काम तमाम!",
        "reelHook": "🎯 Direction का जादुई शॉर्टकट: 1 Left Turn और 1 Right Turn आपस में कट जाते हैं! अगर सवाल में 4 बार Right मुड़ने को बोला है, तो आदमी घूमकर ठीक उसी दिशा में आ गया!",
        "def": "MPPGCL के 25 अंक के Non-Tech सेक्शन में <b>General Reasoning</b> सबसे आसान और 100% सटीक नंबर दिलाने वाला भाग है। सही पैटर्न और शॉर्टकट से 20 सेकंड में सवाल हल होता है।",
        "points": [
          "<b>Number Series के 5 प्रमुख पैटर्न:</b> 1) अंतर / Double Difference, 2) वर्ग/घन (±1, ±n), 3) Prime Numbers (2,3,5,7,11,13,17,19,23,29), 4) Multiply + Add (×2+1, ×3−2), 5) Alternate (दो मिक्स सीरीज़)।",
          "<b>Coding-Decoding (EJOTY = 5, 10, 15, 20, 25):</b> किसी भी अक्षर का Opposite निकालने हेतु <b>27 − Position</b> करें (जैसे G=7 ⇒ 27−7 = 20 = T)।",
          "<b>Direction Sense:</b> North (ऊपर), South (नीचे), East (दाएँ), West (बाएँ)। <b>Shadow Trick (सुबह सूरज East में ⇒ परछाई West में; शाम को सूरज West में ⇒ परछाई East में!)</b>।",
          "<b>Blood Relations:</b> पीढ़ी दर पीढ़ी चिह्न बनाएँ: Male (+), Female (−), पति-पत्नी (⇔), भाई-बहन (—)।"
        ],
        "examples": [
          "यदि सुबह के समय दो दोस्त आमने-सामने खड़े हैं और A की परछाई ठीक उसके <b>दाईं (Right)</b> ओर गिर रही है, तो चूँकि सुबह परछाई West में होती है ⇒ West उसके Right में है ⇒ A का मुँह <b>South (दक्षिण)</b> की ओर है!"
        ],
        "formulas": [
          "Opposite Letter = 27 − Letter Position",
          "Pythagoras Triplets (सीधे रट लो!): (3,4,5) | (5,12,13) | (6,8,10) | (7,24,25) | (8,15,17) | (9,12,15)",
          "1 Right = +90° Clockwise  |  1 Left = −90° Anti-Clockwise  |  4 Right = 0° (Same Direction)"
        ],
        "trick": "<b>Opposite Letters की देसी ट्रिक:</b> <b>A-Z</b> (Aaj), <b>B-Y</b> (Boy), <b>C-X</b> (Six), <b>D-W</b> (Doodh-Wala), <b>E-V</b> (Evening), <b>F-U</b> (Full), <b>G-T</b> (GT Road), <b>H-S</b> (High School), <b>I-R</b> (Indian Rail), <b>J-Q</b> (Jungle Queen), <b>K-P</b> (Kanpur), <b>L-O</b> (Love), <b>M-N</b> (Man)!",
        "examFacts": [
          "जब श्रृंखला की संख्याएँ बहुत तेज़ी से बढ़ें, तो सबसे पहले <b>गुणा (×) या वर्ग/घन</b> जाँचें; धीरे बढ़ें तो <b>Difference</b> निकालें।",
          "Analogy व Odd-One-Out में पहले <b>Prime → Square/Cube → Multiply → Digit Sum</b> क्रम में जाँचें।"
        ],
        "numericals": [
          {
            "q": "श्रृंखला में अगली संख्या क्या होगी: 4, 9, 19, 39, 79, ?",
            "given": "Series: 4, 9, 19, 39, 79, ?",
            "formula": "पैटर्न पहचानें (×2 + 1)",
            "sol": "4×2+1 = 9;  9×2+1 = 19;  19×2+1 = 39;  39×2+1 = 79;  79×2+1 = 159",
            "ans": "159"
          },
          {
            "q": "अमित उत्तर की ओर 5 km चला, फिर दाएँ मुड़कर 12 km पूर्व चला। वह प्रारंभिक बिंदु से कितनी न्यूनतम दूरी पर है?",
            "given": "x = 12 km (East), y = 5 km (North)",
            "formula": "d = √(x² + y²)  [Triplet: 5, 12, 13]",
            "sol": "d = √(5² + 12²) = √(25 + 144) = √169 = 13 km",
            "ans": "13 km (North-East)"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> Blood Relation में नाम (जैसे 'सोनू' या 'किरण') देखकर कभी भी Gender (लड़का/लड़की) मानकर मत चलना — जब तक प्रश्न में साफ न लिखा हो!",
          "<b>Trap 2:</b> संख्या <b>1 (One)</b> Prime Number <b>नहीं</b> है — सबसे छोटी अभाज्य संख्या <b>2</b> है!"
        ],
        "mcqs": [
          {
            "q": "यदि किसी कूट भाषा में MAN को 28 लिखा जाता है, तो PEN को क्या लिखा जाएगा?",
            "opts": [
              "32",
              "35",
              "38",
              "40"
            ],
            "ans": 1,
            "exp": "M(13)+A(1)+N(14) = 28। इसी प्रकार P(16)+E(5)+N(14) = 35।"
          },
          {
            "q": "श्रृंखला पूरी करें: 1, 8, 27, 64, 125, ?",
            "opts": [
              "196",
              "216",
              "225",
              "256"
            ],
            "ans": 1,
            "exp": "यह लगातार घन (Cubes) हैं: 1³, 2³, 3³, 4³, 5³, 6³ = 216।"
          },
          {
            "q": "एक व्यक्ति पूर्व (East) की ओर मुँह करके खड़ा है। वह 3 बार दाएँ (Right) और 1 बार बाएँ (Left) मुड़ता है। अब उसका मुँह किस दिशा में है?",
            "opts": [
              "पूर्व (East)",
              "पश्चिम (West)",
              "उत्तर (North)",
              "दक्षिण (South)"
            ],
            "ans": 1,
            "exp": "3R − 1L = 2R = 180° उल्टा! East का 180° उल्टा = West (पश्चिम)।"
          }
        ],
        "story": "रीजनिंग में दिमाग़ को भारी नहीं, तेज़ चलाना है! <b>Number Series</b> में पहले अंतर (Difference) देखो, अचानक उछले तो गुणा/वर्ग देखो। <b>Coding</b> में EJOTY (5,10,15,20,25) और 27 से घटाकर उल्टा अक्षर निकालो। <b>Direction</b> में Left-Right काट दो और (3,4,5), (5,12,13) ट्रिपलेट्स से 5 सेकंड में दूरी निकाल लो!",
        "estMin": 20,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 13-15 Marks",
        "hasExamNumerical": true
      },
      {
        "id": "ra_syllogism_clock",
        "title": "Syllogism, Ranking, Clock, Calendar & Dice (घड़ी, कैलेंडर व पासा)",
        "subtitle": "Venn Rules • Clock θ=|30H−5.5M| • Mirror 11:60 • Odd Days • Standard Dice",
        "darkMeme": "💀 Syllogism में लिखा होता है: 'सभी कुत्ते बिल्लियाँ हैं, कुछ बिल्लियाँ हाथी हैं!' अगर यहाँ अपना असली दिमाग (Common Sense) लगाया तो नंबर गया — कथन को ही भगवान मानकर Venn Diagram बनाओ!",
        "reelHook": "🔥 घड़ी की 2-सेकंड ट्रिक: Mirror Image = 11:60 से घटाओ | Water Image = 18:30 से घटाओ | सुइयों के बीच कोण = |30H − 5.5M|!",
        "def": "Syllogism (Venn Diagram), Ranking, Clock, Calendar और Dice से MPPGCL/SSC में हर बार 3–5 तेज़ और पक्के अंक वाले सवाल आते हैं।",
        "points": [
          "<b>Syllogism:</b> केवल दिए गए कथन को 100% सत्य मानें। <b>Either-Or की 3 शर्तें:</b> दोनों निष्कर्ष गलत हों, दोनों में समान तत्व हों, और एक Positive + एक Negative (Some + No या Some + Some Not) हो।",
          "<b>Ranking:</b> <b>Total = Left + Right − 1</b>। दो व्यक्तियों के बीच स्थान बदलकर नया स्थान पूछें तो सीधा अंतर जोड़ दें।",
          "<b>Clock (घड़ी):</b> 12 घंटे में दोनों सुइयाँ <b>11 बार 0° (मिलती हैं)</b>, <b>11 बार 180° (विपरीत)</b> और <b>22 बार 90° (समकोण)</b> बनाती हैं। (24 घंटे में दोगुना: 22, 22, 44!)।",
          "<b>Calendar:</b> सामान्य वर्ष (365 दिन) = <b>1 Odd Day</b>; लीप वर्ष (366 दिन) = <b>2 Odd Days</b>। शताब्दी वर्ष (1700, 1800, 1900) केवल <b>400 से विभाज्य</b> होने पर ही लीप वर्ष होते हैं (2000 लीप है, 1900 नहीं!)।",
          "<b>Dice (पासा):</b> <b>Standard Dice</b> में विपरीत फलकों का योग हमेशा <b>7</b> होता है (1↔6, 2↔5, 3↔4)। <b>One-Common Face Rule:</b> कॉमन अंक से Clockwise घूमकर विपरीत अंक लिख दें!"
        ],
        "examples": [
          "100 साल में <b>5 Odd Days</b>, 200 में <b>3</b>, 300 में <b>1</b>, और 400 साल में <b>0 Odd Days</b> होते हैं — इसलिए किसी भी शताब्दी का अंतिम दिन <b>मंगल, गुरु या शनिवार कभी नहीं हो सकता!</b>"
        ],
        "formulas": [
          "Clock Angle: θ = | 30·H − 5.5·M |  (यदि θ > 180°, तो 360° − θ लें)",
          "Clock Mirror Image = 11:60 − Given Time  |  Water Image = 18:30 − Given Time",
          "Ranking: Total = L + R − 1  |  Right = Total − Left + 1"
        ],
        "trick": "<b>कैलेंडर का अंतिम दिन (Century Last Day) ट्रिक — '5-3-1-0':</b> 100 yr = 5 (Fri), 200 yr = 3 (Wed), 300 yr = 1 (Mon), 400 yr = 0 (Sun)! यानी शताब्दी का आखिरी दिन सिर्फ़ <b>Fri, Wed, Mon, Sun</b> ही हो सकता है!",
        "examFacts": [
          "सामान्य वर्ष में <b>1 जनवरी और 31 दिसंबर</b> को हमेशा <b>एक ही दिन</b> होता है (लीप वर्ष में 31 दिसंबर को +1 दिन अगला होता है)।",
          "घड़ी की मिनट की सुई 1 मिनट में <b>6°</b> और घंटे की सुई 1 मिनट में <b>0.5°</b> घूमती है (सापेक्ष गति = 5.5°/मिनट)।"
        ],
        "numericals": [
          {
            "q": "घड़ी में 5 बजकर 10 मिनट (5:10) पर दोनों सुइयों के बीच का कोण (Angle) ज्ञात करें।",
            "given": "H = 5, M = 10",
            "formula": "θ = | 30·H − 5.5·M |",
            "sol": "θ = | 30×5 − 5.5×10 | = | 150 − 55 | = 95°",
            "ans": "95°"
          },
          {
            "q": "40 छात्रों की कक्षा में राहुल ऊपर से 15वें स्थान पर है। नीचे से उसका स्थान क्या होगा?",
            "given": "Total = 40, Top = 15",
            "formula": "Bottom = Total − Top + 1",
            "sol": "Bottom = 40 − 15 + 1 = 26वाँ स्थान",
            "ans": "26वाँ स्थान"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> छात्र 12 घंटे में घड़ी की सुइयों के मिलने की संख्या <b>12 बार</b> टिक कर देते हैं — ग़लत! 11 और 1 के बीच केवल 12 बजे ही मिलती हैं, इसलिए 12 घंटे में <b>11 बार</b> (और 24 घंटे में 22 बार)!",
          "<b>Trap 2:</b> <b>1900</b> चार से विभाज्य है फिर भी <b>लीप वर्ष नहीं है</b> क्योंकि शताब्दी वर्ष को 400 से भाग जाना चाहिए!"
        ],
        "mcqs": [
          {
            "q": "24 घंटे (1 दिन) में घड़ी की दोनों सुइयाँ कितनी बार समकोण (90°) बनाती हैं?",
            "opts": [
              "22 बार",
              "24 बार",
              "44 बार",
              "48 बार"
            ],
            "ans": 2,
            "exp": "12 घंटे में 22 बार और 24 घंटे में 44 बार दोनों सुइयाँ 90° का कोण बनाती हैं।"
          },
          {
            "q": "यदि घड़ी में 7:25 बजे हैं, तो दर्पण (Mirror Image) में क्या समय दिखेगा?",
            "opts": [
              "4:35",
              "5:35",
              "4:25",
              "5:25"
            ],
            "ans": 0,
            "exp": "11:60 − 7:25 = 4:35।"
          },
          {
            "q": "किसी सामान्य वर्ष (Non-Leap Year) में यदि 1 जनवरी को सोमवार है, तो उसी वर्ष 31 दिसंबर को कौन-सा दिन होगा?",
            "opts": [
              "रविवार",
              "सोमवार",
              "मंगलवार",
              "बुधवार"
            ],
            "ans": 1,
            "exp": "सामान्य वर्ष का पहला दिन (1 Jan) और अंतिम दिन (31 Dec) सदैव समान (सोमवार) होता है।"
          }
        ],
        "story": "<b>Syllogism</b> में अपना लॉजिक घर रखकर आओ — कथन में कुत्ते को बिल्ली बोला है तो गोला (Venn Diagram) वैसे ही बनाओ! घड़ी का कोण हमेशा <b>|30H − 5.5M|</b> से और Mirror Image सीधे <b>11:60</b> से घटाकर निकलती है। कैलेंडर में 400 से न कटने वाली शताब्दी (जैसे 1900) कभी लीप वर्ष नहीं होती!",
        "estMin": 20,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 13-15 Marks",
        "hasExamNumerical": true
      },
      {
        "id": "ra_percentage_ratio",
        "title": "Percentage, Profit-Loss, Ratio, Proportion & SI/CI (प्रतिशत व ब्याज)",
        "subtitle": "Fraction Table • Successive % • x²/100 Loss Rule • 2-Yr & 3-Yr CI-SI Shortcut",
        "darkMeme": "💀 किसी चीज़ का दाम पहले +20% बढ़ाओ और फिर −20% डिस्काउंट दे दो — ग्राहक खुश हो जाता है कि 'बड़ा ऑफर मिला', पर असल में दुकानदार/सिस्टम की गणित से −4% का फ़र्क़ आ जाता है! प्रतिशत की यही माया है!",
        "reelHook": "🔥 2 साल के CI − SI का 5-सेकंड फ़ॉर्मूला: Diff = P × (R/100)²! बिना चक्रवृद्धि ब्याज निकाले सीधे 1 लाइन में उत्तर!",
        "def": "प्रतिशत, अनुपात, लाभ-हानि और ब्याज के सवाल हर परीक्षा के अंकगणित भाग के 60% हिस्से को कवर करते हैं।",
        "points": [
          "<b>Fraction Table (स्पीड बूस्टर):</b> 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%, 1/10=10%, 1/11=9.09%, 1/12=8.33%।",
          "<b>Profit & Loss:</b> Profit/Loss % हमेशा <b>CP (क्रय मूल्य)</b> पर, और Discount % हमेशा <b>MP (अंकित मूल्य)</b> पर निकलता है।",
          "<b>बेईमान दुकानदार (Dishonest Shopkeeper):</b> Profit % = [ (त्रुटि / गलत तोल) × 100 ] (जैसे 1000g की जगह 800g तोला ⇒ 200/800 × 100 = <b>25% लाभ</b>!)।",
          "<b>Ratio & Proportion:</b> यदि a : b :: c : d तो <b>a × d = b × c</b>। <b>Mean Proportional</b> (a, b) = <b>√(ab)</b>; <b>Third Proportional</b> (a, b) = <b>b² / a</b>।"
        ],
        "examples": [
          "यदि A की आय B से 25% (+1/4) अधिक है, तो B की आय A से 1/(4+1) = 1/5 = <b>20% कम</b> होगी — पेन उठाने की भी ज़रूरत नहीं!"
        ],
        "formulas": [
          "Successive % Change: Net % = x + y + (x · y / 100)",
          "समान SP पर एक पर +x% लाभ व दूसरे पर −x% हानि ⇒ हमेशा हानि = (x² / 100)%",
          "CP / MP Relation: CP / MP = (100 − Discount%) / (100 + Profit%)",
          "Simple Interest: SI = (P · R · T) / 100  |  2-Year CI − SI = P · (R / 100)²"
        ],
        "trick": "<b>CP और MP का ब्रह्मास्त्र अनुपात:</b> <b>CP : MP = (100 − D%) : (100 + P%)</b>! (जैसे 10% छूट देकर भी 20% लाभ चाहिए ⇒ CP:MP = 90 : 120 = 3 : 4 — 5 सेकंड में उत्तर!)",
        "examFacts": [
          "Compound Interest में यदि राशि T वर्षों में <b>k गुनी</b> होती है, तो 2T वर्षों में <b>k² गुनी</b> और 3T वर्षों में <b>k³ गुनी</b> हो जाएगी!",
          "Simple Interest में धन दोगुना होने पर R × T = 100 होता है।"
        ],
        "numericals": [
          {
            "q": "एक दुकानदार 1 kg (1000 g) की जगह 800 g के गलत बाट का उपयोग करता है। उसका वास्तविक लाभ प्रतिशत क्या है?",
            "given": "सही तोल = 1000 g, गलत तोल = 800 g ⇒ त्रुटि = 200 g",
            "formula": "Profit % = (त्रुटि / गलत तोल) × 100",
            "sol": "Profit % = (200 / 800) × 100 = (1/4) × 100 = 25%",
            "ans": "25%"
          },
          {
            "q": "₹8000 पर 5% वार्षिक दर से 2 वर्षों के चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर निकालें।",
            "given": "P = ₹8000, R = 5%, T = 2 वर्ष",
            "formula": "CI − SI = P × (R / 100)²",
            "sol": "अंतर = 8000 × (5/100)² = 8000 × (1/400) = ₹20",
            "ans": "₹20"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> बेईमान दुकानदार के सवाल में नीचे 1000 g नहीं, बल्कि हमेशा <b>जितना माल उसने वास्तव में दिया (800 g)</b> वही रखना है!",
          "<b>Trap 2:</b> जब दो वस्तुएँ <b>समान विक्रय मूल्य (Same SP)</b> पर (+x% और −x%) बिकें तो हमेशा हानि (x²/100)% होती है; पर यदि <b>समान क्रय मूल्य (Same CP)</b> हो, तो <b>No Profit No Loss (0%)</b> होता है!"
        ],
        "mcqs": [
          {
            "q": "दो घड़ियाँ प्रत्येक ₹990 में बेची गईं — एक पर 10% लाभ और दूसरी पर 10% हानि हुई। पूरे सौदे में क्या हुआ?",
            "opts": [
              "न लाभ न हानि",
              "1% लाभ",
              "1% हानि",
              "2% हानि"
            ],
            "ans": 2,
            "exp": "समान SP पर +x% और −x% ⇒ हमेशा हानि = x²/100 = 10²/100 = 1% हानि।"
          },
          {
            "q": "9 और 16 का मध्यानुपाती (Mean Proportional) क्या होगा?",
            "opts": [
              "12",
              "12.5",
              "14",
              "10"
            ],
            "ans": 0,
            "exp": "Mean Proportional = √(a·b) = √(9 × 16) = √144 = 12।"
          },
          {
            "q": "यदि किसी संख्या को पहले 10% बढ़ाया जाए और फिर 10% बढ़ाया जाए, तो कुल वृद्धि कितनी होगी?",
            "opts": [
              "20%",
              "21%",
              "19%",
              "22%"
            ],
            "ans": 1,
            "exp": "Net % = 10 + 10 + (10×10)/100 = 20 + 1 = 21%।"
          }
        ],
        "story": "प्रतिशत को हमेशा भिन्न (Fraction — जैसे 25% = 1/4, 20% = 1/5) में बदल दो, आधा सवाल वहीं ख़त्म! लाभ-हानि हमेशा CP पर और छूट हमेशा MP पर होती है। और 2 साल के चक्रवृद्धि व साधारण ब्याज का अंतर बिना लंबी गणना के सीधे <b>P(R/100)²</b> से 5 सेकंड में निकल आता है!",
        "estMin": 20,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 13-15 Marks",
        "hasExamNumerical": true
      },
      {
        "id": "ra_time_work_speed",
        "title": "Time & Work, Pipes-Cisterns, Speed-Distance-Train & Averages",
        "subtitle": "LCM Efficiency • MDH Formula • 5/18 & 18/5 • Relative Speed • Boats",
        "darkMeme": "💀 Time & Work के सवालों में 'A ने काम शुरू किया और 2 दिन बाद भाग गया, फिर B अकेला रोते-रोते पूरा करता है' — बिल्कुल हमारे कॉलेज प्रोजेक्ट्स की सच्ची कहानी! बस दिनों का LCM निकालो और 10 सेकंड में काम पूरा करो!",
        "reelHook": "🎯 Average Speed का सबसे बड़ा ट्रैप: A→B 40 km/h और वापस B→A 60 km/h की औसत चाल (40+60)/2 = 50 km/h नहीं होती — हमेशा 2xy/(x+y) = 48 km/h होती है!",
        "def": "<b>LCM Method</b> से Time & Work और Pipes & Cisterns के प्रश्न बिना भिन्न के तुरंत हल होते हैं। ट्रेन, नाव-धारा व औसत के लिए मानक शॉर्टकट फ़ॉर्मूले लगते हैं।",
        "points": [
          "<b>LCM Method (Time & Work):</b> Total Work = दिनों का LCM | Efficiency = Work ÷ दिन | समय = Work ÷ कुल Efficiency।",
          "<b>MDH Formula:</b> <b>(M₁ · D₁ · H₁) / W₁ = (M₂ · D₂ · H₂) / W₂</b>।",
          "<b>Pipes & Cisterns:</b> भरने वाला पाइप (+ Efficiency) और खाली करने वाला पाइप/छेद (− Efficiency)।",
          "<b>Speed & Trains:</b> <b>km/h → m/s (× 5/18)</b> | <b>m/s → km/h (× 18/5)</b>। खंभे/आदमी को पार करने में दूरी = ट्रेन की लंबाई (L); पुल/प्लेटफ़ॉर्म को पार करने में दूरी = <b>L_train + L_platform</b>।",
          "<b>Relative Speed:</b> विपरीत दिशा (Opposite) = <b>S₁ + S₂</b> | एक ही दिशा (Same) = <b>|S₁ − S₂|</b>।",
          "<b>Boat & Stream:</b> धारा के साथ (Downstream D) = B + S; धारा के विपरीत (Upstream U) = B − S ⇒ शांत जल में नाव <b>B = (D+U)/2</b>, धारा <b>S = (D−U)/2</b>।"
        ],
        "examples": [
          "क्रमागत (AP) संख्याओं का औसत हमेशा <b>बीच वाली संख्या</b> या <b>(पहली + आखिरी) / 2</b> होता है — जैसे 1 से 99 तक का औसत = (1+99)/2 = <b>50</b>!"
        ],
        "formulas": [
          "A व B मिलकर: Time = (A × B) / (A + B)  |  यदि A+B और A दिया हो तो B = (AB) / (A − B)",
          "MDH: (M₁ D₁ H₁) / W₁ = (M₂ D₂ H₂) / W₂",
          "Same Distance Average Speed = (2 · x · y) / (x + y)",
          "Boat Speed B = (D + U) / 2  |  Stream Speed S = (D − U) / 2"
        ],
        "trick": "<b>5/18 बनाम 18/5 का 1-सेकंड नियम:</b> छोटी इकाई (<b>m/s</b>) चाहिए ⇒ <b>छोटा 5 ऊपर (×5/18)</b>! बड़ी इकाई (<b>km/h</b>) चाहिए ⇒ <b>बड़ा 18 ऊपर (×18/5)</b>!",
        "examFacts": [
          "यदि किसी व्यक्ति की चाल <b>a : b</b> अनुपात में बदलती है, तो समान दूरी तय करने में समय ठीक उल्टे अनुपात <b>b : a</b> में बदलता है!",
          "यदि सभी संख्याओं में k जोड़ा/घटाया/गुणा किया जाए, तो उनका <b>Average भी ठीक k से जुड़/घट/गुणा</b> हो जाता है!"
        ],
        "numericals": [
          {
            "q": "200 m लंबी ट्रेन 90 km/h की चाल से चल रही है। यह 300 m लंबे प्लेटफ़ॉर्म को कितने सेकंड में पार करेगी?",
            "given": "कुल दूरी = 200 + 300 = 500 m;  चाल = 90 × (5/18) = 25 m/s",
            "formula": "Time = Total Distance / Speed",
            "sol": "Time = 500 / 25 = 20 सेकंड",
            "ans": "20 सेकंड"
          },
          {
            "q": "12 आदमी किसी काम को 15 दिन में करते हैं। उसी काम को 18 आदमी कितने दिन में पूरा करेंगे?",
            "given": "M₁ = 12, D₁ = 15, M₂ = 18",
            "formula": "M₁ · D₁ = M₂ · D₂",
            "sol": "12 × 15 = 18 × D₂  ⇒  D₂ = 180 / 18 = 10 दिन",
            "ans": "10 दिन"
          }
        ],
        "traps": [
          "<b>Trap 1:</b> ट्रेन वाले सवाल में चाल <b>km/h</b> में और लंबाई <b>मीटर</b> में होती है — बिना <b>× 5/18</b> किए सीधे भाग मत दे देना!",
          "<b>Trap 2:</b> समान दूरी के लिए Average Speed हमेशा <b>2xy/(x+y)</b> होती है, (x+y)/2 नहीं!"
        ],
        "mcqs": [
          {
            "q": "एक कार जाने में 30 km/h और लौटने में 60 km/h से चलती है। पूरी यात्रा की औसत चाल क्या है?",
            "opts": [
              "45 km/h",
              "40 km/h",
              "42 km/h",
              "48 km/h"
            ],
            "ans": 1,
            "exp": "Average Speed = 2xy/(x+y) = (2×30×60)/(30+60) = 3600/90 = 40 km/h।"
          },
          {
            "q": "एक नाव धारा की दिशा में 14 km/h और धारा के विपरीत 6 km/h से चलती है। शांत जल में नाव की चाल क्या होगी?",
            "opts": [
              "8 km/h",
              "10 km/h",
              "4 km/h",
              "12 km/h"
            ],
            "ans": 1,
            "exp": "शांत जल में नाव B = (D + U)/2 = (14 + 6)/2 = 10 km/h (और धारा S = 4 km/h)।"
          },
          {
            "q": "पाइप A टंकी को 12 घंटे में भरता है और पाइप B उसे 24 घंटे में खाली करता है। दोनों एक साथ खोलने पर टंकी कितने घंटे में भरेगी?",
            "opts": [
              "8 घंटे",
              "16 घंटे",
              "24 घंटे",
              "36 घंटे"
            ],
            "ans": 2,
            "exp": "LCM = 24; A = +2, B = −1 ⇒ नेट = +1/घंटा ⇒ समय = 24 / 1 = 24 घंटे।"
          }
        ],
        "story": "<b>Time & Work</b> में कभी 1/A + 1/B के चक्कर में मत फँसो — दिनों का सीधा <b>LCM</b> लेकर उसे कुल काम मान लो और रोज़ की Efficiency निकालकर भाग दे दो! ट्रेन के सवाल में बस <b>5/18 (m/s)</b> और <b>18/5 (km/h)</b> का ध्यान रखो, और समान दूरी की औसत चाल हमेशा <b>2xy/(x+y)</b> होती है!",
        "estMin": 20,
        "tier": "nontech",
        "priorityBadge": "🎯 Non-Tech • Easy 13-15 Marks",
        "hasExamNumerical": true
      }
    ],
    "tier": "nontech",
    "priorityBadge": "🎯 Non-Tech • Easy 13-15 Marks"
  }
];

window.MPPGCL_DARK_ROASTS = {
  "morning": [
    "☀️ उठ जा भाई! Mild Steel टूटने से पहले Necking की चेतावनी देता है, लेकिन रिज़ल्ट और घरवाले Cast Iron की तरह हैं — बिना सिग्नल दिए सीधे Fracture करेंगे। चल पहला स्लॉट शुरू कर!",
    "☀️ सुबह हो गई लेजेंड! Thermal Power Plant में 50% ऊर्जा Condenser में बर्बाद होती है — आज का दिन सोने और Reels के Condenser में बर्बाद मत करना!",
    "☀️ Good Morning! Fluid Mechanics कहती है प्रेशर गिरने पर Cavitation होकर लोहा तक सड़ जाता है — अपनी पढ़ाई का प्रेशर बना रख, 1 टॉपिक अभी निपटा!",
    "☀️ जाग जा भाई! Casting में सबसे बड़ा दोष 'Blow Holes' (अंदर खोखलापन) है — बाहर से 'तैयारी चल रही है' बोलना आसान है, अंदर से सॉलिड बनना है तो अभी पढ़!",
    "☀️ सुबह का अलार्म बज गया! TOM में Degree of Freedom F=2 हो तो मशीन अनियंत्रित हो जाती है, और सुबह उठते ही Instagram खुला तो तेरा पूरा दिन F=∞ हो जाएगा!",
    "☀️ उठो इंजीनियर! Fatigue Failure बड़े झटके से नहीं, रोज़ के छोटे-छोटे 'कल पढ़ूँगा' वाले Cyclic Stress से होता है — आज की साइकिल तोड़ दे!",
    "☀️ नई सुबह, नया मौका! बिना Priming किए Centrifugal Pump एक बूँद पानी नहीं देता — बिना रिवीज़न किए एग्ज़ाम हॉल में बैठोगे तो दिमाग़ भी खाली घूमेगा!",
    "☀️ भाई, MPPGCL में No Negative Marking है, पर ज़िंदगी में हर बर्बाद सुबह की Heavy Negative Marking होती है। चल 20 मिनट वाला पहला टॉपिक खोल!",
    "☀️ उठ जा! Hardening के बाद Tempering न करो तो स्टील चूर-चूर हो जाती है, और बिना प्रैक्टिस सिर्फ़ रट्टा मारो तो एग्ज़ाम हॉल में कॉन्फिडेंस!",
    "☀️ सुबह की कड़वी सच्चाई: MP का होकर भी श्री सिंगाजी प्लांट और नर्मदा वाले सवाल गलत किए, तो कटऑफ़ वैसे ही रिजेक्ट करेगी जैसे कोई Seen पर छोड़ कर ब्लॉक करता है!",
    "☀️ जागो! Screw Jack तभी Self-Lock होता है जब Efficiency 50% से कम हो — अपनी पढ़ाई को इतना लूज़ मत छोड़ कि रिज़ल्ट फिसल कर नीचे आ गिरे!",
    "☀️ सुबह-सुबह एक सच: दुनिया Path Function (तुमने कितनी रातें रोए) नहीं देखती, सिर्फ़ Point Function (Final Merit List में नाम) देखती है!"
  ],
  "afternoon": [
    "🌤️ खाना खाकर नींद आ रही है न? Bingham Plastic (Toothpaste) भी तब तक नहीं बहता जब तक दबाओ (Yield Stress) नहीं — खुद को थोड़ा धक्का दे और 15 मिनट पढ़ ले!",
    "🌤️ दोपहर का सन्नाटा है! IC Engine में समय से पहले धमाका हो तो उसे Knocking कहते हैं — और एग्ज़ाम से पहले ओवर-कॉन्फ़िडेंस में पढ़ाई छोड़ना भी वही Knocking है!",
    "🌤️ भाई दोपहर में ज़्यादा सोएगा तो रात को नींद नहीं आएगी और कल फिर लेट उठेगा — ये वही Hunting (अत्यधिक दोलन) है जो खराब Governor में होती है!",
    "🌤️ सुनो! Hollow Shaft अंदर से खाली होकर भी Solid Shaft से ज़्यादा टॉर्क झेलती है — चाहे अंदर से कितना भी थका लगे, बस आज का 1 टॉपिक निपटा दे!",
    "🌤️ दोपहर का रियलिटी चेक: 20° Involute Gear में 18 से कम दाँत हों तो Interference हो जाता है — और सिलेबस में कम टॉपिक पढ़कर गए तो कटऑफ़ के साथ Interference पक्का है!",
    "🌤️ अरे हीरो! Diesel Cycle में Cut-off Ratio बढ़ाओ तो Efficiency गिरती है — वैसे ही लंच के बाद ब्रेक बढ़ाओ तो पढ़ाई की Efficiency धड़ाम से गिरती है!",
    "🌤️ दोपहर में बोर हो रहे हो? तो बस 🔊 'बोलकर पढ़ाओ' बटन दबाओ और आँख बंद करके 1 टॉपिक की कहानी सुन लो — आराम भी, पढ़ाई भी!",
    "🌤️ याद रखो: Friction कभी Area of Contact पर निर्भर नहीं करता, और सिलेक्शन कभी महँगी कोचिंग पर नहीं — सिर्फ़ रोज़ की कंसिस्टेंसी पर निर्भर करता है!",
    "🌤️ अगर अभी 20 मिनट Maths/Reasoning के 5 सवाल लगा लिए, तो शाम को बिना किसी गिल्ट के Game और Chill कर पाओगे — सौदा सस्ता है!",
    "🌤️ Psychrometry का सच: उमस में Desert Cooler फेल हो जाता है, और बिना रिवीज़न के आखिरी दिन का रट्टा भी एग्ज़ाम हॉल में फेल हो जाता है!",
    "🌤️ Welding में 450°C के नीचे Soldering और ऊपर Brazing — और तैयारी में 75+ नंबर के नीचे सिर्फ़ 'Next Time Try Again'!",
    "🌤️ Chvorinov's Rule कहता है बड़ा Riser देर से जमता है — और बड़ा सपना (JE की सीट) रोज़ की छोटी-छोटी फीडिंग से ही पूरा होता है!"
  ],
  "evening": [
    "🌆 शाम हो गई भाई! Game खोलने से पहले बस आज का बचा हुआ छोटा स्लॉट ख़त्म कर ले — फिर Guilt-Free Gaming Pass अनलॉक करके बिंदास खेलना!",
    "🌆 शाम का डार्क फैक्ट: Ball Bearing पर लोड आधा करो तो ज़िंदगी 8 गुना बढ़ जाती है — आज 20 मिनट पढ़कर कल के एग्ज़ाम का लोड आधा कर दे!",
    "🌆 भाई, Critical Path पर Slack (फालतू टाइम) हमेशा ZERO होता है — तेरी 90 दिन की तैयारी भी अब Critical Path पर है, एक-एक शाम कीमती है!",
    "🌆 सोचो: Nuclear Reactor में Control Rods (Cadmium/Boron) न हों तो चेन रिएक्शन तबाही मचा दे — अपने फ़ोन की लत पर भी आज 25 मिनट की Control Rod लगा दे!",
    "🌆 शाम की चाय के साथ एक कड़वा सच: Counter-Flow Heat Exchanger इसलिए जीतता है क्योंकि वो विपरीत दिशा में लड़ता है — भीड़ Instagram पर है, तू 20 मिनट पढ़कर भीड़ से उल्टा चल!",
    "🌆 भाई, Boiler में Water Level गिरने पर Fusible Plug पिघलकर आग बुझा देता है — आज तेरा Study Level गिर रहा है, उठ और एक छोटा टॉपिक निपटा!",
    "🌆 याद है न? Thin Cylinder हमेशा लंबाई में (Hoop Stress से) फटता है — और तैयारी हमेशा Non-Tech (MP GK/Maths) को हल्के में लेने से फटती है!",
    "🌆 अगर अभी पढ़ने का मन ज़ीरो है, तो कोई बात नहीं — बस 'बोलकर पढ़ाओ' चलाकर 5 मिनट कहानी सुन लो और 3 MCQ टिक कर दो!",
    "🌆 शाम को दोस्त बुलाएँगे घूमने — पहले 25 मिनट का 1 टॉपिक पूरा करके फिर जाओ, असली कॉन्फिडेंस उसी में है!",
    "🌆 Tailor's Law (VTⁿ = C): स्पीड ज़्यादा भगाओगे तो टूल जल्दी जलेगा — आराम से 1 टॉपिक रोज़ समझकर पढ़ो, लाइफ भर याद रहेगा!"
  ],
  "night": [
    "🌙 रात हो गई लेजेंड! आज ज़्यादा नहीं पढ़ा तो खुद को कोसना मत — बस लेटे-लेटे 10 मिनट MP GK या Formula रिवीज़न सुन लो और चैन की नींद सो जाओ!",
    "🌙 रात 10–11 बजे का सच: इस वक़्त भारी न्यूमेरिकल मत छूना — बस 1 कहानी पढ़ो या 🔊 ऑडियो सुन लो, दिमाग़ सोते वक़्त उसे पक्का कर लेगा!",
    "🌙 भाई, Entropy रात को अपने आप बढ़ती है — इससे पहले कि ओवरथिंकिंग शुरू हो, 5 मिनट में 1 छोटा टॉपिक टिक करके सुकून से सो जा!",
    "🌙 अगर आज दिन भर गेम और मस्ती की है तो कोई गिल्ट नहीं — Sourav Rule कहता है कल डबल बोझ मत डालना, बस आज 5 मिनट का 1 रिवीज़न देकर स्ट्रीक बचा ले!",
    "🌙 Critical Point (374°C) पर पानी बिना उबले भाप बन जाता है — रात को ज़्यादा जागकर खुद को भी Critical Point पर मत ले जाओ! बस 1 छोटा टॉपिक और फिर नींद!",
    "🌙 याद रख: 24 घंटे में घड़ी की सुइयाँ 22 बार मिलती हैं, पर MPPGCL JE की वैकेंसी सालों में एक बार आती है — 10 मिनट दे दे सोने से पहले!",
    "🌙 रात का शांत वक़्त सबसे बढ़िया है <b>📓 गलती वाली कॉपी</b> के 5 पुराने गलत सवाल देखने के लिए — 3 मिनट लगेंगे, 5 नंबर पक्के होंगे!",
    "🌙 सोने से पहले बस 1 देसी ट्रिक याद कर ले — कल सुबह उठेगा तो दिमाग़ अपने आप आगे का रास्ता दिखा देगा!"
  ],
  "missed": [
    "💀 वापसी मुबारक हो भाई! 1–2 दिन गायब था न? टेंशन मत ले — ऑटो-पायलट ने तेरा सिलेबस आगे खिसका दिया है, आज डबल नहीं बल्कि सिर्फ़ 1 नॉर्मल टॉपिक से रीस्टार्ट कर!",
    "💀 भाई तूने ब्रेक लिया, कोई क्राइम नहीं किया! Elastic Queue ने सब एडजस्ट कर लिया है — बस आज का पहला कार्ड खोल और इंजन दोबारा क्रैंक कर!",
    "💀 मशीन कुछ दिन बंद रहे तो जंग (Corrosion) लगती है — Deaerator ऑन कर, आज सिर्फ़ 15 मिनट पढ़कर जंग झाड़ दे!",
    "💀 देख, कल जो छूट गया वो भूतकाल (Irreversible Process) है! उस पर रोने से अच्छा है आज का एक छोटा स्लॉट टिक करके गाड़ी पटरी पर ला!"
  ],
  "done": [
    "🎮🔥 मिशन पूरा भाई! आज का कोटा डन — अब 'Guilt-Free Gaming & Chill Pass' अनलॉक है! जा गेम खेल, बढ़िया खाना खा और मज़े कर!",
    "🏆👑 आज तूने सिस्टम हिला दिया! अब किताब बंद कर, फ़ोन में गेम चला या आराम कर — कल ऑटो-पायलट ठीक यहीं से आगे ले जाएगा!",
    "⚡🎯 आज की ड्यूटी पूरी! Turbine फुल स्पीड पर है — अब बिना किसी टेंशन के फुल एन्जॉय कर भाई!"
  ]
};
