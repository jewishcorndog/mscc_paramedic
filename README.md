# Drug Box: paramedic study app

Study app for the Motlow State Community College paramedic program. It has ten
subjects, switched at the top of the page:

- **Pharmacology** (Drug Box), built from the class deck *Paramedic Pharmacology – TN
  Protocols* (rev. 08/15/2025). It covers all 32 drugs in the deck. The focus is what
  the written tests ask for: drug names, indications, contraindications, and adult and
  pediatric doses.
- **Cardiology** (Rhythm Box), built from Chapter 21 of *Sanders' Paramedic Textbook*
  (6th ed.): the lecture slides and the chapter outline. It covers ECG basics, 25
  rhythms and dysrhythmias, the 12-lead ECG, cardiac conditions, and treatments and devices.
- **A&P** (Body Box), built from Chapter 10 (*Review of Human Systems*) of *Sanders'
  Paramedic Textbook* (6th ed.), the lecture slides. It opens on how blood moves through the
  heart and body, then lays out all 13 body systems in one place. Topics beyond the slides
  are marked *.
- **Pathophysiology** (Patho Box), built from Chapter 11 of *Sanders' Paramedic Textbook*
  (6th ed.), *General Principles of Pathophysiology*: the lecture slides, including the
  tables and flowcharts that are pictures on the slides. It covers the whole chapter, with
  pH and acid-base balance in the most depth.
- **Legal** (Law Box), built from Chapter 6 (*Medical and Legal Issues*) of *Sanders'
  Paramedic Textbook* (6th ed.), the lecture slides, with a focus on negligence: the four
  elements, breach types, damages, ordinary vs gross negligence, and the defenses. It also
  covers the legal system, scope of practice, consent and refusal, confidentiality,
  transport, resuscitation and advance directives, crime scenes and documentation.
  Anything beyond the slides is marked * and Tennessee specifics are tagged **TN**.
- **OB** (OB Box), built from Chapter 45 (*Obstetrics*) of *Sanders' Paramedic Textbook*
  (6th ed.), the lecture slides, including the boxes that are pictures on the slides (fetal
  development by lunar month, stages of labor, Apgar, BEAU-CHOPS). It covers pregnancy week by
  week with viability, when each complication can happen, normal and complicated delivery, and
  newborn care. Anything beyond the slides is marked * (newborn resuscitation, dating terms, the
  modern edge of viability); the magnesium dose from the class Drug Box deck is tagged **TN**.
- **Midterm** (Midterm Box): review for the midterm, built around the instructor's topic
  list: negligence, electrolytes and the Na-K pump, patient assessment, acid-base balance,
  blood flow through the heart, the conduction system and intrinsic rates, intubation
  DOPE, med math and drip rates, rhythm/ECG/12-lead analysis, and COPD and asthma.
- **ACLS** (Code Box): the adult algorithms of the 2025 AHA Guidelines for CPR and ECC
  (cardiac arrest, post-arrest care, bradycardia, tachycardia, ACS, stroke) and megacodes
  to run as team leader. Where the Tennessee EMS protocol guidelines (2022-23) differ from
  AHA, the app says so and tags it **TN**.
- **Trauma** (Trauma Box), built from Chapters 35–42 of *Sanders' Paramedic Textbook*
  (6th ed.), the lecture slides: trauma overview and mechanism of injury, bleeding and
  soft-tissue trauma, burns, head/face/neck, spine, chest, abdominal and orthopaedic trauma.
  It opens on the primary survey and the 2021 field triage guideline. Anything beyond the
  slides is marked * and Tennessee notes are tagged **TN**.

Always check against your current protocols and your instructor. This app is a
study aid, not a clinical reference.

## Study modes

| Tab | What it does |
| --- | --- |
| **Cards** | Flashcards. The front can show the drug (you recall the info) or the info (you name the drug), or mix both. Cards you miss come back later in the same round. |
| **Quiz** | Mixed questions: multiple choice ("Which drug is indicated for…", "Which of these is the adult dose of…", with realistic wrong doses), fill in the missing dose number, name the drug from its indications and dose, and name one indication or contraindication. |
| **Write** | Practice for the written test. Pick exactly which drugs to write out (tap them, add a whole group, or take your weakest 5), then for each drug you type out indications, contraindications, adult dose and pediatric dose. The app checks each item from the deck and marks it ✓ or ✗. Tap a line to flip it if the checker got it wrong. There is also a warm-up: list every drug on the list from memory. |
| **Drugs** | Searchable reference with everything from the deck, including the secondary info (trade names, class, mechanism, adverse reactions, TN/NASEMSO protocols, memory tricks). |
| **Stats** | Accuracy per drug and topic, weakest first, with a button to study your weakest 8. |
| **Learn** | Chapters 13 and 14 of *Sanders' Paramedic Textbook*: routes and their rates of absorption (Table 13-2), pharmacokinetics and pharmacodynamics (with a drug-level curve), receptors and the autonomic nervous system (and what each Drug Box drug does at its receptor), drug classes, and how to give meds (six rights, injection angles, IV complications, med errors). Read it, or drill it with its own flashcards and quiz. Items marked * go beyond the slides. |
| **Math** | Med math practice with fresh numbers every time: desire over have (D/H × Q), weight-based doses, IV flow rates, drug drips, concentrations, lb ↔ kg, metric, temperature and ET doses. Type the answer and see every step worked out. A **Formulas** page has D/H × Q, ratio and proportion, dimensional analysis, the drip formulas and the equivalents. |

**Change** (on the Cards and Quiz tabs) picks which drugs to study (all of them, a
group such as Cardiac or RSI, your weakest, or hand-picked) and which topics to include.
Secondary info such as trade names or mechanism of action can be switched on there too.

Progress is saved in the browser you use (localStorage), so it stays on that device.

## Cardiology modes

| Tab | What it does |
| --- | --- |
| **Strips** | Name the rhythm on a 6-second lead II strip. Pick which rhythms to drill (by group or one at a time, or your weakest 6) and answer by multiple choice, from the full list, or by typing the name. Choose drawn strips, real recorded strips, or a mix. After each strip you see the rules for interpretation and what the rhythm you picked would have looked like. |
| **Cards** | Flashcard decks: strips, rhythm rules (rate, rhythm, QRS, P waves, PR), rhythm causes and care, conditions, treatments and devices, ECG basics, the sodium-potassium pump and cardiac cell, the conduction pathway, intervals and rhythm analysis (name the highlighted part of a drawn beat, measure the PR, QRS, QT and rate by counting boxes, the five steps), the 12-lead (drawn 12-leads to name, plus walls, axis and blocks), 12-lead MI (find the MI, its stage, STEMI vs NSTE-ACS), and bundle branch blocks (drawn blocks to name, the V1/V6 turn signal, fascicles, risk and care). |
| **Quiz** | Multiple-choice questions mixed from the same topics, including "Count the small boxes: how long is the PR interval?", "Which part of the beat is highlighted?", "What does this 12-lead show?", "What is the axis?", "Where is this MI?" "What stage is this STEMI?", "Which conduction block is this?" and V1/V6 turn-signal questions on drawn 12-leads. |
| **Learn** | Reference for every rhythm (with a sample strip you can redraw, or a real one), condition, treatment and ECG fact. The **Na-K pump** page starts with where the heart's electricity comes from and walks one beat through a membrane diagram (channels opening, ions moving, inside voltage on a meter: rest, threshold, depolarization, plateau, repolarization, reset), then steps through the pump cycle (3 Na⁺ out, 2 K⁺ in), shows calcium's electrical and contractile jobs (trigger calcium, release from the sarcoplasmic reticulum, troponin, relaxation) with calcium channel blockers, calcium for hyperkalemia, digoxin and calcium levels at the bedside, shows the action potential phases 0 to 4 for muscle and pacemaker cells with the refractory periods, and ties electrolytes, digoxin and channel blockers to the rhythms they cause. The **Intervals** page draws one beat to scale on ECG paper and highlights each part in turn (P wave, PR interval, PR segment, QRS, J point, ST segment, T wave, QT, U wave, TP segment, R-R) with what it represents electrically, how it is measured, the normal value in seconds and small boxes, and what an abnormal one suggests, linked to the matching rhythms; it also has a normal-values table and a QTc calculator (Bazett). The **Analyze** page walks a random (or chosen) drawn strip through the five questions and five steps from slides 42–48 (is the patient sick, rate, rhythm, QRS, P waves, PR), revealing this strip's answer at each step and a six-second count, then names it; below that, an interpretation sort (narrow or wide, regular or irregular, then rate and P waves) points to each rhythm. The **Conduction** page walks a beat from the SA node through the atria, AV node, bundle of His, bundle branches and Purkinje fibers on a heart diagram, lights up the matching part of the ECG, and lists each pacemaker's intrinsic rate, where each block happens and how ectopic beats start. The **12-lead** page draws a full 12-lead for any of 18 findings (normal, STEMI by wall including RV and posterior, pericarditis, RBBB, LBBB, hemiblocks, bifascicular block, and the five can't-miss ECGs), tints the leads to look at and the reciprocal leads, can add V4R and V7–V9, and covers which leads see which wall, axis by leads I, aVF and II, the five-step infarct analysis and chest lead placement. Its **MI** tab draws any STEMI (including anterolateral, inferolateral and inferoposterior) and steps it through hyperacute T waves, ST elevation, Q waves, T inversion and old MI, and covers ischemia vs injury vs infarction, STEMI criteria, wall-artery-complication table, NSTE-ACS (ischemic ST depression, Wellens), old MI, STEMI equivalents (posterior, Sgarbossa, RV infarct), mimics and field care. Its **Bundle branch blocks** tab draws any of 9 conduction findings (normal, RBBB, incomplete RBBB, LBBB, anterior and posterior hemiblock, RBBB with either hemiblock, and trifascicular block), walks the six-step read (supraventricular? QRS ≥ 0.12 s? turn signal in V1, confirm in I and V6, axis, PR), shows normal, RBBB and LBBB side by side in V1 and V6, and covers RBBB vs LBBB, incomplete RBBB, the three fascicles and how many are blocked, why a BBB matters on a call (complete heart block risk, new BBB with MI, LBBB hiding an MI, wide-complex tachycardia) and field care, from slides 123, 133–137 and 142–144. |
| **Stats** | Accuracy per rhythm (strips, rules, care), per 12-lead finding, per MI question type, per bundle branch block, per wave and measurement, and per condition, with a button to drill your weakest strips. |

## A&P modes

| Tab | What it does |
| --- | --- |
| **Learn** | The **Overview** steps through the route of blood (body → venae cavae → right heart → lungs → left heart → aorta → body) on a diagram that lights up each stop, compares the pulmonary and systemic circuits, lists the vessels in order, has a "put it in order" drill, and shows every body system on one page. Also each system's topics with "In the field" notes, a searchable glossary, normal adult values, and applied cases with their answers. |
| **Cards** | Flashcard decks: blood flow ("where does it go next?"), terms (term to meaning, meaning to term, or mixed), key facts, normal values, applied cases ("what is going on in this patient's body?"), and the key points of each topic. Pick which body systems to include. |
| **Quiz** | Multiple-choice questions on blood flow, terms, key facts, normal values and applied cases, with the reason after each one. |
| **Stats** | Accuracy per body system for terms, facts and applied cases, with a button to study your weakest system. |

A&P content lives in `js/ap-data.js`.

The strips are drawn by `js/ecg.js`, not copied from the textbook. Each one is generated
fresh on standard ECG paper (25 mm/s, 10 mm/mV; small box 0.04 s, large box 0.20 s)
with a random rate, PR interval and beat placement inside the rhythm's textbook range,
so no two are the same.

The 12-leads are drawn by `js/twelve.js`. The P, QRS and T waves come from a few electrical
vectors (septum, apex, lateral wall, base), and each lead records the part of each vector
pointing toward it, so all 12 leads agree with each other and turning the vectors changes
the axis in every lead at once. ST elevation and depression, the extra R or Q waves and the
Brugada and ARVD shapes are added per lead from each finding's textbook leads. Wide screens
get the standard 3 × 4 printout with a 10-second lead II strip; phones get the same leads in
two columns (limb leads, chest leads) so nothing needs side scrolling. A STEMI can also be drawn at any stage (hyperacute, acute, evolving with Q waves,
T inversion, old). 12-lead content lives in `CARDIO_TWELVE`, MI content in `CARDIO_MI`, and bundle branch block content in `CARDIO_BBB` in
`js/cardio-data.js`, from slides 30–31, 131–161 and 170–177 and the chapter outline; wall and artery maps,
lead placement and a few criteria are standard ECG teaching and are marked that way.

Real strips come from the [MIT-BIH Arrhythmia Database](https://physionet.org/content/mitdb/1.0.0/)
(Moody GB, Mark RG. The impact of the MIT-BIH Arrhythmia Database. IEEE Eng in Med and Biol
20(3):45-50, 2001; Goldberger AL et al., PhysioBank, PhysioToolkit, and PhysioNet, Circulation
101(23):e215-e220, 2000), used under the Open Data Commons Attribution License v1.0. Each strip
shows its record number and time. `tools/extract_mitdb_strips.py` cuts 6-second lead II (MLII)
windows from the database's rhythm and beat annotations, removes baseline wander, downsamples
to 180 Hz and writes `js/real-strips.js` (needs `pip install wfdb numpy`):

    python3 tools/extract_mitdb_strips.py path/to/mit-bih-arrhythmia-database-1.0.0 > js/real-strips.js

The database has real examples of 15 of the rhythms. Sinus bradycardia, PJCs, VF, torsades,
asystole, first-degree, Wenckebach and complete heart block, wandering pacemaker and sinus
arrhythmia stay drawn.

Cardiology content lives in `js/cardio-data.js` (waves, intervals and rhythm analysis in `CARDIO_WAVES`, from slides 33–48 and 158–159; durations the slides don't give, such as the P wave and PR, are starred). `js/waves.js` draws the labeled beat; every boundary falls on a small-box line so the measuring questions can be counted exactly. The slides leave the "rules for
interpretation" blank for most rhythms after the atrial ones (they are tables in the
book), so those rules use standard ECG criteria and the app labels them that way. The
same goes for a few ECG basics (box times, rate methods, 12-lead wall/lead groups).

## Pathophysiology modes

| Tab | What it does |
| --- | --- |
| **Learn** | **pH**: the acid-base balance (carbonic acid and the lungs against bicarbonate and the kidneys) as a seesaw with a pH gauge from 6.9 to 8.0. Pick one of 22 patients (opioid overdose, DKA, vomiting, cardiac arrest…) to see what tips the balance, then step to the body's compensation and watch the pH move back. **pH flowcharts**: the chapter's cause and compensation flowcharts for each disturbance. **Topics**: 31 topics in six groups (pH and acid-base, the cell, fluids and electrolytes, hypoperfusion and shock, inflammation and immunity, stress and disease). **Shock**: the shock types side by side. **ABG**: practice blood gases with a step-by-step interpretation, or type in your own. **Facts**: 94 key facts and normal values, searchable. |
| **Cards** | pH scenario cards (name the disturbance and its compensation), topic cards, key facts and practice ABGs. The pH page has a button for a pH-only deck. |
| **Quiz** | Multiple choice from pH scenarios, the topic groups, key facts and ABG interpretation. The pH page has a button for a pH-only quiz. |
| **Stats** | Accuracy overall, on pH scenarios and on ABGs, and per topic, weakest first. |

Content lives in `js/patho-data.js`. Material the slides don't spell out (reading an ABG,
IV fluid tonicity, specific electrolyte disorders, the shock comparison) is marked with *.
Table 11-2 gives serum bicarbonate as 22–30 mEq/L; blood gas interpretation uses the usual
arterial range of 22–26. `js/abg.js` interprets blood gases and makes practice gases whose
pH is computed from the PaCO₂ and HCO₃⁻ (Henderson-Hasselbalch), so every gas is
internally consistent.

## Legal modes

| Tab | What it does |
| --- | --- |
| **Learn** | The **Negligence** page: the four elements (each with an example and what happens if it is missing), ordinary vs gross negligence side by side, malfeasance/misfeasance/nonfeasance, damages, defenses, and a "which element is missing?" drill. Also every topic, a searchable glossary, and every scenario with its answer. |
| **Cards** | Flashcard decks: terms (term to meaning, meaning to term, or mixed), key facts, scenarios ("what do you do?"), and the key points of each topic. Pick which areas to include. |
| **Quiz** | Multiple-choice questions on terms, key facts, scenarios and missing negligence elements, with the reason after each scenario. |
| **Stats** | Accuracy per area for terms, facts and scenarios, with a button to study your weakest area. |

Legal content lives in `js/legal-data.js`.

## OB modes

| Tab | What it does |
| --- | --- |
| **Learn** | **Pregnancy**: a week slider from 0 to 42 weeks. For the week you pick it shows whether the baby could survive if born (previable, periviable, viable with NICU care, preterm, term, postterm), the trimester, embryo or fetus, that lunar month's development from Box 45-1, fundal height on a drawing, what is happening to the mother, and which complications can happen that week. Below that, the week lines to know (8, 12, 20, 22–24, 29–32, 37, 42) and the dating terms. **Complications**: a timeline of 23 conditions across pregnancy, labor and delivery, and the 6 weeks after, with the usual window and the possible window for each (tap one for details), and bleeding in pregnancy side by side. **Delivery**: stages of labor, signs of imminent delivery, the OB kit, a step-by-step normal delivery, and every complicated delivery (what you see, what you do). **Newborn**: an Apgar calculator, "score this newborn" practice, newborn resuscitation and SpO2 targets, and the premature newborn. Also every topic, the terms, and every scenario with its answer. |
| **Cards** | Flashcard decks: terms, key facts, "when can it happen?" for each complication, scenarios, and the key points of each topic. Pick which areas to include. |
| **Quiz** | Multiple choice on terms, key facts, scenarios, complication timing, viability by week and Apgar scoring, with the reason after each one. |
| **Stats** | Accuracy per area for terms, facts, scenarios and timing, with a button to study your weakest area. |

OB content lives in `js/ob-data.js`.

## Midterm modes

| Tab | What it does |
| --- | --- |
| **Review** | A review sheet for each of the 10 midterm topics, with a button to drill that topic and, where the app has a deeper section (Cardiology's Na-K pump page, for example), a link to it. |
| **Exam** | A mixed practice exam (20, 40, 60 or 100 questions) spread evenly over the topics you pick. Med math (D/H × V, weight-based doses, drip rates, dopamine and lidocaine drips) and ABG questions are generated fresh each time; the ECG topic includes the handout strips. Answers can show after each question or only at the end (test mode). Results break down by topic, with the missed questions explained. |
| **Strips** | The 36 strips from the class handout *Send home rhythms*, checked against its answer key, by multiple choice or "say it, then reveal". |
| **Stats** | Accuracy per topic and per handout strip. |

Midterm content lives in `js/midterm-data.js`. The handout strips are in `img/midterm/`
(strips 1 to 30 were generated with 12LeadTrainer.com).

## ACLS modes

| Tab | What it does |
| --- | --- |
| **Algorithms** | Each 2025 AHA adult algorithm as a flowchart (steps, decision points and their branches) with its doses and details, plus pages for drugs and energies, the H's and T's, and a Tennessee vs AHA table. TN notes sit on the steps they change; items that changed in 2025 are tagged **2025**. |
| **Megacode** | Eight cases run like a megacode testing station: a dispatch, then stages with a code clock, vitals and a fresh monitor strip. Call the rhythm, then choose the next action; the rhythm changes as the case goes (VF to ROSC, heart block to pacing to VF, stable to unstable SVT, PEA from hyperkalemia, VT, STEMI, torsades, stroke). Feedback after each decision, or only at the end (test mode), and a debrief with the key points and the decisions to review. |
| **Cards** | Flashcard decks: drugs and energies, key facts, and Tennessee vs AHA. |
| **Quiz** | Multiple choice: key facts, doses and energies, "here is the monitor, what next?" strips, and single decisions pulled from the megacodes. |
| **Stats** | Accuracy per algorithm, best score per megacode, and a button to quiz your weakest algorithm. |

ACLS content lives in `js/acls-data.js`. Doses and energies follow the 2025 AHA algorithm
cards; a few standard ACLS teaching points the cards do not print (pacing technique, signs of
ROSC, diltiazem dose, unsynchronized shocks for polymorphic VT) are marked *. Tennessee notes
come from the *Tennessee EMS ALS/BLS Blended Protocol Guidelines 2022-23* (SOP numbers given)
and the class pharmacology deck. The biggest differences: adenosine starts at 12 mg in TN
(AHA 6 mg), arrest epinephrine is 0.5 mg in VF/pVT and asystole (AHA 1 mg), atropine starts at
0.5 mg (AHA 1 mg), and TN gives fixed cardioversion energies (50, 100, 200 J).

## Trauma modes

| Tab | What it does |
| --- | --- |
| **Learn** | The **Primary survey** page: XABCDE as a chain with what to look for and do at each step, the slides' nine components of trauma assessment, a "what do you fix first?" drill, the 2021 National Guideline for the Field Triage of Injured Patients (red and yellow criteria) with a "where does this patient go?" drill, a tap-to-score Glasgow Coma Scale, and the ATLS classes of hemorrhage. Also 56 topics in 12 areas (one or two per chapter), a searchable glossary, every scenario with its answer, and a **TN notes** table. |
| **Cards** | Flashcard decks: terms (term to meaning, meaning to term, or mixed), key facts, scenarios, and the key points of each topic. Pick which areas (chapters) to include. |
| **Quiz** | Multiple choice on terms, key facts, scenarios, and the what-first and triage drills, with the reason after each scenario. |
| **Stats** | Accuracy per area for terms, facts and scenarios, with a button to study your weakest area. |

Trauma content lives in `js/trauma-data.js`. Material the slides do not cover (XABCDE order,
classes of hemorrhage, GCS item scores, Beck's triad, needle decompression sites, the rule of
nines percentages, special populations) is marked *. Where the slides and standard teaching
disagree, the app follows the slides and says so: Parkland is 2–4 mL × kg × %TBSA, moderate TBI
is GCS 9–13, and amputated parts go in a sealed bag floated in ice water. Two slide slips are
noted rather than copied: epidural bleeds come from the middle meningeal artery (the slide says
middle cerebral), and Kehr's sign is classically left shoulder pain from the spleen. The trauma
slides have no Tennessee content; TN notes come from the class pharmacology deck.

## Final review modes

| Tab | What it does |
| --- | --- |
| **Review** | A sheet for each of the 20 topics (14 remembered from the final, plus Apgar, previa and abruption, ACLS drugs, the Cincinnati stroke scale, anaphylaxis, and infectious disease periods with antigens and antibodies from the later review notes): what the exam asked, the points the app already has (with sources), a dashed **Needs your textbook** box where the app has no source (CPAP and a falling BP, "right lateral" vs "left lateral" leads, the page-13 box numbers, the mag drip run time, anything beyond the slides on high sodium or calcium and on CHF). Stroke, PE and asthma come from the Ch. 23 Respiratory and Ch. 24 Neurology slides; S1Q3T3, the modified MEND and the delta, gamma and epsilon cell hormones were looked up on request and sit in a blue "Looked up" box with their source. Each sheet has a drill button and a link to the deeper section. The extra-credit questions are listed as prompts; only the clinical one (S1Q3T3) has a looked-up answer. |
| **Exam** | Mixed multiple choice over the topics you pick, with fresh mag drip problems and 12-lead and H's and T's questions drawn from the Cardiology and ACLS data; DOPE, asthma and electrolytes also pull the Midterm questions. |
| **Mag drip** | 2 g magnesium in 100 mL on a 10 or 15 gtt/mL set: whole-bag and part-of-the-bag problems, typed answers, every step shown, and a rate table. |
| **Arrest algorithm** | The cardiac arrest algorithm with all 14 boxes blank. Fill them in and check; the checker looks for key words. Box numbers follow the app's 2025 AHA chart. |
| **Label NSR** | One normal beat with each part highlighted in turn: type its name, then see what it represents and its normal duration. |
| **Stats** | Accuracy per topic and per algorithm box. |

Final review content lives in `js/final-data.js`.

## Running it

It's a static site with no build step:

- Open `index.html` in a browser, or
- Turn on GitHub Pages (Settings → Pages → deploy from this branch, root folder) to get a
  link you can add to your phone's home screen.

## How answers are checked

`js/grading.js` does the checking:

- **Drug names** allow small typos and accept trade names and common shorthand
  (Zofran, Versed, amio, bicarb, D50…).
- **Lists** (indications, contraindications) match on keywords and know common EMS
  abbreviations (2nd/3rd degree HB, VF/VT, ALOC, CCB OD…).
- **Doses** count only when every number in the deck's dose is in your answer.

Run the tests with `node tests/grading.test.js`, `node tests/cardio.test.js`,
`node tests/ap.test.js`, `node tests/patho.test.js`, `node tests/legal.test.js`,
`node tests/ob.test.js`, `node tests/midterm.test.js`, `node tests/acls.test.js`, `node tests/trauma.test.js` and `node tests/final.test.js`.

## Updating the drug list

All drug content lives in `js/drugs.js`, one object per drug. To pull text from a new
version of the deck:

```sh
python3 tools/extract_pptx_text.py "Paramedic Pharmacology.pptx" > slides.txt
```

Slides that are only pictures (the Ketamine protocol screenshots, for example) come
out empty and have to be typed in by hand.

### Notes on the transcription

- The Adenosine slide lists trade and generic names swapped. The app uses generic
  *adenosine* and trade *Adenocard*.
- Epinephrine is split into **1:10,000** (cardiac arrest, push-dose pressor) and
  **1:1,000** (anaphylaxis, croup), matching the deck.
- Ketamine's adult doses come from the protocol screenshots in the deck. The deck
  gives no pediatric Ketamine dose.
- The deck gives no separate contraindications for Calcium Gluconate, so that topic is
  left out of quizzes for it.
