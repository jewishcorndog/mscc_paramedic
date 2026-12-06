/*
 * Final exam review. The topic list is what a classmate remembered from the
 * final (the section taking it next week was told their test will be
 * different, so treat this as likely topics, not the answer key).
 *
 * Rule for this section: content comes only from material already in the app
 * (which came from the class slides, the Drug Box deck, the TN protocols and
 * the AHA 2025 cards) or from the slide decks in the project files. Where the
 * exam asks for something those sources do not cover, the topic has a
 * `needed` list instead of invented answers: fill those in from the textbook.
 *
 * Topic fields:
 *   ask     what the exam asked, as remembered
 *   src     where this sheet's content comes from
 *   points  review sheet, one fact per line
 *   needed  placeholders: what still has to come from the textbook
 *   facts   { q, a, wrong[3], why? } multiple-choice questions
 *   reuse   [subjectData, topicId]: also pull facts from another section
 *           ('midterm' = MIDTERM_TOPICS)
 *   gen     question generator in final.js ('mag', 'twelve', 'hts')
 *   drill   practice tab in this section ('mag', 'arrest', 'label')
 *   link    where the app covers it in more depth:
 *           [subject, tab, label, segName?, segValue?, seg2Name?, seg2Value?]
 */
window.FINAL_NOTE = 'Pev said the section taking the final next week gets a different test. He did not say how different, so use this as a review of the likely topics.';

window.FINAL_TOPICS = [
  {
    id: 'stroke', name: 'Hemorrhagic vs ischemic stroke', short: 'Stroke',
    ask: 'Give 3 signs and symptoms of a hemorrhagic stroke that are different from an ischemic stroke.',
    src: 'Ch. 24 Neurology slides 37–52 (stroke and intracranial hemorrhage), plus the ACLS stroke algorithm (AHA 2025, TN notes).',
    link: ['acls', 'algos', 'ACLS › Stroke algorithm', 'algo', 'stroke'],
    points: [
      'Stroke (CVA): sudden interruption in blood flow to part of the brain (slide 37).',
      'Types (slide 39): ischemic = cerebral thrombosis or cerebral embolism; hemorrhagic = intracerebral hemorrhage or subarachnoid hemorrhage.',
      'Hemorrhagic stroke (slide 44): fatal in 50–80% of cases; often happens during stress or exertion.',
      'Hemorrhagic signs and symptoms (slide 44): sudden-onset "thunderclap" headache; sensitivity to light and visual changes; nausea and vomiting; progressive deterioration in mental status; neck stiffness; loss of consciousness or seizure; coma with increasing hypertension, bradycardia and diminished respiratory effort (Cushing reflex).',
      'Ischemic signs and symptoms (slide 40): hemiparesis or hemiplegia and numbness on the side opposite the lesion, aphasia or agnosia, confusion or coma, convulsions, incontinence, diplopia or monocular blindness, facial numbness, dysarthria, headache, dizziness or vertigo, ataxia, abnormal gaze.',
      'Good answers for "different from ischemic" (on the hemorrhagic slide, not the ischemic one): thunderclap headache, sensitivity to light, nausea and vomiting, neck stiffness, progressive decline in mental status, and the Cushing reflex (rising BP, falling heart rate, poor breathing).',
      'Posterior ischemic strokes (slide 43) are subtler: visual disturbances, ataxia, trouble sitting unsupported, dysphagia, dysarthria, confusion, posterior headache, dizziness or leaning.',
      'TIA (slide 45): minutes to hours of cerebral dysfunction, same signs as stroke; the most important warning of an impending stroke (about 20% stroke within hours to days).',
      'Paramedic role (slides 46–51): identify the stroke fast, find the time last known normal, notify medical direction, transport rapidly. Stroke scales (CPSS, LAMS, RACE) help spot a large vessel occlusion. Fibrinolytics as soon as possible, within 4.5 hours of onset. Do not delay transport for an IV.',
      'Only imaging at the hospital confirms ischemic vs hemorrhagic (AHA: "Hemorrhage on imaging?"). Check glucose: hypoglycemia can look like a stroke.',
      'Do not treat high blood pressure in the field unless medical control orders it. TN: contact Medical Control if systolic above 220 or diastolic above 140.'
    ],
    facts: [
      { q: 'What tells ischemic from hemorrhagic stroke for certain?', a: 'CT or MRI at the hospital', wrong: ['The stroke scale score', 'The blood glucose', 'The blood pressure in the field'], why: 'The AHA algorithm branches on "Hemorrhage on imaging?".' },
      { q: 'Which stroke can get a thrombolytic?', a: 'Ischemic, if the patient is a candidate', wrong: ['Hemorrhagic', 'Both, always', 'Neither, ever'] },
      { q: 'First bedside check on every suspected stroke?', a: 'Blood glucose', wrong: ['Peak flow', 'Temperature only', 'Orthostatic vitals'], why: 'Hypoglycemia can look like a stroke.' },
      { q: 'Stroke patient, BP 178/96. Field treatment for the BP?', a: 'None unless medical control orders it', wrong: ['Nitroglycerin to under 120 systolic', 'Labetalol on your own judgment', 'A fluid bolus'], why: 'TN: contact Medical Control if systolic above 220 or diastolic above 140.' },
      { q: 'The stroke clock starts at…', a: 'The time last known normal', wrong: ['The 911 call', 'When you arrive', 'When symptoms were found'] },
      { q: 'Sudden "thunderclap" headache and a stiff neck point to…', a: 'Hemorrhagic stroke', wrong: ['Ischemic stroke from an embolus', 'TIA', 'Bell palsy'] },
      { q: 'Rising BP, falling heart rate and poor breathing in a hemorrhagic stroke is…', a: 'Cushing reflex', wrong: ['Beck triad', 'Virchow triad', 'Kussmaul breathing'] },
      { q: 'Which is on the hemorrhagic stroke slide but not the ischemic one?', a: 'Sensitivity to light and neck stiffness', wrong: ['Hemiparesis on the opposite side', 'Aphasia', 'Facial numbness'] },
      { q: 'The two types of hemorrhagic stroke (slide 39)?', a: 'Intracerebral and subarachnoid hemorrhage', wrong: ['Thrombotic and embolic', 'Epidural and subdural hematoma', 'Lacunar and posterior'] },
      { q: 'The two types of ischemic stroke (slide 39)?', a: 'Cerebral thrombosis and cerebral embolism', wrong: ['Intracerebral and subarachnoid hemorrhage', 'TIA and Bell palsy', 'Epidural and subdural'] },
      { q: 'Hemorrhagic strokes often happen…', a: 'During stress or exertion', wrong: ['During sleep only', 'Only in children', 'After a meal'] },
      { q: 'Fibrinolytics for ischemic stroke should be given within…', a: '4.5 hours of onset', wrong: ['24 hours of onset', '30 minutes of onset', '12 hours of onset'] }
    ]
  },
  {
    id: 'milowbp', name: 'MI with low blood pressure', short: 'MI + low BP',
    ask: 'A paragraph describing an MI with low blood pressure (no 12-lead given). What is your treatment?',
    src: 'Cardiology (Ch. 21 slides 177, 181–182, 148; MI page) and ACLS (ACS algorithm, TN notes).',
    link: ['cardio', 'learn', 'Cardiology › 12-lead › MI', 'learn', 'twelve', 'twPage', 'mi'],
    points: [
      'MI signs (slide 177): chest pain or discomfort, diaphoresis, shortness of breath, left arm or shoulder pain, nausea or vomiting; also agitation, anxiety, sense of impending doom, weakness.',
      'Two ways an MI drops the pressure, and the lungs tell them apart: crackles = left-sided pump failure (cardiogenic shock); clear lungs with JVD = right ventricular infarct.',
      'Cardiogenic shock (slide 181): the most extreme pump failure. Stroke volume, cardiac output and BP all fall.',
      'Cardiogenic shock care (slide 182): airway and ventilatory support, supine (semi-Fowler if short of breath), IV NS or LR fluids (TKO if crackles develop), monitor ETCO2 and ECG, correct dysrhythmias, correct glucose below 60, vasopressors, target MAP 65 mm Hg or higher.',
      'RV infarct: inferior MI (RCA) with ST elevation greatest in III, ST elevation in V1 and V4R; hypotension with clear lungs; preload-dependent, so be careful with nitrates and give fluids for the hypotension.',
      'Nitroglycerin: hold for low BP (AHA: systolic below 90; TN SOP 103: only if systolic above 100), recent erectile dysfunction drugs, or RV infarct.',
      'Aspirin still applies (TN SOP 103: 324 mg chewed). Get a 12-lead as soon as you can, check V4R with an inferior MI, and go to a PCI center.',
      'Post-arrest or shock pressor in TN: epinephrine drip 2–20 mcg/min or push-dose epinephrine 5–10 mcg (SOP 113).'
    ],
    needed: [
      'Pev\'s exact paragraph and the answer he wanted. The points here are what the app has on cardiogenic shock and RV infarct; check them against his scenario.'
    ],
    facts: [
      { q: 'MI patient, BP 82/50, crackles in both lungs. Most likely?', a: 'Cardiogenic shock (left ventricular pump failure)', wrong: ['Right ventricular infarct', 'Hypovolemic shock', 'Pericarditis'] },
      { q: 'MI patient, BP 84/56, JVD, clear lungs. Most likely?', a: 'Right ventricular infarct', wrong: ['Left heart failure with pulmonary edema', 'Tension pneumothorax only', 'Anxiety'] },
      { q: 'Hypotension with an RV infarct is treated with…', a: 'IV fluids (it is preload-dependent); avoid nitrates', wrong: ['Nitroglycerin to lower preload', 'Furosemide', 'Morphine and nitro together'] },
      { q: 'TN SOP 103: nitroglycerin only if systolic is above…', a: '100 mm Hg', wrong: ['80 mm Hg', '90 mm Hg', '120 mm Hg'] },
      { q: 'Cardiogenic shock: MAP target per the slides?', a: '65 mm Hg or higher', wrong: ['50 mm Hg or higher', '90 mm Hg or higher', '110 mm Hg or higher'] },
      { q: 'Cardiogenic shock positioning per the slides?', a: 'Supine (semi-Fowler if short of breath)', wrong: ['Trendelenburg', 'Prone', 'Left lateral recumbent'] },
      { q: 'Cardiogenic shock: what do you do with fluids if crackles develop?', a: 'Slow to TKO', wrong: ['Double the rate', 'Switch to D5W wide open', 'Give a 2 L bolus'] },
      { q: 'Inferior MI: which extra lead looks for RV involvement?', a: 'V4R', wrong: ['V7', 'aVR', 'V6'] }
    ]
  },
  {
    id: 'chf', name: 'CHF exacerbation', short: 'CHF',
    ask: 'A paragraph describing (likely) a CHF exacerbation. Name physical findings that help verify the diagnosis, then your treatment plan.',
    src: 'Cardiology (Ch. 21 slides 178–180: heart failure and pulmonary edema).',
    link: ['cardio', 'learn', 'Cardiology › Conditions', 'learn', 'conditions'],
    points: [
      'Heart failure (slide 178): the heart cannot pump enough blood to meet the tissues\' needs.',
      'Left-side failure: the LV fails as a forward pump, so fluid backs up into the lungs (pulmonary edema). Right-side failure usually results from left-side failure; fluid backs up into the body.',
      'Acute decompensated heart failure (slide 179): new or worse symptoms, often from rapid fluid volume overload. SCAPE ("flash" pulmonary edema) is the extreme end.',
      'Findings to verify it: dyspnea and orthopnea; crackles; foamy, blood-tinged sputum (left side); JVD; peripheral and presacral edema (right side).',
      'Treatment (slide 180): sit the patient up with legs dependent; oxygen by NIPPV (CPAP or BPAP), ventilator support as needed; nitroglycerin to reduce venous return, improve contractility and reduce dyspnea.',
      'Nitro needs a blood pressure: TN gives it only if systolic is above 100 (SOP 103).',
      'If the pressure is low instead, think cardiogenic shock (see MI with low BP).'
    ],
    needed: [
      'Anything Pev lists beyond the Ch. 21 slides (for example specific TN CHF protocol doses or furosemide), if he expects it.'
    ],
    facts: [
      { q: 'Which finding points to left-sided heart failure?', a: 'Crackles with foamy, blood-tinged sputum', wrong: ['Presacral edema only', 'Unequal pupils', 'Hives'] },
      { q: 'Which findings point to right-sided heart failure?', a: 'JVD and peripheral (presacral) edema', wrong: ['Wheezing that clears with albuterol', 'Kussmaul respirations', 'Unequal arm blood pressures'] },
      { q: 'Right-sided heart failure usually results from…', a: 'Left-sided heart failure', wrong: ['Asthma', 'Hypoglycemia', 'Dehydration'] },
      { q: 'Position for a pulmonary edema patient?', a: 'Sitting up with legs dependent', wrong: ['Supine with legs raised', 'Trendelenburg', 'Prone'] },
      { q: 'Oxygen delivery the slides name for pulmonary edema?', a: 'NIPPV: CPAP or BPAP', wrong: ['Nasal cannula at 2 L only', 'No oxygen', 'Blow-by'] },
      { q: 'Why nitroglycerin in pulmonary edema?', a: 'It reduces venous return (preload) and dyspnea', wrong: ['It raises the blood pressure', 'It slows the heart rate', 'It dissolves the clot'] },
      { q: 'Lying flat makes this patient more short of breath. The term is…', a: 'Orthopnea', wrong: ['Tachypnea', 'Apnea', 'Hyperpnea'] }
    ]
  },
  {
    id: 'pe', name: 'Pulmonary embolism', short: 'PE',
    ask: 'List 5 signs and symptoms of a PE.',
    src: 'Ch. 23 Respiratory slides 49–52 (pulmonary embolism), plus OB (Ch. 45), Patho (Ch. 11), ACLS H\'s and T\'s and Cardiology (DVT).',
    link: ['ob', 'learn', 'OB'],
    points: [
      'PE (slide 49): blockage of a pulmonary artery by a clot or other foreign material. Usually starts in the lower extremities or pelvis. Sudden death is the first sign in about a quarter of patients.',
      'Virchow triad (slide 50): hypercoagulability, stasis, vessel injury.',
      'Signs and symptoms (slide 51): dyspnea, cough; hemoptysis (rare); pain; anxiety; syncope; hypotension; diaphoresis; tachypnea; sinus tachycardia; fever; distended neck veins; chest splinting, pleuritic pain, pleural friction rub, crackles and localized wheezing.',
      'Easy 5 to write: dyspnea, tachypnea, sinus tachycardia, pleuritic chest pain, hypotension (also anxiety, syncope, distended neck veins, cough, hemoptysis).',
      'Management (slide 52): mainly supportive. High-concentration oxygen, cardiac monitor and pulse oximeter, IV line, transport in position of comfort.',
      'Where it comes from: a DVT. DVT signs: pain, edema, warmth, redness or blue color, tenderness. Risk factors (Ch. 21): immobility, fractures, trauma, cancer, major surgery, pregnancy, birth control or estrogen, age over 50, obesity.',
      'Early PE: fast breathing blows off CO2, so respiratory alkalosis (Patho). PE is an obstructive shock, and "thrombosis, pulmonary" in the ACLS T\'s.'
    ],
    facts: [
      { q: 'Classic presenting complaint of a PE?', a: 'Sudden dyspnea', wrong: ['Slow-onset productive cough over weeks', 'Painless vaginal bleeding', 'Bradycardia'] },
      { q: 'Which is NOT on the class slide list of PE signs?', a: 'Bradycardia', wrong: ['Sinus tachycardia', 'Hemoptysis', 'Tachypnea'] },
      { q: 'Which set is all on the Ch. 23 PE slide?', a: 'Dyspnea, tachypnea, sinus tachycardia, hypotension, distended neck veins', wrong: ['Bradycardia, hypertension, irregular breathing', 'Fever, rash, joint pain, polyuria', 'Thunderclap headache, neck stiffness, photophobia'] },
      { q: 'Prehospital care of a PE (slide 52)?', a: 'Supportive: high-concentration oxygen, monitor, IV, position of comfort', wrong: ['Fibrinolytics in the field', 'Needle decompression', 'Nitroglycerin and furosemide'] },
      { q: 'In about a quarter of PE patients, the first sign is…', a: 'Sudden death', wrong: ['Leg swelling', 'Fever', 'A rash'] },
      { q: 'Virchow\'s triad?', a: 'Venous stasis, hypercoagulability, vessel injury', wrong: ['Hypotension, JVD, muffled heart sounds', 'Bradycardia, hypertension, irregular breathing', 'Fever, rash, joint pain'] },
      { q: 'Early PE blood gas, from fast breathing?', a: 'Respiratory alkalosis', wrong: ['Respiratory acidosis', 'Metabolic alkalosis', 'Normal, always'] },
      { q: 'PE is which type of shock?', a: 'Obstructive', wrong: ['Distributive', 'Hypovolemic', 'Neurogenic'] },
      { q: 'Most PEs start as…', a: 'A deep vein thrombosis in the legs or pelvis', wrong: ['A clot in the left atrium', 'A coronary artery plaque', 'Air in an IV line'] }
    ]
  },
  {
    id: 'cpap', name: 'CPAP and a falling BP', short: 'CPAP & BP',
    ask: 'Your patient is on CPAP and the blood pressure drops. How do you fix the BP?',
    src: 'Not covered by the app or the slides in the project files beyond CPAP as a treatment for pulmonary edema (Ch. 21 slide 180).',
    points: [
      'What the app has: CPAP or BPAP is part of the pulmonary edema treatment (Ch. 21 slide 180), alongside sitting up and nitroglycerin. Ch. 23 also lists NIPPV for emphysema and asthma.',
      'Nitroglycerin needs a blood pressure: TN gives it only if systolic is above 100 (SOP 103), so a BP drop on CPAP also changes your nitro plan.'
    ],
    needed: [
      'Why CPAP can drop the blood pressure, as the textbook or the TN CPAP procedure explains it.',
      'The steps to fix it that Pev wants (from the textbook airway or respiratory chapter, or the TN CPAP procedure).',
      'The TN CPAP procedure\'s blood pressure limit for using CPAP.',
      'Not in the Ch. 23 Respiratory slides either (they list NIPPV as a treatment for emphysema and asthma but say nothing about it lowering the BP). Try the airway chapter or the TN CPAP procedure.'
    ],
    facts: []
  },
  {
    id: 'dope', name: 'DOPE', short: 'DOPE',
    ask: 'DOPE.',
    src: 'Midterm review (intubation & DOPE).',
    reuse: ['midterm', 'dope'],
    link: ['midterm', 'review', 'Midterm review'],
    points: [
      'DOPE troubleshoots an intubated patient who suddenly gets worse (falling SpO₂ or EtCO₂, high pressures, hard to bag).',
      'D: Displacement. The tube moved into the esophagus or right mainstem. Check the EtCO₂ waveform, breath sounds, tube depth.',
      'O: Obstruction. Secretions, blood, kinked tube, patient biting. Suction, check for kinks, bite block.',
      'P: Pneumothorax (often tension, from positive pressure). One-sided absent breath sounds, high pressures, JVD, hypotension: needle decompression.',
      'E: Equipment failure. Oxygen disconnected or empty, BVM or vent problem. Take the patient off the vent and bag with a BVM on oxygen.',
      'Some programs add S, Stacked breaths (auto-PEEP in asthma/COPD): disconnect and let the patient exhale ("DOPES").'
    ],
    facts: []
  },
  {
    id: 'asthma', name: 'Asthma in impending respiratory failure', short: 'Asthma & acid-base',
    ask: 'An asthma patient in impending respiratory failure. What acid-base imbalance do you suspect, and how do you fix it?',
    src: 'Ch. 23 Respiratory slides 11 and 26–31, Midterm review (acid-base; COPD and asthma) and Patho (Ch. 11, pH).',
    reuse: ['midterm', 'copd'],
    link: ['patho', 'learn', 'Pathophysiology › pH'],
    points: [
      'Key signs of impending respiratory failure (Ch. 23 slide 11): decreasing SaO₂ despite oxygen, increasing ETCO₂, fatigue, decreasing consciousness, nasal flaring, seesaw ventilation, arrhythmias, cyanosis.',
      'Asthma (slides 28–29): acute episodes put a heavy demand on the respiratory muscles, so accessory muscle use and respiratory fatigue. Prolonged expiration, wheezing, shark-fin capnography. Complications: pulmonary edema, lobar atelectasis, pneumonia, tension pneumothorax.',
      'Early asthma: the patient breathes fast and blows off CO₂, so respiratory alkalosis.',
      'Impending respiratory failure: the patient tires, ventilation falls, CO₂ builds up: respiratory acidosis (pH below 7.35, PaCO₂ above 45). A "normal" or rising PaCO₂/EtCO₂ in a working asthmatic means they are tiring.',
      'Danger signs: silent chest, cannot speak in full sentences, altered mental status, fatigue, tripod position. Capnography shows a "shark fin" waveform.',
      'Fix respiratory acidosis with ventilation, never bicarb: open the airway and assist ventilations (BVM), CPAP if tolerated, intubation if failing.',
      'Asthma management (slide 30): oxygen, nebulized albuterol, corticosteroids, nebulized magnesium sulfate, NIPPV, IV fluids for rehydration, position of comfort, advanced airway if indicated. Status asthmaticus (slide 31): same but more urgent, high-concentration oxygen, IV fluids, anticipate intubation and aggressive ventilatory support.',
      'When bagging an asthmatic, give time to exhale: watch for stacked breaths (auto-PEEP, the S in DOPES). A ventilated asthmatic is also a set-up for tension pneumothorax (ACLS T\'s).',
      'ROME: Respiratory Opposite (pH and PaCO₂ move opposite ways).'
    ],
    facts: [
      { q: 'Asthma patient tiring out, PaCO₂ rising. Acid-base problem?', a: 'Respiratory acidosis', wrong: ['Respiratory alkalosis', 'Metabolic acidosis', 'Metabolic alkalosis'] },
      { q: 'How do you correct respiratory acidosis?', a: 'Improve ventilation (assist with a BVM, CPAP, intubate if failing)', wrong: ['Sodium bicarbonate', 'Have the patient breathe into a paper bag', 'Withhold oxygen'] },
      { q: 'Early in an asthma attack, the blood gas usually shows…', a: 'Respiratory alkalosis', wrong: ['Respiratory acidosis', 'Metabolic acidosis', 'Metabolic alkalosis'] },
      { q: 'A "silent chest" in an asthmatic means…', a: 'Too little air moving to wheeze: impending failure', wrong: ['The attack is over', 'The albuterol worked', 'A normal finding'] },
      { q: 'Which is a key sign of impending respiratory failure (Ch. 23)?', a: 'Increasing ETCO₂', wrong: ['Falling ETCO₂ with a pink patient', 'Improving SpO₂ on room air', 'Speaking in full sentences'] },
      { q: 'Nebulized drugs on the Ch. 23 asthma management slide?', a: 'Albuterol and magnesium sulfate', wrong: ['Adenosine and atropine', 'Furosemide and nitroglycerin', 'Naloxone and glucagon'] },
      { q: 'ABG: pH 7.26, PaCO₂ 62, HCO₃⁻ 25. Interpretation?', a: 'Uncompensated respiratory acidosis', wrong: ['Compensated metabolic acidosis', 'Respiratory alkalosis', 'Metabolic alkalosis'] }
    ]
  },
  {
    id: 'nsr', name: 'Label normal sinus rhythm', short: 'Label NSR',
    ask: 'Label the entire normal sinus rhythm beat, and give the normal durations of the PR and QRS.',
    src: 'Cardiology (Ch. 21 slides 33–48; Intervals page). Durations the slides do not give are starred in the app.',
    drill: 'label',
    link: ['cardio', 'learn', 'Cardiology › Intervals', 'learn', 'waves'],
    points: [
      'In order: P wave → PR interval (with the PR segment inside it) → QRS complex (Q, R, S) → J point → ST segment → T wave → (U wave) → TP segment. The QT interval runs from the start of the QRS to the end of the T. R to R is the R-R interval.',
      'P wave: atrial depolarization.',
      'PR interval: start of the P to start of the QRS. Normal 0.12–0.20 s (3 to 5 small boxes), constant.',
      'QRS complex: ventricular depolarization. Normal less than 0.12 s (fewer than 3 small boxes).',
      'ST segment: from the J point to the start of the T; should sit on the baseline.',
      'T wave: ventricular repolarization.',
      'QT interval: usually less than 440 ms, varies with rate.',
      'Paper: 1 small box = 0.04 s, 1 large box = 0.20 s (25 mm/s).',
      'Normal sinus rhythm (slides): rate 60 to 99, regular, a normal upright P before every QRS, PR 0.12–0.20 s, QRS under 0.12 s.'
    ],
    facts: [
      { q: 'Normal PR interval?', a: '0.12–0.20 s', wrong: ['0.04–0.10 s', '0.20–0.28 s', 'Less than 0.12 s'] },
      { q: 'Normal QRS duration?', a: 'Less than 0.12 s', wrong: ['0.12–0.20 s', 'More than 0.20 s', '0.36–0.44 s'] },
      { q: 'The PR interval is measured from…', a: 'The start of the P wave to the start of the QRS', wrong: ['The end of the P wave to the start of the QRS', 'The peak of the P to the peak of the R', 'The start of the QRS to the end of the T'] },
      { q: 'The P wave represents…', a: 'Atrial depolarization', wrong: ['Ventricular depolarization', 'Ventricular repolarization', 'AV node delay'] },
      { q: 'The QRS complex represents…', a: 'Ventricular depolarization', wrong: ['Atrial depolarization', 'Ventricular repolarization', 'Atrial repolarization only'] },
      { q: 'The T wave represents…', a: 'Ventricular repolarization', wrong: ['Atrial depolarization', 'Ventricular depolarization', 'SA node firing'] },
      { q: 'One small box on ECG paper is…', a: '0.04 s', wrong: ['0.02 s', '0.20 s', '0.10 s'] },
      { q: 'The QT interval runs from…', a: 'The start of the QRS to the end of the T wave', wrong: ['The start of the P to the end of the T', 'The end of the QRS to the start of the T', 'The peak of the R to the peak of the T'] },
      { q: 'Normal sinus rhythm rate (slides)?', a: '60 to 99/min', wrong: ['40 to 59/min', '100 to 150/min', '20 to 40/min'] }
    ]
  },
  {
    id: 'islets', name: 'Alpha, beta and delta cells', short: 'Islet cells',
    ask: 'Alpha cells, beta cells, delta cells.',
    src: 'Ch. 25 Endocrinology slides 10–14 (pancreas), plus A&P (pancreas and blood glucose).',
    link: ['ap', 'learn', 'A&P'],
    points: [
      'The pancreas is the chief regulator of blood glucose (slide 10).',
      'Islets of Langerhans (slide 11): several million islets scattered among the ducts and acini. Each islet has alpha, beta, delta, gamma and epsilon cells, and autonomic nerves supply them.',
      'Beta cells → insulin, released when blood glucose rises (slide 12). Insulin increases glucose transport into cells, increases glucose metabolism, increases liver glycogen, and brings blood glucose down toward normal.',
      'Alpha cells → glucagon, released when blood glucose falls (slide 13). Glucagon raises blood glucose: the liver releases its glycogen stores (glycogenolysis), and it stimulates gluconeogenesis (making glucose from fats and fatty acids).',
      'Slide 14: soon after a meal, parasympathetic stimulation → more insulin, less glucagon. Several hours after a meal, sympathetic stimulation → less insulin, more glucagon.',
      'Type 2 diabetes (slide 21): insulin resistance first, then many patients make less insulin from their beta cells. Some oral agents work only if beta cells still make insulin (slide 31).',
      'Memory aid: Alpha = glucAgon (raises sugar); Beta = insulin (brings it down).'
    ],
    needed: [
      'Delta cells: what they secrete and what it does. Ch. 25 slide 11 names delta cells as part of each islet, but none of the slides (or their notes) say what they make. Look it up in the textbook\'s endocrine chapter.'
    ],
    facts: [
      { q: 'Which islet cells make insulin?', a: 'Beta cells', wrong: ['Alpha cells', 'Delta cells', 'Acinar cells'] },
      { q: 'Which islet cells make glucagon?', a: 'Alpha cells', wrong: ['Beta cells', 'Delta cells', 'Kupffer cells'] },
      { q: 'Glucagon makes blood glucose…', a: 'Rise (the liver breaks down glycogen)', wrong: ['Fall', 'Stay the same', 'Leave the blood through the kidneys'] },
      { q: 'Insulin makes blood glucose…', a: 'Fall (glucose moves into cells)', wrong: ['Rise', 'Stay the same', 'Turn into ketones'] },
      { q: 'With no insulin, cells burn fat and make…', a: 'Ketones', wrong: ['Glycogen', 'Lactic acid only', 'Bicarbonate'] },
      { q: 'Which cells does each islet contain (Ch. 25 slide 11)?', a: 'Alpha, beta, delta, gamma and epsilon cells', wrong: ['Alpha and beta cells only', 'Acinar and ductal cells only', 'Chief and parietal cells'] },
      { q: 'Glucagon is released when blood glucose…', a: 'Falls', wrong: ['Rises', 'Is normal after a meal', 'Is above 400'] },
      { q: 'Breaking down glycogen into glucose is called…', a: 'Glycogenolysis', wrong: ['Gluconeogenesis', 'Glycolysis only', 'Lipogenesis'] },
      { q: 'Soon after a meal, the pancreas…', a: 'Secretes more insulin and less glucagon', wrong: ['Secretes more glucagon and less insulin', 'Stops secreting both', 'Releases its stored glucose'] }
    ]
  },
  {
    id: 'twelve', name: '12-lead areas and arteries', short: '12-lead areas',
    ask: 'Given right lateral, inferior, septal, anterior and left lateral, write which 12-lead leads look at each area and which artery supplies it.',
    src: 'Cardiology (12-lead and MI pages; wall/lead/artery maps are standard ECG teaching, marked * in the app).',
    gen: 'twelve',
    link: ['cardio', 'learn', 'Cardiology › 12-lead', 'learn', 'twelve', 'twPage', 'read'],
    points: [
      'Inferior: II, III, aVF. Right coronary artery (most often).',
      'Septal: V1, V2. Left anterior descending (septal branches).',
      'Anterior: V3, V4. Left anterior descending.',
      'Lateral: I, aVL, V5, V6. Circumflex (or a diagonal branch of the LAD). The app splits it only into high lateral (I, aVL) and low lateral (V5, V6) by lead group, not by side.',
      'Right ventricle: V1 and right-sided V4R. Proximal right coronary artery.',
      'Posterior: V7–V9 (ST depression, tall R in V1–V3). Circumflex or right coronary.',
      'Reciprocal changes: inferior MI shows depression in I and aVL; lateral and anterior MIs show depression in the inferior leads.'
    ],
    needed: [
      'What Pev means by "right lateral" and "left lateral", and which leads he puts in each. The app (and Ch. 21) only has one lateral wall (I, aVL, V5, V6). Check his handout or the textbook figure he uses.'
    ],
    facts: [
      { q: 'Leads II, III and aVF look at the…', a: 'Inferior wall', wrong: ['Septal wall', 'Anterior wall', 'Lateral wall'] },
      { q: 'Leads V1 and V2 look at the…', a: 'Septum', wrong: ['Inferior wall', 'Lateral wall', 'Posterior wall'] },
      { q: 'Leads V3 and V4 look at the…', a: 'Anterior wall', wrong: ['Inferior wall', 'Septum', 'Right ventricle'] },
      { q: 'Leads I, aVL, V5 and V6 look at the…', a: 'Lateral wall', wrong: ['Inferior wall', 'Anterior wall', 'Septum'] },
      { q: 'Artery usually behind an inferior MI?', a: 'Right coronary artery', wrong: ['Left anterior descending', 'Circumflex', 'Left main'] },
      { q: 'Artery behind an anterior MI?', a: 'Left anterior descending', wrong: ['Right coronary artery', 'Circumflex', 'Posterior descending'] },
      { q: 'Artery behind a lateral MI?', a: 'Circumflex', wrong: ['Right coronary artery', 'Posterior descending', 'Right marginal'] },
      { q: 'Artery behind a septal MI?', a: 'Left anterior descending (septal branches)', wrong: ['Right coronary artery', 'Circumflex', 'Left main only'] }
    ]
  },
  {
    id: 'mag', name: 'Magnesium drip calculation', short: 'Mag drip',
    ask: '2 g of magnesium in 100 mL: drip rate in gtt/min with a 10 gtt/mL set and a 15 gtt/mL set.',
    src: 'Med math (Ch. 14). Magnesium doses from the Drug Box deck and TN protocols.',
    gen: 'mag', drill: 'mag',
    points: [
      'Drip rate (gtt/min) = volume (mL) × drop factor (gtt/mL) ÷ time (min).',
      '2 g in 100 mL = 2000 mg ÷ 100 mL = 20 mg/mL (0.02 g/mL).',
      'Whole bag: 100 mL × 10 gtt/mL = 1,000 gtt; 100 mL × 15 gtt/mL = 1,500 gtt. Divide by the minutes.',
      'Over 10 min: 100 gtt/min (10 set), 150 gtt/min (15 set). Over 20 min: 50 and 75. Over 30 min: 33 and 50. Over 60 min: 17 and 25.',
      'Part of the bag: volume = dose wanted ÷ concentration. For 1 g from 2 g/100 mL, that is 50 mL.',
      'Magnesium doses (Drug Box deck): torsades 1–2 g; pregnancy 2–4 g; drip 4 g/250 mL at 30–60 gtt/min. Indications: torsades, severe bronchoconstriction, seizure in pregnancy or postpartum.',
      'Round drip rates to a whole drop.'
    ],
    needed: [
      'The infusion time used on the exam (the question as remembered gives 2 g in 100 mL and the two drip sets, but not the minutes). The drill practices several times; the method does not change.'
    ],
    facts: [
      { q: 'Concentration of 2 g magnesium in 100 mL?', a: '20 mg/mL', wrong: ['2 mg/mL', '200 mg/mL', '0.2 mg/mL'] },
      { q: 'Drip rate formula?', a: 'Volume (mL) × drop factor (gtt/mL) ÷ time (min)', wrong: ['Time × drop factor ÷ volume', 'Volume ÷ drop factor × time', 'Dose ÷ concentration × time'] },
      { q: 'Magnesium dose for torsades (Drug Box deck)?', a: '1–2 g', wrong: ['4–6 g', '50 mg', '10 g'] },
      { q: 'A macrodrip set is…', a: '10, 15 or 20 gtt/mL', wrong: ['60 gtt/mL', '100 gtt/mL', '1 gtt/mL'] }
    ]
  },
  {
    id: 'arrest', name: 'Cardiac arrest algorithm', short: 'Arrest algorithm',
    ask: 'Label the cardiac arrest algorithm from page 13: every numbered box is blank and you fill it in.',
    src: 'ACLS (2025 AHA adult cardiac arrest algorithm, TN notes).',
    drill: 'arrest',
    link: ['acls', 'algos', 'ACLS › Cardiac arrest', 'algo', 'arrest'],
    points: [
      'Start CPR: give oxygen, attach the monitor/defibrillator.',
      'Rhythm shockable? Yes (VF/pVT): shock → CPR 2 min, IV/IO → rhythm check, shock → CPR 2 min, epinephrine every 3–5 min, consider advanced airway and capnography → rhythm check, shock → CPR 2 min, amiodarone or lidocaine, treat reversible causes.',
      'No (asystole/PEA): epinephrine as soon as possible → CPR 2 min, IV/IO, consider advanced airway and capnography → rhythm check; not shockable: CPR 2 min, treat reversible causes.',
      'At every rhythm check: organized rhythm → check a pulse; ROSC → post-cardiac arrest care; no ROSC → keep cycling.',
      'Doses (AHA): epinephrine 1 mg IV/IO every 3–5 min; amiodarone 300 mg, then 150 mg; lidocaine 1–1.5 mg/kg, then 0.5–0.75 mg/kg. TN: epinephrine 0.5 mg in VF/pVT and asystole (SOP 110, 109), 1 mg in PEA (SOP 105).',
      'Shock: biphasic per the device (often 120–200 J; maximum if unknown); monophasic 360 J.',
      'CPR quality: at least 2 in deep, 100–120/min, full recoil, minimal pauses, change compressors every 2 min, 30:2 without an advanced airway, 1 breath every 6 s with one.'
    ],
    needed: [
      'The box numbers on page 13. The Arrest algorithm drill numbers the boxes in the order the app draws the 2025 AHA chart; if page 13 numbers them differently (or is the 2020 chart), match the drill to it.'
    ],
    facts: [
      { q: 'First box of the cardiac arrest algorithm?', a: 'Start CPR, give oxygen, attach the monitor/defibrillator', wrong: ['Give epinephrine', 'Intubate', 'Check a glucose'] },
      { q: 'VF/pVT: after the first shock you…', a: 'Resume CPR for 2 min and get IV/IO access', wrong: ['Check a pulse for 30 s', 'Give amiodarone right away', 'Shock again immediately'] },
      { q: 'Shockable side: when does epinephrine come in?', a: 'After the second shock (during the next 2 min of CPR)', wrong: ['Before the first shock', 'Only after ROSC', 'After the fifth shock'] },
      { q: 'Shockable side: when do amiodarone or lidocaine come in?', a: 'After the third shock', wrong: ['Before the first shock', 'After the first shock', 'Never in VF'] },
      { q: 'Asystole/PEA: epinephrine is given…', a: 'As soon as possible', wrong: ['After 3 cycles of CPR', 'Only after a shock', 'Never'] },
      { q: 'Amiodarone doses in VF/pVT?', a: '300 mg, then 150 mg', wrong: ['150 mg, then 300 mg', '1 mg every 3–5 min', '6 mg, then 12 mg'] },
      { q: 'Compression rate?', a: '100–120/min', wrong: ['60–80/min', '80–100/min', '120–140/min'] },
      { q: 'Ventilation with an advanced airway in place?', a: '1 breath every 6 s (10/min) with continuous compressions', wrong: ['30:2', '1 breath every 2 s', '1 breath every 12 s with pauses'] }
    ]
  },
  {
    id: 'hts', name: 'H\'s and T\'s', short: 'H\'s & T\'s',
    ask: 'H\'s and T\'s.',
    src: 'ACLS (reversible causes).',
    gen: 'hts',
    link: ['acls', 'algos', 'ACLS › H\'s & T\'s', 'algo', 'hts'],
    points: [
      'H\'s: Hypovolemia, Hypoxia, Hydrogen ion (acidosis), Hypo-/hyperkalemia, Hypothermia.',
      'T\'s: Tension pneumothorax, Tamponade (cardiac), Toxins, Thrombosis (pulmonary), Thrombosis (coronary).',
      'Hypovolemia: fluids, blood, stop the bleeding. Hypoxia: oxygen, airway, ventilate, confirm tube.',
      'Hydrogen ion: ventilate well; bicarb for known severe acidosis. Hyperkalemia: calcium, sodium bicarbonate.',
      'Hypothermia: rewarm; not dead until warm and dead.',
      'Tension pneumo: needle decompression. Tamponade: fluids, pericardiocentesis. Toxins: the antidote (naloxone, bicarb for tricyclics, calcium, glucagon).',
      'Pulmonary thrombosis: fibrinolytic in hospital. Coronary thrombosis: cath lab (PCI).',
      'In PEA and asystole, finding and fixing the cause is the treatment.'
    ],
    facts: [
      { q: 'The H\'s of cardiac arrest?', a: 'Hypovolemia, hypoxia, hydrogen ion, hypo-/hyperkalemia, hypothermia', wrong: ['Hypertension, hypoxia, hemorrhage, hypoglycemia, hyperthermia', 'Hypovolemia, hypocalcemia, heart block, hypothermia, hypertension', 'Hypoxia, hypercarbia, hyponatremia, hypotension, hypomagnesemia'] },
      { q: 'The T\'s of cardiac arrest?', a: 'Tension pneumothorax, tamponade, toxins, thrombosis (pulmonary and coronary)', wrong: ['Tachycardia, trauma, temperature, toxins, tetany', 'Torsades, tamponade, tachypnea, thyroid, trauma', 'Tension pneumothorax, tachycardia, tetanus, thrombocytopenia, toxins'] }
    ]
  },
  {
    id: 'lytes', name: 'Sodium, potassium, calcium', short: 'Na, K, Ca',
    ask: 'Sodium, potassium, calcium.',
    src: 'Midterm review (electrolytes and the Na-K pump), Cardiology (Na-K pump page), Patho (electrolyte disorders, marked *).',
    reuse: ['midterm', 'electrolytes'],
    link: ['cardio', 'learn', 'Cardiology › Na-K pump', 'learn', 'pump'],
    points: [
      'Sodium (Na⁺): main extracellular cation, normal 135–145 mEq/L. Pulls water with it; rushes into the cell to start depolarization (phase 0).',
      'Potassium (K⁺): main intracellular cation, normal 3.5–5.0 mEq/L. Leaves the cell to repolarize it (phase 3).',
      'Calcium (Ca²⁺): normal about 8.5–10.5 mg/dL. Enters through slow channels in the plateau (phase 2) and triggers contraction; also clotting and nerve and muscle function.',
      'Na-K pump: 3 Na⁺ out, 2 K⁺ in, 1 ATP. Keeps the inside of the cell negative.',
      'High K⁺: peaked T waves, wide QRS, bradycardia, arrest (kidney failure, missed dialysis, crush, acidosis). Treat with calcium and sodium bicarbonate.',
      'Low K⁺: flat T waves, U waves, PVCs, VT, VF (diuretics, vomiting, diarrhea, alkalosis). Makes digoxin toxicity worse.',
      'Low Na⁺: too much water for the sodium; brain cells swell: confusion, seizures.',
      'Low Ca²⁺: tingling, carpopedal spasm, long QT (hyperventilation and alkalosis lower ionized calcium).'
    ],
    needed: [
      'Anything Pev asks beyond the slides on high sodium or high calcium: the app only has the low ones (and high and low potassium).'
    ],
    facts: [
      { q: 'Peaked T waves and a widening QRS suggest…', a: 'Hyperkalemia', wrong: ['Hypokalemia', 'Hypocalcemia', 'Hyponatremia'] },
      { q: 'U waves and PVCs suggest…', a: 'Hypokalemia', wrong: ['Hyperkalemia', 'Hypernatremia', 'Hypercalcemia'] },
      { q: 'Tingling and carpopedal spasm after hyperventilating suggest low…', a: 'Calcium', wrong: ['Sodium', 'Potassium', 'Glucose'] },
      { q: 'Confusion and seizures from too much water for the sodium is…', a: 'Hyponatremia', wrong: ['Hypernatremia', 'Hyperkalemia', 'Hypercalcemia'] },
      { q: 'Normal serum potassium?', a: '3.5–5.0 mEq/L', wrong: ['135–145 mEq/L', '8.5–10.5 mg/dL', '1.5–2.5 mEq/L'] },
      { q: 'Normal serum sodium?', a: '135–145 mEq/L', wrong: ['3.5–5.0 mEq/L', '95–105 mEq/L', '8.5–10.5 mg/dL'] },
      { q: 'Field treatment for hyperkalemia in the app?', a: 'Calcium and sodium bicarbonate', wrong: ['Potassium chloride', 'Furosemide only', 'Normal saline wide open only'] }
    ]
  }
];

// Cardiac arrest algorithm, one blank per box, in the order the app draws the
// 2025 AHA chart (js/acls-data.js). keys: every group must match; any word in
// a group counts.
window.FINAL_ARREST = {
  source: 'Built from the app\'s 2025 AHA adult cardiac arrest algorithm (ACLS section).',
  boxes: [
    { n: 1, side: 'start', answer: 'Start CPR. Give oxygen, attach the monitor/defibrillator.', keys: [['cpr', 'compressions']] },
    { n: 2, side: 'decide', answer: 'Rhythm shockable?', keys: [['shockable', 'rhythm']] },
    { n: 3, side: 'shock', answer: 'VF / pVT', keys: [['vf', 'v-fib', 'vfib', 'ventricular fibrillation', 'pvt', 'pulseless vt', 'v-tach', 'vt']] },
    { n: 4, side: 'shock', answer: 'Shock', keys: [['shock', 'defib']] },
    { n: 5, side: 'shock', answer: 'CPR 2 min. IV/IO access.', keys: [['cpr'], ['iv', 'io', 'access']] },
    { n: 6, side: 'shock', answer: 'Rhythm check. Still shockable: shock.', keys: [['shock', 'defib']] },
    { n: 7, side: 'shock', answer: 'CPR 2 min. Epinephrine every 3–5 min. Consider an advanced airway and capnography.', keys: [['cpr'], ['epi', 'epinephrine']] },
    { n: 8, side: 'shock', answer: 'Rhythm check. Still shockable: shock.', keys: [['shock', 'defib']] },
    { n: 9, side: 'shock', answer: 'CPR 2 min. Amiodarone (300 mg, then 150 mg) or lidocaine. Treat reversible causes.', keys: [['cpr'], ['amio', 'amiodarone', 'lido', 'lidocaine']] },
    { n: 10, side: 'noshock', answer: 'Asystole / PEA', keys: [['asystole', 'pea']] },
    { n: 11, side: 'noshock', answer: 'Epinephrine as soon as possible (1 mg IV/IO, then every 3–5 min).', keys: [['epi', 'epinephrine']] },
    { n: 12, side: 'noshock', answer: 'CPR 2 min. IV/IO access. Consider an advanced airway and capnography.', keys: [['cpr'], ['iv', 'io', 'access', 'airway']] },
    { n: 13, side: 'noshock', answer: 'Rhythm check. Shockable: go to the shock side. Not shockable: CPR 2 min, treat reversible causes (H\'s and T\'s).', keys: [['reversible', 'h\'s', 'hs', 'h and t', 'h&t', 'causes']] },
    { n: 14, side: 'end', answer: 'At every rhythm check: organized rhythm, check a pulse. ROSC: post-cardiac arrest care.', keys: [['rosc', 'post', 'pulse']] }
  ]
};

// The ECG parts to label on the drawn normal beat (ids from CARDIO_WAVES.parts),
// with the names and abbreviations accepted for each.
window.FINAL_LABEL = [
  { id: 'p', accept: ['p wave', 'p'] },
  { id: 'pr', accept: ['pr interval', 'pri', 'p-r interval'] },
  { id: 'prseg', accept: ['pr segment', 'p-r segment'] },
  { id: 'qrs', accept: ['qrs complex', 'qrs'] },
  { id: 'j', accept: ['j point', 'j'] },
  { id: 'st', accept: ['st segment', 's-t segment', 'st'] },
  { id: 't', accept: ['t wave', 't'] },
  { id: 'qt', accept: ['qt interval', 'qt', 'q-t interval'] },
  { id: 'u', accept: ['u wave', 'u'] },
  { id: 'tp', accept: ['tp segment', 't-p segment', 'tp'] },
  { id: 'rr', accept: ['r-r interval', 'rr interval', 'r to r', 'rr', 'r-r'] }
];

// Extra credit: every question is two parts (2 points each, 4 per question),
// 8 points maximum. Only what was remembered is here; nothing is filled in.
window.FINAL_EXTRA = {
  rules: 'Every extra-credit question has two parts, for 4 points a question. The most extra credit you can get is 8 points.',
  items: [
    { topic: 'Harry Potter', prompt: 'A Harry Potter question (the exact question was not remembered).' },
    { topic: 'Star Trek', prompt: 'A Star Trek question (the exact question was not remembered).' },
    { topic: 'Missouri Compromise', prompt: 'The Missouri/Mississippi compromise in the mid-1800s: what did it do?' },
    { topic: 'World War II', prompt: 'What started World War II, and what ended it?' },
    { topic: 'Peveto and the SEC', prompt: 'Which SEC school did Peveto graduate from, and which SEC school does he hate?' },
    { topic: 'Lord of the Rings', prompt: 'A Lord of the Rings question about the beacons being lit.' },
    { topic: 'S1Q3T3', prompt: 'Describe the S1Q3T3 phenomenon. What does it indicate?', clinical: true,
      note: 'Clinical, but not in the app or the Ch. 21 or Ch. 23 slides (the PE slides do not mention it). Look it up in the textbook.' }
  ]
};
