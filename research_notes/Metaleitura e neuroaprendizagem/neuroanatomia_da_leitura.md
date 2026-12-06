# Neuroanatomy of reading: from the eye to comprehension and memory (neuroanatomia da leitura)

> Research notes, 2026-12-06. Written in English (raw research notes) with the **Portuguese name of every brain structure** in parentheses. Meant for a report writer who will turn it into a plain-language explainer ("o que acontece no seu cérebro quando você lê") for a Brazilian layperson.
>
> **Session limits, so the writer knows how far to trust each item:** the shared web-search budget ran out partway through, and full-text fetches from `pmc.ncbi.nlm.nih.gov` and `unicog.org` were blocked by the session's network allowlist. Most findings below therefore come from search-result abstracts and summaries of the primary papers, not from reading the full texts. Items marked **[unverified this session]** are standard numbers from the literature (mostly Rayner 1998) that I know but could not re-check against the full text. They belong to the cited paper but should be checked before they're printed. Analogies (marked "Analogy:") are teaching devices, not scientific claims.

---

## 1. Eye and early vision: fovea, saccades, fixations, perceptual span, and the brain structures that steer the eyes

### Takeaway
Reading is not a smooth glide. The eyes make a series of jumps (saccades, ~20–50 ms each, during which vision is largely suppressed) between stops (fixations, ~200–250 ms each), and only a small central window, the fovea, sees letters sharply. Where and when the eyes move next is decided mostly by how easy the current word is to recognize: a fronto-parietal "gaze network" (frontal eye fields, supplementary eye fields, intraparietal sulcus) plans the moves, and subcortical structures (superior colliculus, cerebellum, brainstem) carry them out.

### Cited Findings

**Fixations, saccades, regressions (behavior)**
- Fixations typically last about **200–250 ms**, saccades about **20–50 ms**, and readers vary considerably. These figures are secondary citations of Rayner (2009), "Eye movements and attention in reading, scene perception, and visual search" (35th Bartlett Lecture), *QJEP* 62(8):1457–1506 — [Rayner 2009 PDF](https://pages.ucsd.edu/~bkbergen/cogs200/Rayner-Bartlett.pdf); [DOI](https://doi.org/10.1080/17470210902816461)
- Eye movements are motor responses that take time to plan. Saccade latency is roughly **175–200 ms**, so the next saccade has to be programmed *during* the current fixation — [Rayner 2009](https://pages.ucsd.edu/~bkbergen/cogs200/Rayner-Bartlett.pdf)
- Rayner's 1998 *Psychological Bulletin* review (vol. 124(3):372–422) is the canonical synthesis of the perceptual span, saccade characteristics, integration across saccades, eye-movement control and individual differences, including dyslexia — [PubMed 9849112](https://pubmed.ncbi.nlm.nih.gov/9849112/)
- **[unverified this session]** Standard numbers usually cited from Rayner 1998: mean fixation in silent reading is ~225–250 ms; the average saccade spans ~7–9 letter spaces; ~10–15% of saccades are **regressions** (backward jumps); content words are fixated ~85% of the time and function words ~35%; short words (2–3 letters) are skipped most of the time, while words of 8+ letters are almost always fixated — [Rayner 1998](https://pubmed.ncbi.nlm.nih.gov/9849112/)
- A later retrospective on Rayner's 40-year legacy covers how the paradigms for measuring the perceptual span were developed, and how the span relates to attention, reading experience and linguistic variables — [Clifton, Ferreira, Henderson et al. 2016, *J. Memory and Language*](https://clok.uclan.ac.uk/26495)

**Fovea, parafovea, periphery and the perceptual span**
- **[unverified this session]** Rayner's reviews define the **fovea** as the central ~2° of vision (roughly 6–8 letters at normal reading distance), the **parafovea** as extending out to ~5° on each side, and the **periphery** as everything beyond. Acuity falls off steeply outside the fovea, which is why only about 7–8 letters are sharp in any one fixation — [Rayner 1998](https://pubmed.ncbi.nlm.nih.gov/9849112/)
- **[unverified this session]** The **perceptual span** (the region from which useful information is taken in during one fixation) is **asymmetric**: about **3–4 letters left** of fixation and **14–15 letters right** for left-to-right readers (McConkie & Rayner 1975, gaze-contingent "moving window"). The asymmetry flips for right-to-left scripts such as Hebrew. The **word identification span** (where letters are actually identified) is smaller, ~7–8 letters to the right — [Rayner 1998](https://pubmed.ncbi.nlm.nih.gov/9849112/); [Clifton et al. 2016](https://clok.uclan.ac.uk/26495)
- Parafoveal processing review: covers corpus analyses and gaze-contingent display-change experiments, **word skipping**, parafoveal-on-foveal effects, and **n+1 / n+2 preview benefit**. Reading is faster when a parafoveal preview of the next word is available — [Schotter, Angele & Rayner 2012, *Attention, Perception & Psychophysics* 74:5–35](https://doi.org/10.3758/s13414-011-0219-2)

**Saccadic suppression (why the world doesn't "smear" during jumps)**
- Active suppression of motion signals, together with saccadic suppression, keeps visual experience stable and continuous. Suppression is strongest for low-spatial-frequency luminance signals but is never complete, and neural activity, not just the retinal image, is actively dampened during saccades — [Binda & Morrone 2018, "Vision During Saccadic Eye Movements," *Annual Review of Vision Science* 4:193–213](https://arpi.unipi.it/handle/11568/931022) ([PDF](https://www.pisavisionlab.org/wp-content/uploads/2019/12/2018_bindaMorroneVisNeuroRev.pdf))

**Reading speed and the limits of "speed reading"**
- Rayner, Schotter, Masson, Potter & Treiman (2016) conclude there is a **speed–accuracy trade-off**: readers are unlikely to double or triple their reading speed while keeping normal comprehension. Claims of super-fast reading with good comprehension are "not in line with what we know about the way language is visually and cognitively processed." Modest gains come from ordinary practice and better language skill, and speed-reading courses mostly train skimming — [APS summary](https://www.psychologicalscience.org/publications/speed_reading.html); [PSPI 17(1):4–34](https://www.psychologicalscience.org/journals/pspi/1529100615623267/)

**Computational models: E-Z Reader vs SWIFT**
- **E-Z Reader** (Reichle, Rayner, Pollatsek) is a *serial attention-shift* model: word n is identified before attention moves to word n+1. A first stage of lexical processing (a "familiarity check") triggers programming of the next saccade, and full identification then shifts attention. The 2003 *BBS* target article argues it is the most comprehensive model — [Reichle et al. 2003, PubMed 15067951](https://pubmed.ncbi.nlm.nih.gov/15067951/)
- **SWIFT** (Engbert, Kliegl and colleagues) is the main competitor and the most developed *parallel, gradient-attention* model: several words are processed at once across a spatial attention gradient. Rayner notes that E-Z Reader attracts most attention because it is transparent and makes clear predictions — [Rayner 2009, "Eye movements in reading: Models and data," *JEMR* 2(5)](https://bop.unibe.ch/JEMR/article/view/2281)
- Simulations with E-Z Reader suggest that the main difference between children and adults is the **rate of lexical processing** — [Rayner 2009 JEMR](https://bop.unibe.ch/JEMR/article/view/2281)
- A recent corpus comparison (conference abstract, preliminary) found SWIFT better at participant-level measures and E-Z Reader better at word-level measures — [AMLaP abstract](https://www.uni-saarland.de/fileadmin/upload/fakultaet-p/amlap/Abstracts/submission_182.pdf)

**Brain structures that move the eyes during reading**
- fMRI with simultaneous eye tracking during natural reading shows a shared **gaze network** of frontal eye fields (FEF), supplementary eye fields (SEF) and intraparietal sulcus (IPS) for both real text and pseudo-text, plus a language network that engages only for real text — [Choi, Desai & Henderson 2014, *Frontiers in Human Neuroscience* 8:1024](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2014.01024/full)
- Fixation duration during text reading tracks activation in **both oculomotor and language areas**, which links "how long the eyes stay" to "how hard the word is" — [Henderson, Choi, Lowder & Ferreira 2016, "Neural correlates of fixation duration in natural reading," *NeuroImage*](https://viscoglab.ucdavis.edu/sites/g/files/dgvnsk12381/files/inline-files/neural_correlates_of_fixation_duration_in_natural_reading.pdf)
- Natural reading compared with scene viewing in fMRI: [Choi & Henderson 2015, *Neuropsychologia*](https://viscoglab.ucdavis.edu/sites/g/files/dgvnsk12381/files/media/documents/choihenderson_np_2015.pdf)
- The superior colliculus (a midbrain structure) integrates sensory and cortical signals to trigger and aim saccades, and the cerebellum refines saccade timing and accuracy through feedback. These are general oculomotor facts; I found **no fMRI reading study** reporting these structures directly — [Nature Index topic summary (aggregator, weak source)](https://www.nature.com/nature-index/topics/l4/neural-mechanisms-of-eye-movement-control)

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Retina, fovea (retina, fóvea) | Back of the eye; fovea is a central pit ~2° wide | Turns light into neural signals; only the fovea has enough acuity to identify letters | Every fixation, ~200–250 ms | Rayner 1998/2009 (above) | A camera sensor that is only in focus in the middle |
| Parafovea (parafóvea) | Ring out to ~5° around the fovea | Gives a blurry preview of the next word(s): length, first letters, enough to decide whether to skip | During the fixation on word n | Schotter et al. 2012 | The headlights showing the road ahead, but not the signs' text |
| Frontal eye fields (campos oculares frontais) | Frontal lobe, around the precentral sulcus / caudal middle frontal gyrus, both hemispheres | Plan and launch voluntary saccades; part of the dorsal attention network | Saccade programming starts ~175–200 ms before the jump | Choi et al. 2014 | The driver who decides where to turn |
| Supplementary eye fields (campos oculares suplementares) | Dorsomedial frontal cortex | Sequencing and timing of saccades | Same | Choi et al. 2014 | The co-pilot keeping the rhythm |
| Intraparietal sulcus / parietal eye field (sulco intraparietal / campo ocular parietal) | Parietal lobe, both hemispheres | Spatial map of where the next word is; directs attention to the target | Same | Choi et al. 2014 | The GPS map |
| Superior colliculus (colículo superior) | Midbrain roof (tecto do mesencéfalo) | Final "fire the saccade" command and target selection | Milliseconds before each saccade | General oculomotor neuroscience (no reading-specific fMRI found) | The trigger of a camera flash |
| Cerebellum, oculomotor vermis (cerebelo, vérmis oculomotor) | Back of the brain, under the occipital lobe | Calibrates saccade size and timing so the eyes land on the right letter | Online, continuous | General oculomotor neuroscience | The self-correcting autofocus |
| Brainstem saccade generators (geradores de sacada do tronco encefálico: formação reticular pontina paramediana, núcleos oculomotores) | Pons/midbrain | Drive the eye muscles | Each saccade (20–50 ms) | General neuroscience (not searched this session) | The motors that turn the camera |

### Inferences
- With saccade latency (~175–200 ms) taking up most of a ~200–250 ms fixation, the brain **cannot wait for full comprehension** before it moves the eyes. It has to commit to the next move after only partial recognition of the word, which is exactly what E-Z Reader's "familiarity check" models. A good line for laypeople: "your eyes are already leaving the word before you have fully understood it."
- Because the FEF–SEF–IPS gaze network is active for pseudo-text as well, the "steering" is partly generic visual-attention machinery. Language areas then *modulate* fixation durations (difficult words → longer fixations).
- The overlap of FEF + IPS with what attention research calls the dorsal attention network suggests that eye movements in reading are effectively the visible trace of the reader's spatial attention.

### Gaps
- The exact perceptual-span numbers (3–4 left / 14–15 right), the 2° fovea, the skipping rates and the regression percentages could not be re-verified from full texts this session (fetch blocked, search budget exhausted). They are standard Rayner (1998) figures, but the writer should confirm wording and exact values.
- No reading-specific imaging evidence was retrieved for the superior colliculus, cerebellum or brainstem during reading; their roles are inferred from general oculomotor neuroscience.
- Original SWIFT paper (Engbert et al. 2005, *Psychological Review*) not retrieved.

---

## 2. Visual pathway: optic nerve, LGN, V1, V2/V4, ventral "what" vs dorsal "where" streams

### Takeaway
Signals leave the retina through the optic nerve, are relayed in the thalamus (lateral geniculate nucleus) and arrive in primary visual cortex (V1), which analyzes basic features (edges, orientations). The signal then climbs a hierarchy (V2 → V4 → occipitotemporal cortex) along the **ventral "what" stream** toward the left fusiform region that recognizes letter strings. Meanwhile, the **dorsal "where/how" stream** (parietal cortex) guides spatial attention and eye movements. Because each hemisphere receives the opposite visual hemifield, words seen on the left must cross the corpus callosum to reach the left-hemisphere reading system.

### Cited Findings
- The classical model of reading (going back to Dejerine's 1892 pure alexia case) has visual information from both hemifields converging on a **left-hemisphere system for letter strings**. Information from the left visual field, processed first in the right visual cortex, crosses the **corpus callosum**. Pure alexia results from damage that disconnects the left-hemisphere language areas from visual input, which is why it affects words wherever they appear — [Cohen et al. 2000, "The visual word form area," *Brain* 123:291–307](https://academic.oup.com/brain/article/123/2/291/402718)
- Cohen et al. (2000) studied **posterior split-brain (callosal) patients**: left-hemifield words could not reach the left word-form system, which supports a convergence point in the left mid-fusiform gyrus — [Cohen et al. 2000](https://academic.oup.com/brain/article/123/2/291/402718)
- MEG (Salmelin group): one response at **~150 ms** after the word appears is concentrated in the **left inferior occipitotemporal** region and is specific to letter strings. A separate response near the same latency arises mainly in the right occipital area — [Tarkiainen et al. 1999, "Dynamics of letter string perception in the human occipitotemporal cortex," *Brain*, PubMed 10545397](https://pubmed.ncbi.nlm.nih.gov/10545397/)
- **[unverified this session]** In the same study, an earlier "Type I" response at **~100 ms** in occipital cortex near V1 reflects low-level visual feature analysis (it grows with visual noise) and does not distinguish letters from symbols — [Tarkiainen et al. 1999](https://pubmed.ncbi.nlm.nih.gov/10545397/)
- The ~150 ms letter-string response does **not yet discriminate real words from pseudowords** (lexicality). Lexicality effects appear later, when more anterior fronto-temporal circuits are engaged by meaning (Cornelissen et al. 2003, summarized in Salmelin-group literature) — [Aalto repository document](https://aaltodoc.aalto.fi/server/api/core/bitstreams/35c0339b-57ee-45e9-9dcf-9dd99e2bf32f/content) (attribution from a search snippet; full text not verified)
- Hickok & Poeppel's dual-stream framework (for speech) uses the same ventral/dorsal logic: the ventral stream maps sound onto meaning and is **largely bilateral**, while the dorsal stream maps sound onto articulation and is **strongly left-dominant** — [Hickok & Poeppel 2007, *Nature Reviews Neuroscience* 8:393–402](https://www.nature.com/articles/nrn2113) (content via citing papers, e.g. [Hickok 2012 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC3468690))

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Optic nerve, chiasm, tract (nervo óptico, quiasma óptico, trato óptico) | From eye to thalamus; fibres from the nasal half of each retina cross at the chiasm | Carry retinal signals; the crossing sends each visual hemifield to the opposite hemisphere | Few tens of ms (not verified) | Standard anatomy; hemifield logic in Cohen et al. 2000 | The cable from the camera to the computer |
| Lateral geniculate nucleus (núcleo geniculado lateral, no tálamo) | Thalamus, both sides | Relay and gain control of visual signals on their way to V1 | Before V1 (not verified) | Standard anatomy (not searched) | The router that forwards the signal |
| Primary visual cortex, V1 (córtex visual primário, V1 / área estriada) | Occipital lobe, calcarine sulcus | Detects edges, line orientations and contrast: the strokes that make up letters | ~100 ms MEG "Type I" occipital response [unverified] | Tarkiainen et al. 1999 | Pixels turned into strokes |
| V2, V4, lateral occipital cortex (áreas visuais V2, V4, córtex occipital lateral / extra-estriado) | Occipital lobe, ventral surface | Combine strokes into shapes; with literacy, increasingly tuned to letter shapes | ~100–150 ms | Hierarchical ventral stream, described in Dehaene & Cohen 2011 | Strokes assembled into letter shapes |
| Ventral "what" stream (via ventral, "o quê") | Occipital → inferior temporal lobe | Object and word recognition, ending in the VWFA (left) | 100–200 ms | Cohen et al. 2000; Tarkiainen 1999 | The museum guide who tells you *what* you're looking at |
| Dorsal "where/how" stream (via dorsal, "onde/como") | Occipital → parietal lobe | Spatial location, attention and saccade targeting (IPS); some accounts tie it to letter position/order | In parallel with the ventral stream | Choi et al. 2014 (IPS in the gaze network) | The GPS telling you *where* the next word is |
| Corpus callosum, splenium (corpo caloso, esplênio) | Bundle connecting the two hemispheres; the splenium is its posterior part | Carries left-visual-field word information from the right visual cortex to the left VWFA | A few ms of transfer delay (not verified) | Cohen et al. 2000 (split-brain patients) | The bridge between the two halves of the brain |

### Inferences
- The step from "V1 sees strokes" to "VWFA sees a word" takes only ~50 ms (from the ~100 ms occipital response to the ~150 ms occipitotemporal one, if the Type I latency is confirmed). That makes a nice "assembly line" image: pixels → strokes → letters → letter clusters → words.
- Reading reuses the general ventral "what" pathway built for recognizing objects and faces. This is the anatomical basis of the "neuronal recycling" idea in section 3.

### Gaps
- No source retrieved this session for retina→LGN→V1 conduction times (e.g., V1 latency ~50–90 ms in humans) or for the V2/V4 roles specific to letters. The writer should either take these from a textbook (e.g., Lent, *Cem bilhões de neurônios*) or keep them qualitative.
- Magnocellular/parvocellular distinctions (relevant to dyslexia debates) were not researched.

---

## 3. The Visual Word Form Area (VWFA): Dehaene & Cohen, neuronal recycling, the "letterbox", literacy, timing, and the specificity debate

### Takeaway
A small patch of the **left occipitotemporal sulcus / mid-fusiform gyrus** becomes reliably tuned to written strings of known letters as a person learns to read. Dehaene and Cohen call it the VWFA (and, in popular writing, the brain's "letterbox"). It responds about **150–200 ms** after a word appears. Learning to read, in childhood or in adulthood, strengthens its response to print and partly displaces its earlier response to faces, as Dehaene et al.'s 2010 *Science* study with Brazilian and Portuguese adults showed. How *specific* the region is to reading is still debated: Price & Devlin argue that it is a general visual-to-language interface, not a dedicated "word area".

### Cited Findings

**Definition, location, history**
- Cohen et al. (2000) characterized an early reading stage in the **middle portion of the left fusiform gyrus**, in both normal readers and posterior split-brain patients. The visual word form system sits in a left inferior temporal region — [Cohen et al. 2000, *Brain*](https://academic.oup.com/brain/article/123/2/291/402718) ([PDF on lab site](https://www.unicog.org/publications/cohenDehaene_visualwordform_Brain2000.pdf))
- The VWFA was later localized around Talairach coordinates **x = −43, y = −54, z = −12** (left occipitotemporal sulcus, lateral to the mid-fusiform), and it responds to written words but not to auditory stimuli in standard contrasts — [Cohen et al. 2002, *Brain* 125(5):1054](https://academic.oup.com/brain/article/125/5/1054/328099) (coordinates via search summary)
- Dehaene & Cohen (2011) took the name "visual word form area" from neuropsychology's inference of an abstract representation of the "visual word form": the abstract letter sequence that makes up a written string, independent of case, font and position. They argue that reading acquisition partly **reuses cortex that evolved for object and face recognition** — [Dehaene & Cohen 2011, "The unique role of the visual word form area in reading," *Trends Cogn Sci* 15(6):254–262](https://doi.org/10.1016/j.tics.2011.04.003) ([PubMed 21592844](https://pubmed.ncbi.nlm.nih.gov/21592844/))
- Dehaene's lecture slides "Reading in the Brain: the VWFA" (Collège de France) present the VWFA / "letterbox" idea for teaching — [Collège de France PDF](https://www.college-de-france.fr/media/stanislas-dehaene/UPL60522_Chicago_1_ReadingInTheBrain_VWFA.pdf) (contents not verified this session)

**Neuronal recycling and the literacy studies (Brazilian and Portuguese participants)**
- Dehaene, Pegado, Braga, Ventura, Nunes Filho, Jobert, Dehaene-Lambertz, Kolinsky, Morais & Cohen (2010), "How learning to read changes the cortical networks for vision and language," *Science* 330:1359–1364. They used fMRI to compare **63 adults**: 10 illiterate, 22 who became literate as adults ("ex-illiterates", mostly without schooling) and 31 literate since childhood, recruited in **Brazil (around Brasília) and Portugal** — [ADS record](https://ui.adsabs.harvard.edu/abs/2010Sci...330.1359D); [full text PDF](https://web.math.princeton.edu/~sswang/developmental-diaschisis-references/Science-2010-Dehaene-1359-64.pdf); [Supplementary](https://web.math.princeton.edu/~sswang/developmental-diaschisis-references/Dehaene.SOM.pdf); [CORDIS summary](https://cordis.europa.eu/article/id/32801-scientists-find-reading-does-the-brain-good)
  - Literacy **enhanced the left fusiform (VWFA) response to written text**. In literate but not illiterate people, written words also activated left temporal areas that respond to spoken language. Literacy also boosted responses in early visual cortex — [Dehaene et al. 2010](https://ui.adsabs.harvard.edu/abs/2010Sci...330.1359D)
  - **Cost (cortical competition):** in early readers, a smaller part of left occipitotemporal cortex responded to **faces** than in illiterates — [Dehaene et al. 2010](https://web.math.princeton.edu/~sswang/developmental-diaschisis-references/Science-2010-Dehaene-1359-64.pdf)
  - Most changes appeared **even when literacy was acquired in adulthood**, which shows that adult education can also reorganize the cortex — [Medical Xpress press release](https://medicalxpress.com/news/2010-11-good-brain.pdf)
- Review: Dehaene, Cohen, Morais & Kolinsky (2015), "Illiterate to literate: behavioural and cerebral changes induced by reading acquisition," *Nature Reviews Neuroscience* 16:234–244. Core systems are partially reoriented, or "recycled", when people learn to read — [Nature](https://www.nature.com/articles/nrn3924)

**Development in children**
- In a longitudinal study, ten 6-year-olds were scanned **6–7 times** with fMRI before and throughout their first school year. The VWFA developed a word-specific pattern while also keeping activity patterns unique to other visual categories, and regions that would stay non-word showed stable category responses even before reading — [Dehaene-Lambertz, Monzalvo & Dehaene 2018, *PLOS Biology*](https://doi.org/10.1371/journal.pbio.2004103) ([CEA news](https://www.cea.fr/drf/joliot/en/Pages/news/Science/2018/brain-learns-to-read.aspx))
- In children scanned at age 5 (pre-reading) and again at age 8, the **future VWFA location was predictable from each child's pre-reading connectivity "fingerprint"** (its white-matter connections to language areas), not from age-5 functional responses: "connectivity precedes function." A VWFA was found in 29/31 children at age 8 — [Saygin et al. 2016, *Nature Neuroscience* 19:1250–1255](https://www.nature.com/articles/nn.4354); [MIT News](https://news.mit.edu/2016/brain-connections-key-reading-0808)
- Print sensitivity of fast (**<250 ms**) occipitotemporal responses appeared in **non-reading kindergartners** (mean age 6.4) after brief training of letter–speech-sound associations, but not after mere visual familiarity with print — [Brem et al. 2010, *PNAS*](https://doi.org/10.1073/pnas.0904402107)

**Timing**
- Letter-string-specific MEG response at **~150 ms** in left inferior occipitotemporal / fusiform cortex — [Tarkiainen et al. 1999](https://pubmed.ncbi.nlm.nih.gov/10545397/)
- ERP **N170 "print tuning"**: a left occipitotemporal negativity at ~150–200 ms that is larger for words than for symbol strings. It is absent in non-reading kindergartners and emerges with early reading instruction. Its amplitude peaks in the first years of reading training, and print tuning develops more slowly in children who later turn out to be dyslexic — [Brem et al. 2010](https://doi.org/10.1073/pnas.0904402107); see also the Maurer/Brem N170 literature summarized in [this review (PMC4365954)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4365954)
- Intracranial recordings: in one epilepsy patient, ventral occipitotemporal cortex responded to words at **~300 ms** (the peak in that paradigm) — [Perrone-Bertolotti et al. 2012, *J Neurosci* 32(49):17554](https://pubmed.ncbi.nlm.nih.gov/23223279)

**The specificity debate**
- Price & Devlin (2003), "The myth of the visual word form area," *NeuroImage* 19:473–481, argue that neither neuropsychological nor imaging data support a region specialized for visual word forms. No pure alexia case has deficits limited to a word-form system, and the left mid-fusiform responds to many non-word stimuli, including pictures, naming and even some auditory tasks — [PubMed 12880781](https://pubmed.ncbi.nlm.nih.gov/12880781/)
- Their alternative, the **"interactive account"**, holds that left ventral occipitotemporal cortex links visual input to phonological and semantic codes and is shaped by top-down predictions from language areas — Price & Devlin 2011, *Trends Cogn Sci* 15(6):246–253, [DOI](https://doi.org/10.1016/j.tics.2011.04.001) (DOI from memory; content described in [this review](https://sc.edu/study/colleges_schools/artsandsciences/psychology/research_clinical_facilities/labs/desai_lab/desai_references/the_role_of_left_occipitotemporal_cortex_in_reading.pdf))
- Reviews note that the region's specificity "has been debated essentially since the name VWFA was coined" — [Desai lab reference copy, "The role of left occipitotemporal cortex in reading"](https://sc.edu/study/colleges_schools/artsandsciences/psychology/research_clinical_facilities/labs/desai_lab/desai_references/the_role_of_left_occipitotemporal_cortex_in_reading.pdf)
- Even in Dehaene's own longitudinal data, the VWFA carries patterns for other visual categories, so it is **preferential, not exclusive**, for words — [Dehaene-Lambertz et al. 2018](https://doi.org/10.1371/journal.pbio.2004103)

**Compact area entry**

| Field | Content |
|---|---|
| Name | Visual Word Form Area, VWFA (área da forma visual das palavras; popularly, Dehaene's "caixa de letras" / letterbox) |
| Location | Left ventral occipitotemporal cortex: occipitotemporal sulcus, lateral edge of the mid-fusiform gyrus (giro fusiforme esquerdo, sulco occipitotemporal), around x = −43, y = −54, z = −12 |
| Function in reading | Recognizes letter strings of the learned script as the same "word" regardless of case, font or position, and passes that code on to sound (dorsal route) and meaning (ventral route) |
| Timing | ~150–200 ms after the word appears (MEG ~150 ms; N170 print tuning) |
| Key evidence | Cohen et al. 2000; Dehaene & Cohen 2011; Dehaene et al. 2010 (Brazilian/Portuguese illiterates); Saygin 2016; Dehaene-Lambertz 2018; challenged by Price & Devlin 2003/2011 |
| Analogy | A "post office sorting window" that the brain installs when you learn to read. It recognizes the envelope (the letter string) at a glance, whatever the handwriting, and forwards it to the "sound" department and the "meaning" department |

### Inferences
- For a Brazilian audience, the 2010 *Science* study is a strong hook: some of the most cited evidence on how literacy changes the brain came from adults around Brasília who learned to read late in life, and their brains changed too.
- "Recycling" is a good plain-language frame, but it should be taught with the caveat that the VWFA is **preferential, not exclusive**, and that its location seems constrained by pre-existing connections to language areas (Saygin 2016). In other words, the region is "recycled" *because* it is already wired to language.
- The presentation should say the debate is ongoing as of December 2026, with two camps: a dedicated orthographic area (Dehaene/Cohen) vs. an interface region shaped by top-down language input (Price/Devlin). The two views converge on the location and on its necessity for fluent reading.

### Gaps
- I could not search for 2023–2026 VWFA studies (search budget exhausted). Newer high-resolution and intracranial work on VWFA subdivisions (posterior visual vs anterior lexical portions) and on its functional coupling with the language network should be checked before claiming a "current consensus."
- The exact origin and wording of the "letterbox" term (Dehaene, *Reading in the Brain*, 2009; Portuguese edition *Os neurônios da leitura*, Penso, 2012) could not be verified online this session.
- Whether spoken words activate the VWFA top-down in literates (my recollection of Dehaene et al. 2010) was not confirmed in the summaries I retrieved.

---

## 4. Dual route: phonological (dorsal) vs lexical-semantic (ventral) pathways, and inner speech during silent reading

### Takeaway
After the VWFA, written words take two partly separate, interacting routes. The **dorsal / phonological route** converts letters into sounds, through the supramarginal gyrus, superior temporal cortex and left inferior frontal gyrus (pars opercularis) / premotor cortex; beginners and anyone reading new words or pseudowords rely on it. The **ventral / lexical-semantic route** goes from print straight to meaning through the anterior fusiform, middle/inferior temporal gyrus, anterior temporal lobe and IFG pars triangularis/orbitalis; fluent readers use it for familiar and irregular words. Silent reading is not truly silent: intracranial recordings show auditory "voice" areas activating during silent reading, especially when the reader pays attention.

### Cited Findings
- A meta-analysis of **36 neuroimaging studies** (ALE) found left-hemisphere clusters for orthographic analysis (**occipitotemporal cortex**), lexical/semantic processing (**anterior fusiform, middle temporal gyrus**), spelling-to-sound conversion (**inferior parietal cortex**, i.e., the sublexical print-to-sound route) and phonological output resolution (**inferior frontal gyrus**). The results largely converge with dual-route and triangle cognitive models — [Taylor, Rastle & Davis 2013, *Psychological Bulletin* 139(4):766–791](https://discovery-pp.ucl.ac.uk/id/eprint/10081016) ([DOI](https://doi.org/10.1037/a0030266))
- An earlier meta-analysis of **35 studies** evaluated dual-route theory in the brain. It found a grapho-phonological (sublexical) route involving superior temporal, supramarginal and opercular IFG regions, and a lexico-semantic route involving the basal temporal/fusiform region, posterior middle temporal gyrus and IFG pars triangularis — [Jobard, Crivello & Tzourio-Mazoyer 2003, *NeuroImage*](https://hal.archives-ouvertes.fr/hal-01382896) (regional detail from my knowledge of the paper; abstract-level confirmation only)
- Hickok & Poeppel's dual-stream model for speech: a **ventral auditory–conceptual stream** (largely bilateral, toward the temporal lobe) and a **dorsal auditory–motor stream** (strongly left-dominant, linking sound to articulation through parietal–frontal regions). Reading is thought to plug into both — [Hickok & Poeppel 2007](https://www.nature.com/articles/nrn2113); [Hickok 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3468690)
- MEG suggests **left IFG (pars opercularis) / precentral gyrus activates within the first ~200 ms of reading**, roughly at the same time as the fusiform resolves the word form. That implies very early access to articulatory/phonological codes — [Cornelissen et al. 2009, "Activation of the left inferior frontal gyrus in the first 200 ms of reading," *PLoS ONE* (PMC2671164)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2671164) (title and journal from memory; the PMC ID came from search results)
- MEG estimates of when lexico-semantic retrieval begins range from **<150 ms to ~350 ms**. One study found the earliest reliable task effects at ~150 ms in left inferior temporal, right anterior temporal and **left precentral (speech-motor)** cortex — search summary of the MEG word-recognition literature, e.g. [PMC3719031](https://pmc.ncbi.nlm.nih.gov/articles/PMC3719031) (exact paper not verified)

**Inner speech / subvocalization**
- **"How silent is silent reading?"** Intracranial (stereo-EEG) recordings in **4 epilepsy patients** measured high-gamma (50–150 Hz) activity. **Auditory cortex and temporal voice areas responded to written words during silent reading**, and attention strongly enhanced the response, which points to top-down activation rather than automatic spread. In one patient, latencies were ~300 ms in ventral occipitotemporal cortex, ~700 ms in primary auditory cortex and ~800 ms in voice-selective areas. The authors describe reading as "a heterogeneous set of asynchronous neural responses" — [Perrone-Bertolotti et al. 2012, *J Neurosci* 32(49):17554–62](https://pubmed.ncbi.nlm.nih.gov/23223279); [Smithsonian summary](https://www.smithsonianmag.com/smart-news/theres-no-such-thing-as-reading-silently-to-yourself-5748464/)
- Reading and listening to the **same stories** produce highly correlated semantic maps across cortex. Models trained on one modality predict brain responses in the other, so meaning is represented largely **independently of whether words arrive by eye or by ear** — [Deniz, Nunez-Elizalde, Huth & Gallant 2019, *J Neurosci* 39(39):7722–7736](https://pubmed.ncbi.nlm.nih.gov/31427396/)
- Literacy makes written words activate left temporal areas that respond to spoken language. Reading thus gets "plugged in" to the speech system — [Dehaene et al. 2010](https://ui.adsabs.harvard.edu/abs/2010Sci...330.1359D)

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Supramarginal gyrus (giro supramarginal) | Left inferior parietal lobule, above the Sylvian fissure | Letter→sound conversion; phonological working memory (dorsal route) | ~200–400 ms (not precisely established) | Taylor et al. 2013 (inferior parietal spelling-sound cluster) | The translator who "sounds out" letters |
| Superior temporal gyrus / planum temporale (giro temporal superior / plano temporal) | Left lateral temporal lobe, behind the auditory cortex | Phonological representations; links print to speech sounds | Auditory responses during reading ~700 ms in one patient | Perrone-Bertolotti 2012; Dehaene 2010 | The "inner ear" that hears the words |
| Left IFG pars opercularis, BA44 (giro frontal inferior esquerdo, parte opercular, área de Broca posterior) + precentral/premotor cortex (giro pré-central, córtex pré-motor) | Left frontal lobe | Articulatory/phonological recoding; "inner speech" output; effortful decoding | As early as ~100–200 ms (MEG) | Cornelissen et al. 2009; Taylor et al. 2013 | The "inner mouth" silently pronouncing |
| Anterior fusiform / basal temporal cortex (giro fusiforme anterior / córtex temporal basal) | Left ventral temporal lobe, in front of the VWFA | Whole-word lexical access (ventral route) | ~200–300 ms | Taylor et al. 2013 | The dictionary index |
| Middle temporal gyrus, posterior (giro temporal médio, porção posterior) | Left lateral temporal lobe | Lexical-semantic access: word → meaning | ~250–400 ms (N400 window) | Taylor et al. 2013; Price 2012 | The dictionary page with the definition |
| IFG pars triangularis / orbitalis, BA45/47 (giro frontal inferior, partes triangular e orbital) | Left frontal lobe, front of Broca | Controlled semantic retrieval and selection | ~300–500 ms | Jobard 2003; Lambon Ralph 2017 (semantic control) | The librarian who picks the right meaning among several |
| Temporal voice areas & primary auditory cortex (áreas temporais da voz e córtex auditivo primário) | Superior temporal sulcus/gyrus, Heschl's gyrus | "Hearing" the inner voice during silent reading, boosted by attention | ~700–800 ms (single patient) | Perrone-Bertolotti 2012 | The voice in your head reading along |

### Inferences
- A plain-language summary: "Beginners **sound words out** (dorsal route: letter → sound → meaning); experts **recognize words directly** (ventral route: letter string → meaning), but even experts quietly 'hear' what they read, especially when paying attention."
- The very early (~100–200 ms) frontal activation, set against the late (~700–800 ms) auditory activation in Perrone-Bertolotti, suggests that phonology is accessed fast as an *articulatory code* during word recognition, while the vivid "inner voice" experience is a later, attention-dependent, top-down echo.
- Because semantic maps are modality-invariant (Deniz 2019), "understanding" a word read and a word heard converge on the same cortical meaning system. What reading adds is the visual front end (VWFA) and its connection to that system.

### Gaps
- No direct source retrieved this session for EMG studies of subvocalization (laryngeal muscle activity during silent reading) or for whether suppressing subvocalization hurts comprehension. These claims are often made in speed-reading debates (Rayner et al. 2016 touch on them) but were not verified here.
- The exact attribution for the "<150 to 350 ms" lexico-semantic window could not be pinned to one paper.

---

## 5. Language areas, white-matter tracts and ERP components (N170, N400, P600)

### Takeaway
Reading taps the core left-hemisphere language network: **Broca's area** (left IFG), **Wernicke's area** (posterior superior temporal gyrus), the **angular and supramarginal gyri**, and the **middle temporal gyrus**. These are wired together by white-matter "highways": the **arcuate fasciculus / superior longitudinal system** (dorsal, sound–articulation) and the **inferior fronto-occipital, inferior longitudinal and uncinate fasciculi** (ventral, meaning). Learning to read measurably strengthens the left arcuate fasciculus. ERPs show the time course: **N170** (~150–200 ms, print form), **N400** (~250–500 ms, peak ~400 ms, meaning fit) and **P600** (~500–800 ms, syntactic reanalysis).

### Cited Findings

**Language network**
- Price's review of **20 years of PET/fMRI** (hundreds of studies) on heard speech, speech production and reading concludes that many findings have been "replicated time and time again." The results are summarized in an anatomical model of language/reading areas and their most consistent functions. The review is about localization, not timing — [Price 2012, *NeuroImage* 62(2):816–847, PMC3398395](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3398395/) ([PubMed 22584224](https://www.ncbi.nlm.nih.gov/pubmed/22584224))
- Friederici's model: separate fronto-temporal networks handle different aspects of comprehension. Local phrase-structure building engages the left **anterior STG and frontal operculum**, while complex syntax engages **Broca's area (BA44) and posterior temporal cortex** via dorsal fibre tracts — [Friederici 2011, "The brain basis of language processing: from structure to function," *Physiological Reviews* 91(4):1357–1392](https://onpub.cbs.mpg.de/) ([handle](https://hdl.handle.net/11858/00-001M-0000-0012-10EC-7))
- Fedorenko, Ivanova & Regev (2024) argue that the **language network is a "natural kind"**: distinct from perceptual, motor and general reasoning systems, though it interacts with them in real-life language use — [*Nature Reviews Neuroscience* 25:289–312](https://www.nature.com/articles/s41583-024-00802-4) ([PDF](https://mcgovern.mit.edu/wp-content/uploads/2024/08/s41583-024-00802-4.pdf))
- **Broca's area is not one thing:** it contains sub-regions of the domain-specific language network *and* of the domain-general "multiple-demand" (effort/control) network — [Fedorenko & Blank 2020, "Broca's Area Is Not a Natural Kind," *Trends Cogn Sci* (PMC7211504)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7211504) (PMC ID from search results; title/journal from memory)

**White-matter tracts**
- Comparing **10 illiterates, 10 ex-illiterates and 11 childhood literates** with diffusion tractography, Thiebaut de Schotten et al. found that literacy goes with **higher fractional anisotropy and lower perpendicular diffusivity** in the **temporo-parietal (posterior) segment of the left arcuate fasciculus**, and these measures tracked reading performance — [Thiebaut de Schotten, Cohen, Amemiya, Braga & Dehaene 2014, *Cerebral Cortex* 24(4):989–995](https://www.hal.inserm.fr/inserm-00790567) ([PDF](https://www.unicog.org/publications/Cereb.%20Cortex-2012-Thiebaut%20de%20Schotten-cercor-bhs383.pdf))
- About **100 hours** of intensive remedial reading instruction **increased white-matter integrity (FA)** in the left anterior centrum semiovale of poor readers aged 8–10, and the increase correlated with reading gains. Controls showed no comparable change — [Keller & Just 2009, *Neuron* 64(5)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2796260); [NIH release](https://www.nih.gov/news-events/news-releases/behavioral-training-improves-connectivity-function-brain)
- Pre-reading white-matter connectivity predicts where the VWFA will emerge — [Saygin et al. 2016](https://www.nature.com/articles/nn.4354)

**ERP components**
- **N170 (print tuning):** see section 3. Left occipitotemporal, ~150–200 ms, larger for familiar script; emerges with letter–sound learning — [Brem et al. 2010](https://doi.org/10.1073/pnas.0904402107)
- **N400:** first reported by **Kutas & Hillyard (1980)**. It is a negative wave peaking just before **400 ms** whose size grew with the degree of semantic deviation ("He spread the warm bread with *socks*"). Thirty years of work show it indexes access to meaning and how well a word fits its context, and it responds to many meaningful stimuli (words, pictures, sounds) — [Kutas & Federmeier 2011, *Annual Review of Psychology* 62:621–647, PMC4052444](https://pmc.ncbi.nlm.nih.gov/articles/PMC4052444)

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Broca's area: left IFG BA44/45 (área de Broca, giro frontal inferior esquerdo) | Left frontal lobe | Phonological recoding (BA44), syntax building, controlled retrieval (BA45); contains both language-specific and domain-general subregions | ~100–200 ms (early phonology) to 500+ ms (syntax) | Friederici 2011; Fedorenko & Blank 2020; Cornelissen 2009 | The sentence "builder" and the inner mouth |
| Wernicke's area: posterior STG/STS (área de Wernicke, giro temporal superior posterior) | Left temporal lobe, posterior part | Phonological word forms and linking sound to meaning; integrates sentence structure with posterior temporal cortex | ~200–500 ms | Price 2012; Friederici 2011 | The "sound-to-meaning" desk |
| Angular gyrus (giro angular) | Left inferior parietal lobule, behind the supramarginal gyrus | Classical (Dejerine) "visual memory of words" area; now seen as a semantic and event-integration hub, a long-timescale integration region in narrative (overlaps the DMN) | Seconds (integration across sentences) | Baldassano et al. 2017 (angular gyrus among long-timescale regions); Price 2012 | The editor connecting sentences into a story |
| Supramarginal gyrus (giro supramarginal) | Left inferior parietal lobule, front | Spelling–sound conversion, phonological short-term memory | ~200–400 ms | Taylor et al. 2013 | The sounding-out workbench |
| Middle temporal gyrus (giro temporal médio) | Left lateral temporal lobe | Lexical-semantic access | ~250–500 ms | Taylor et al. 2013 | The dictionary |
| Arcuate fasciculus / superior longitudinal fasciculus (fascículo arqueado / fascículo longitudinal superior) | Dorsal white matter arching from temporal to frontal cortex via parietal cortex | Dorsal "sound–articulation" highway linking Wernicke, inferior parietal and Broca regions; strengthened by literacy | Fast conduction (ms) | Thiebaut de Schotten 2014 | The highway between the "inner ear" and the "inner mouth" |
| Inferior fronto-occipital fasciculus (fascículo fronto-occipital inferior) | Ventral, long tract from occipital to frontal cortex through the temporal stem | Ventral semantic route (print → meaning → frontal control) | — | Not verified this session (standard tractography literature) | The direct express train from the eyes to the meaning-control center |
| Inferior longitudinal fasciculus (fascículo longitudinal inferior) | Ventral occipital → anterior temporal lobe | Links the VWFA/visual cortex to anterior temporal semantic regions | — | Not verified this session | The local train from the letterbox to the meaning hub |
| Uncinate fasciculus (fascículo uncinado) | Hook-shaped tract linking the anterior temporal lobe to orbitofrontal/IFG | Semantic and emotional associations; ventral frontal–temporal language link | — | Not verified this session | The short bridge between "what it means" and "what it means to me" |
| Centrum semiovale (centro semioval) | Deep white matter under the cortex | Region where remediation increased FA in poor readers | — | Keller & Just 2009 | Cables that get thicker insulation with practice |

### Inferences

**Consolidated timeline for one word during one fixation (synthesis of the sourced items above; ERP timings come from word-by-word presentation, not natural reading):**

| Time after the word lands on the fovea | What happens | Main structures | Source |
|---|---|---|---|
| 0 ms | Fixation starts; light hits the fovea | Retina (retina) | Rayner 2009 |
| ~100 ms [unverified] | Low-level visual features (strokes, contrast) | V1/occipital cortex (córtex visual primário) | Tarkiainen 1999 |
| ~150 ms | Letter-string-specific response; word form being resolved | Left occipitotemporal / VWFA (área da forma visual das palavras) | Tarkiainen 1999; Dehaene & Cohen 2011 |
| ~150–200 ms | N170 print tuning; early IFG/precentral activation (phonological/articulatory code) | VWFA; left IFG pars opercularis, precentral gyrus | Brem 2010; Cornelissen 2009 |
| ~150–350 ms | Lexical-semantic access begins (estimates vary) | Anterior fusiform, MTG, ATL | MEG literature summary |
| ~175–200 ms before the saccade | Next saccade is programmed (so this starts mid-fixation) | FEF, SEF, IPS, superior colliculus | Rayner 2009; Choi et al. 2014 |
| ~200–250 ms | Fixation ends; saccade of 20–50 ms with suppressed vision | Brainstem, cerebellum | Rayner 2009; Binda & Morrone 2018 |
| ~250–500 ms (peak ~400) | N400: does this meaning fit the context? (by now the eyes are usually on the next word) | Left MTG/ATL, IFG | Kutas & Federmeier 2011 |
| ~500–800 ms | P600: syntactic reanalysis [unsourced; see Gaps] | Posterior temporal, IFG | — |
| ~700–800 ms | Inner-voice activity in auditory/voice areas (attention-dependent; single patient) | Auditory cortex, temporal voice areas | Perrone-Bertolotti 2012 |
| Seconds | Integration into sentence and situation model; event boundaries | Angular gyrus, DMN, hippocampus | Baldassano 2017 |

- Key teaching point: a fixation lasts ~250 ms but the meaning check (N400) peaks ~400 ms, so **the brain is still digesting word n while the eyes already look at word n+1**. Reading is a cascaded, overlapping pipeline, not a strict sequence.
- Literacy physically remodels wiring (arcuate fasciculus) even in adults, and targeted practice thickens white matter in struggling children (Keller & Just). Together these make a strong "your brain changes when you practise reading" message.

### Gaps
- **P600:** no source was retrieved this session. The standard references are Osterhout & Holcomb 1992 (*J Mem Lang*) and Hagoort, Brown & Groothusen 1993, but they were not verified here. The usual description (a positive wave ~500–800 ms after syntactic violations or garden-path sentences, reflecting reanalysis/repair) should be checked before use.
- **IFOF, ILF, uncinate:** no reading-specific sources were retrieved this session. Descriptions in the table are standard tractography knowledge and should be backed by, e.g., Vandermosten et al. 2012 or Wandell & Yeatman 2013 reviews.
- Timing for natural (eye-movement-paced) reading may differ from RSVP word-by-word ERP timing. Co-registration EEG/eye-tracking studies (e.g., Dimigen et al. 2011) were not retrieved.

---

## 6. Comprehension and meaning: ATL semantic hub, situation models, the default mode network, theory of mind, the right hemisphere

### Takeaway
Understanding a text goes far beyond recognizing words. Word meanings are bound together in a bilateral **anterior temporal lobe "hub"**, with frontal and parietal regions controlling which meanings get selected. As sentences accumulate, readers build a **situation model**: a mental simulation of who did what, where and why, which reuses perceptual and motor regions. Over longer stretches (paragraphs, stories) the **default mode network** (medial prefrontal cortex, posterior cingulate/precuneus, angular gyrus) integrates incoming text with prior knowledge. Fiction recruits the **theory-of-mind / mentalizing network**, and the **right hemisphere** contributes to inference, metaphor and discourse coherence.

### Cited Findings

**Semantic hub**
- **"Controlled semantic cognition"** has two interacting systems. A **representation** system centres on a **bilateral anterior temporal lobe (ATL) "hub"** that binds modality-specific "spokes" (vision, sound, action, words) into coherent concepts. A **control** system (inferior frontal, posterior temporal and parietal regions) selects the meaning relevant to the context. The hub view rests on semantic dementia (ATL atrophy → loss of concepts across all modalities) and on computational models — [Lambon Ralph, Jefferies, Patterson & Rogers 2017, *Nature Reviews Neuroscience* 18:42–55](https://www.nature.com/articles/nrn.2016.150) ([open manuscript](https://eprints.whiterose.ac.uk/113151))
- Meaning maps are shared between reading and listening — [Deniz et al. 2019](https://pubmed.ncbi.nlm.nih.gov/31427396/)

**Situation model and text comprehension**
- A meta-analysis of **23 neuroimaging studies** on text comprehension defines an **"extended language network"** beyond the classical areas, covering anterior temporal lobes, dorsomedial prefrontal cortex, posterior cingulate/precuneus and right-hemisphere regions. Right-hemisphere activation was most evident for specific subprocesses such as **metaphor comprehension**, and coherent vs incoherent text contrasts reveal the regions that build a situation model — [Ferstl, Neumann, Bogler & von Cramon 2008, *Human Brain Mapping* 29:581–593](https://pure.mpg.de/pubman/item/item_727067_6/component/file_727066/ferstl.pdf) (region list partly from my knowledge of the paper; search summaries confirm the meta-analysis design and the right-hemisphere/metaphor finding)
- When people read narratives word by word in fMRI, brain regions **track changes in the story situation** (a character's location, goals, objects handled, time), and some of them are the regions used to **perform, imagine or observe** similar actions. "Readers understand a story by simulating the events in the story world and updating their simulation when features of that world change" — [Speer, Reynolds, Swallow & Zacks 2009, *Psychological Science* 20(8):989–999, PMC2819196](https://pmc.ncbi.nlm.nih.gov/articles/PMC2819196); [WashU press release](https://source.washu.edu/2009/01/readers-build-vivid-mental-simulations-of-narrative-situations-brain-scans-suggest/)
- **[unverified this session]** Kintsch's **construction-integration model**: reading first *constructs* a loose network of propositions and associations from the text (including irrelevant ones), then *integrates* them by spreading activation until a coherent representation settles. The result has three levels: surface code, **textbase** (propositions) and **situation model** (the world the text describes) — Kintsch 1988, *Psychological Review* 95(2):163–182, [DOI](https://doi.org/10.1037/0033-295X.95.2.163)
- Mind-wandering early in a narrative (Sherlock Holmes study) hurt comprehension the most, which the authors read as a sign that "**the construction of the situation model has gone awry**" — [Smallwood, McSpadden & Schooler 2008, "When attention matters: the curious incident of the wandering mind," *Memory & Cognition*](https://labs.psych.ucsb.edu/schooler/jonathan/node/299)

**Default mode network and long-timescale integration**
- The DMN, classically linked to daydreaming, reminiscing and future planning, is proposed to **integrate incoming information with prior memories and social context over long timescales**, to make sense of unfolding narratives. It is active when people tell and comprehend real-life stories, and people who interpret a story similarly show more similar DMN responses — [Yeshurun, Nguyen & Hasson 2021, *Nature Reviews Neuroscience* 22:181–192, PMC7959111](https://pmc.ncbi.nlm.nih.gov/articles/PMC7959111)
- Brain areas form a **hierarchy of temporal integration**: short events in sensory regions, long events in higher-order regions including the **angular gyrus and posterior medial cortex** (posterior cingulate/precuneus). At the boundaries of long events the "situation model" is transmitted to the hippocampus — [Baldassano et al. 2017, *Neuron* 95(3):709–721](https://pubmed.ncbi.nlm.nih.gov/28772125/) (study used an audiovisual narrative, not text)

**Theory of mind and fiction**
- An ALE meta-analysis found that **story comprehension overlaps with many regions of the core mentalizing (theory-of-mind) network** — [Mar 2011, "The neural bases of social cognition and story comprehension," *Annual Review of Psychology* 62:103–134](https://pubmed.ncbi.nlm.nih.gov/21126178/)
- **[unverified this session]** The core mentalizing regions usually named in that literature are the dorsomedial prefrontal cortex, the bilateral temporoparietal junction, the posterior cingulate/precuneus and the anterior temporal poles — [Mar 2011](https://pubmed.ncbi.nlm.nih.gov/21126178/)

**Right hemisphere: inference, metaphor, discourse**
- **Coarse semantic coding:** the right hemisphere activates and keeps active broader, more distantly related meanings, while the left hemisphere selects focused meanings quickly. This supports **inference generation, non-literal language and discourse integration**, involving regions around the right-hemisphere homologue of Wernicke's area. Activation becomes increasingly bilateral as material goes from single words to connected narrative (Bilateral Activation, Integration and Selection framework) — Jung-Beeman 2005, "Bilateral brain processes for comprehending natural language," *Trends Cogn Sci* 9(11):512–518, [DOI](https://doi.org/10.1016/j.tics.2005.09.009) (content via citing papers; journal from my knowledge — one search summary wrongly called it a *Brain and Language* article)
- The right hemisphere is recruited mainly for metaphor and specific discourse subprocesses — [Ferstl et al. 2008](https://pure.mpg.de/pubman/item/item_727067_6/component/file_727066/ferstl.pdf)

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Anterior temporal lobe, ATL (lobo temporal anterior / polo temporal) | Front tip of both temporal lobes, especially the ventral part | Semantic "hub" binding features into concepts | ~250–500 ms onward | Lambon Ralph et al. 2017 | The central warehouse where all features of "dog" are stored together |
| Default mode network (rede de modo padrão): medial prefrontal cortex (córtex pré-frontal medial), posterior cingulate (córtex cingulado posterior), precuneus (pré-cúneo), angular gyrus (giro angular) | Midline frontal and parietal cortex + lateral parietal | Integrates the text with memory and prior knowledge over long timescales; builds the story's "big picture" | Seconds to minutes | Yeshurun et al. 2021; Baldassano 2017 | The director assembling scenes into a film |
| Mentalizing network (rede de teoria da mente / mentalização): temporoparietal junction (junção temporoparietal), dorsomedial PFC | Bilateral TPJ; medial frontal | Inferring characters' beliefs, intentions, emotions | Seconds | Mar 2011 | Putting yourself in the character's shoes |
| Perceptual/motor simulation regions (regiões sensoriais e motoras de simulação) | Varies (e.g., premotor for actions, parahippocampal for places) | Simulate what the story describes | As the situation changes | Speer et al. 2009 | An internal movie studio |
| Right-hemisphere homologues of language areas (homólogos à direita das áreas de linguagem: giro temporal superior direito, GFI direito) | Right temporal/frontal | Broad associations for inference, metaphor, jokes, coherence | Hundreds of ms to seconds | Jung-Beeman 2005; Ferstl 2008 | A wide-angle lens next to the left hemisphere's zoom lens |

### Inferences
- For laypeople, comprehension can be framed in three layers. (1) Word meanings come from the ATL hub. (2) The scene is built by simulation regions plus the DMN: "you build a movie of the text." (3) Minds are inferred by the mentalizing network: "you guess what the characters think."
- Since the DMN is also the network of mind-wandering (section 7), the same system that *integrates* a story can *hijack* attention away from it. That gives a useful explanation of why you can "read a page and remember nothing."

### Gaps
- Kintsch's model was not retrieved online this session (DOI from memory).
- No direct reading-specific study of the DMN during *silent text* reading was retrieved. Most DMN narrative studies use spoken stories or films. Deniz 2019 suggests semantic responses transfer across modality, but the DMN generalization to reading is an inference.
- Fiction → empathy claims (e.g., Kidd & Castano 2013 and failed replications) were not researched; avoid them or flag them as contested.

---

## 7. Attention, executive control and working memory during reading; mind-wandering; locus coeruleus–norepinephrine

### Takeaway
Comprehension needs a "supervisor". The **dorsolateral prefrontal cortex** holds recent information in working memory. The **anterior cingulate cortex** monitors for conflict and errors, including noticing that something in a text doesn't make sense. The **dorsal attention network** (FEF + IPS) keeps the eyes and attention on the line. All of this is tuned by arousal from the **locus coeruleus–norepinephrine** system. When control lapses, the mind wanders (an estimated **20–30% of reading time**): the eyes keep moving, but the situation model stops being built ("mindless reading").

### Cited Findings

**Mind-wandering during reading**
- Mind-wandering ("zoning out") during reading is consistently associated with **worse comprehension**. Early lapses in a narrative are the most damaging, and zoning out indicates that "the construction of the situation model has gone awry" — [Smallwood, McSpadden & Schooler 2008](https://labs.psych.ucsb.edu/schooler/jonathan/node/299)
- Without thought probes, the predicted number of mind-wandering episodes correlated negatively with comprehension. **"Mindless reading"** can be detected in real time from reading behaviour (e.g., reading times and eye movements become decoupled from text difficulty) — [Franklin, Smallwood & Schooler 2011, "Catching the mind in flight," *Psychonomic Bulletin & Review*](https://link.springer.com/content/pdf/10.3758%2Fs13423-011-0109-6.pdf)
- Mind-wandering is estimated to occur **~20–30% of the time during reading** — [review hosted by NSF PAR](https://par.nsf.gov/servlets/purl/10284385) (exact paper and authors not verified; likely from the D'Mello/Mills group)
- Eye-tracking-based interfaces ("Eye-Mind Reader") have been built to detect mind-wandering and intervene, with mixed results for instruction — [IES project summary](https://ies.ed.gov/use-work/awards/mind-wandering-during-reading)

**Conflict/error monitoring: anterior cingulate cortex**
- The ACC is activated by **error detection and response conflict**, and supports online monitoring of performance — [Carter et al. 1998, *Science*, PubMed 9563953](https://pubmed.ncbi.nlm.nih.gov/9563953/)
- In reading, **successfully detecting a semantic anomaly** (the "Moses illusion": "How many animals of each kind did Moses take on the ark?") engaged the ACC together with right dorsolateral prefrontal, orbitofrontal and insula/putamen regions — [University of Lisbon fMRI paper (PDF)](https://www.psicologia.ulisboa.pt/wp-content/uploads/2018/05/10.pdf) (likely Raposo & Marques 2013; authorship not verified)
- In children aged 9–15, words with **lower spelling–sound consistency** produced more ACC/medial frontal activation, interpreted as conflict resolution during reading — [Booth lab, Vanderbilt](https://lab.vanderbilt.edu/boothlab/?p=269); [PMC2658621](https://pmc.ncbi.nlm.nih.gov/articles/PMC2658621)

**Domain-general control ("multiple-demand" network) vs the language network**
- Activity in the domain-general multiple-demand network (which includes dorsolateral prefrontal and parietal regions) scales with comprehension **difficulty**, but also with effort in non-linguistic tasks (Blank et al. 2017). Others argue that the MD network does **not** support core language comprehension and that earlier positive findings confounded language with task demands. This is a live debate — summarized in [Fedorenko, Ivanova & Regev 2024](https://www.nature.com/articles/s41583-024-00802-4) and [bioRxiv preprint 744094](https://www.biorxiv.org/content/10.1101/744094v1.full.pdf)

**Dorsal attention network**
- The gaze network active during reading (FEF, SEF, IPS) is the core of the fronto-parietal eye-movement/attention system — [Choi, Desai & Henderson 2014](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2014.01024/full)

**Arousal: locus coeruleus–norepinephrine**
- **Adaptive gain theory:** locus coeruleus neurons have a **phasic mode** (bursts locked to task-relevant events, supporting focus and exploitation of the current task) and a **tonic mode** (high baseline firing, linked to distractibility, disengagement and exploring alternatives) — [Aston-Jones & Cohen 2005, *Annual Review of Neuroscience*](https://collaborate.princeton.edu/en/publications/an-integrative-theory-of-locus-coeruleus-norepinephrine-function-/) ([review PDF](https://pages.ucsd.edu/~jpineda/COGS260/monoamines/LC-NE%20review.pdf))
- **Pupil diameter** tracks the control-state changes predicted by adaptive gain theory and can index LC activity — Gilzenrat, Nieuwenhuis, Jepma & Cohen 2010, cited via [Princeton record of Aston-Jones & Cohen](https://collaborate.princeton.edu/en/publications/adaptive-gain-and-the-role-of-the-locus-coeruleus-norepinephrine-/)

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Dorsolateral prefrontal cortex, DLPFC (córtex pré-frontal dorsolateral) | Lateral frontal lobe, both sides | Holds and manipulates recent text in working memory; goal maintenance ("I'm reading to understand"); part of the multiple-demand network | Seconds (across sentences) | Moses-illusion fMRI (right DLPFC); MD debate (Fedorenko 2024) | The desk where you keep open the pages you need right now |
| Anterior cingulate cortex, ACC (córtex cingulado anterior) | Medial frontal lobe, above the corpus callosum | Detects conflict, errors and comprehension breakdown ("wait, that didn't make sense") → triggers re-reading/regression | Hundreds of ms after the anomaly | Carter 1998; Moses-illusion fMRI; Booth lab | The smoke alarm of comprehension |
| Dorsal attention network: FEF + IPS (rede de atenção dorsal: campos oculares frontais + sulco intraparietal) | Fronto-parietal, bilateral | Keeps spatial attention and gaze moving along the line | Every fixation | Choi et al. 2014 | The flashlight beam moving along the page |
| Locus coeruleus (locus coeruleus / lócus cerúleo) | Small nucleus in the pons (tronco encefálico) | Releases norepinephrine across the cortex; sets the balance between focus (phasic) and distractibility (tonic) | Tonic over minutes; phasic bursts in ~100s of ms | Aston-Jones & Cohen 2005 | The brain's volume/alertness knob |
| Default mode network (rede de modo padrão) | See section 6 | When decoupled from the text, generates task-unrelated thoughts (mind-wandering) | Episodes of seconds to minutes | Smallwood & Schooler line of work; Yeshurun 2021 | The radio of your own thoughts that sometimes drowns out the book |

### Inferences
- **Metacognitive point for the course:** noticing that you have *not* understood (ACC/DLPFC monitoring) is itself a brain process that can be trained, for instance by stopping to summarize. Mind-wandering is common (~1 in 4 to 1 in 3 moments of reading), so catching it is a normal skill, not a personal failure.
- The adaptive-gain framework suggests an inverted-U: too little arousal (sleepy) or too much (anxious/tonic) both hurt focused reading. This is an inference from the theory; no reading-specific test was retrieved.

### Gaps
- No direct source was retrieved linking **pupil/LC activity to mind-wandering while reading** (e.g., Franklin et al. 2013, "Window to the wandering mind: pupillometry of spontaneous thought while reading," *QJEP*). It should be verified if used.
- No source retrieved for working-memory capacity and reading comprehension (e.g., Daneman & Carpenter 1980, reading span).
- No discourse-level study isolating ACC during **naturalistic text** coherence breaks was confirmed (a Leiden dissertation chapter was found but its ACC results were not visible).

---

## 8. Memory formation from reading: hippocampus/MTL, consolidation, dopamine/VTA and curiosity, amygdala, basal ganglia, cerebellum

### Takeaway
To *remember* what was read, the **hippocampus** and surrounding **medial temporal lobe** (entorhinal, perirhinal and parahippocampal cortex) bind the situation model into an episodic memory, especially at **event boundaries** in the text. The memory is then gradually consolidated into the neocortex. **Curiosity** engages the dopaminergic midbrain (VTA/substantia nigra) and nucleus accumbens, which boosts hippocampal encoding even for incidental information. **Emotional arousal** recruits the **amygdala**, strengthening memory automatically. The **cerebellum** and probably the **basal ganglia** support the procedural, automatized side of reading (fluency), not memory for content.

### Cited Findings

**Hippocampus and language**
- People with **hippocampal amnesia show deficits in flexible, online use of language**, which led Duff & Brown-Schmidt to propose that the hippocampal declarative system (relational binding, representational flexibility) contributes to language processing itself, not only to later memory — [Duff & Brown-Schmidt 2012, *Frontiers in Human Neuroscience* (PMC3319917)](https://pmc.ncbi.nlm.nih.gov/articles/PMC3319917) (PMC ID from search results)
- Direct hippocampal recordings in epilepsy patients: **hippocampal theta power increased while they read/heard sentences whose context constrained the final word**, before the target picture appeared. Constrained contexts sped naming by **~174 ms**, and the effect was seen in 10 of 12 subjects. This was the first link between hippocampal theta and language processing — [Piai et al. 2016, *PNAS*, PubMed 27647880](https://pubmed.ncbi.nlm.nih.gov/27647880); [Berkeley News](https://news.berkeley.edu/2016/09/19/brains-hippocampus-helps-fill-in-the-blanks-of-language)
- At **high-level event boundaries** in a narrative, hippocampal activity increases, and this predicts **later reinstatement of the event pattern during free recall**. The model: at the end of each event, the situation model is sent to the hippocampus, which can reinstate it in cortex at recall — [Baldassano et al. 2017](https://pubmed.ncbi.nlm.nih.gov/28772125/); [Princeton news](https://princeton.edu/news/2017/08/02/princeton-researchers-show-how-brain-breaks-down-events)

**Curiosity and dopamine**
- **Gruber, Gelman & Ranganath 2014** (*Neuron* 84(2):486–496), "States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit." Participants rated their curiosity about trivia answers. Memory was better, **both immediately and one day later**, for answers they were curious about **and for unrelated faces shown during high-curiosity states**. Curiosity ratings tracked activity in the **nucleus accumbens and SN/VTA**, and the memory benefit was tied to anticipatory **midbrain and hippocampal activity and to their functional connectivity** — [PMC4252494](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494); [ScienceDaily](https://www.sciencedaily.com/releases/2014/10/141002123631.htm); [Scientific American](https://scientificamerican.com/article/curiosity-prepares-the-brain-for-better-learning/)
- The sample was small: press coverage reports **19 participants** — [EurekAlert](https://www.eurekalert.org/news-releases/500062)
- PACE framework: curiosity-related dopaminergic modulation of the hippocampus affects **both encoding and consolidation** — [Gruber & Ranganath 2019, *Trends Cogn Sci*, PMC6891259](https://pmc.ncbi.nlm.nih.gov/articles/PMC6891259)

**Emotion and the amygdala**
- Emotional words are remembered better through **two routes**. **Arousing** words (e.g., "slaughter") depend on an **amygdala–hippocampal network**, and the benefit holds even under divided attention (automatic). **Negative but non-arousing** words (e.g., "sorrow") rely on a **prefrontal–hippocampal network** of controlled encoding, which is reduced by distraction — [Kensinger & Corkin 2004, *PNAS*, PMC365786](https://pmc.ncbi.nlm.nih.gov/articles/PMC365786); [MIT News](https://news.mit.edu/2004/memories-0303)

**Cerebellum and fluency**
- The **cerebellar deficit hypothesis** (Nicolson & Fawcett) holds that the cerebellum contributes to acquiring and **automatizing** reading procedures. Stoodley & Stein argue that cerebellar dysfunction is probably **not the primary cause of dyslexia** but one downstream effect of a broader neurodevelopmental difference, and few imaging studies find cerebellar group differences during reading — [Stoodley & Stein 2011, "The cerebellum and dyslexia," *Cortex*](https://www.pubmed.gov/20060110/); review summary in [PMC6078792](https://pmc.ncbi.nlm.nih.gov/articles/PMC6078792)
- tDCS over the **right posterolateral cerebellum** affected reading fluency in young adults, consistent with a cerebellar role in fast, fluent cognition. Rapid automatized naming (RAN) is among the strongest correlates of reading fluency — [Lee, McGrath & Stoodley 2024, PMC11338301](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11338301/)

**Compact area entries**

| Structure (EN / PT) | Location | Role in reading | Timing | Evidence | Analogy |
|---|---|---|---|---|---|
| Hippocampus (hipocampo) | Medial temporal lobe, both sides | Binds the "scene" of what was read into an episodic memory; snapshots at event boundaries; also supports using context to predict words | Theta activity within sentences; encoding at event boundaries (seconds); consolidation over hours to years | Piai 2016; Baldassano 2017; Duff & Brown-Schmidt 2012 | The "save" button that stores each chapter of the story |
| Entorhinal, perirhinal, parahippocampal cortex (córtex entorrinal, perirrinal, giro para-hipocampal) | Medial temporal lobe, around the hippocampus | Main gateway between neocortex and hippocampus (entorhinal); item (perirhinal) vs context/place (parahippocampal) information | During encoding | Standard MTL anatomy (not searched this session) | The hippocampus's reception desk |
| VTA / substantia nigra (área tegmental ventral / substância negra) | Midbrain | Dopamine release with curiosity/anticipation, enhancing hippocampal encoding | Anticipation (seconds before the answer) | Gruber 2014 | The "this is worth saving" stamp |
| Nucleus accumbens (núcleo accumbens) | Ventral striatum (estriado ventral) | Tracks curiosity / anticipated reward | Same | Gruber 2014 | The craving-for-the-answer meter |
| Amygdala (amígdala / corpo amigdaloide) | Anterior medial temporal lobe, in front of the hippocampus | Flags emotionally arousing content and boosts its storage automatically | Fast (hundreds of ms) + modulates consolidation | Kensinger & Corkin 2004 | A highlighter marker for emotional passages |
| Cerebellum (cerebelo) | Posterior fossa | Timing, automatization, fluency (debated in dyslexia) | Continuous | Stoodley & Stein 2011; Lee et al. 2024 | The autopilot that makes practised reading effortless |
| Basal ganglia: striatum, caudate, putamen (núcleos da base: estriado, caudado, putâmen) | Deep forebrain | Procedural learning / habit; likely contributes to automatized decoding and articulatory sequencing (putamen also active in Moses-illusion detection) | — | Moses-illusion fMRI (insula/putamen); otherwise **not verified this session** | The muscle memory of reading |

### Inferences
- Practical lesson for learners: memory for a text gets a boost when you (a) are **curious before** reading (ask a question first; dopamine/hippocampus), (b) process **events and boundaries** (pause and summarize at the end of each section, mirroring hippocampal "snapshots" at event boundaries), and (c) connect material to **emotion/relevance** (amygdala).
- The curiosity effect also spreads to incidental material learned *while* curious (Gruber 2014). Opening a reading session with an intriguing question may help retention of the whole passage. This is an inference from trivia/face stimuli, not tested on long texts in that study.

### Gaps
- **Systems consolidation and sleep** (hippocampus → neocortex transfer, sleep spindles/slow waves) were not researched this session (search budget). The writer should cite a standard review (e.g., Diekelmann & Born 2010, *Nat Rev Neurosci*) if consolidation is explained.
- **Basal ganglia in reading:** no source retrieved (e.g., the Hancock, Richlan & Hoeft 2017 meta-analysis on subcortical structures in dyslexia was planned but not searched).
- No study retrieved on long-term memory for *naturalistic texts* specifically (most of the evidence uses trivia, word lists or films).

---

## 9. Neuroplasticity from reading practice: beginners vs fluent readers, myelination, Maryanne Wolf's "deep reading", and screens

### Takeaway
Learning to read rewires the brain at every stage. It creates a VWFA in the left occipitotemporal cortex, links it to spoken-language areas, strengthens the left arcuate fasciculus, enhances early visual cortex and partly displaces face processing toward the right hemisphere. These changes occur even when literacy comes in adulthood. Intensive practice can increase white-matter integrity in struggling readers within ~100 hours. Beginners lean on effortful phonological decoding; fluent readers rely on fast ventral recognition. Maryanne Wolf argues that the slow "deep reading" circuit (inference, analogy, critical analysis, empathy) needs cultivation and may weaken under habitual digital skimming. Experimental evidence supports a modest **paper advantage** for comprehension, especially under time pressure, but the "rewired by screens" brain claim is mostly argument, not imaging data.

### Cited Findings
- Literacy changes cortex (VWFA, spoken-language areas, early visual cortex, face competition), including in adults who learned late — [Dehaene et al. 2010](https://ui.adsabs.harvard.edu/abs/2010Sci...330.1359D); review: [Dehaene et al. 2015, *Nat Rev Neurosci*](https://www.nature.com/articles/nrn3924)
- Literacy strengthens the **left arcuate fasciculus** (posterior segment) — [Thiebaut de Schotten et al. 2014](https://www.hal.inserm.fr/inserm-00790567)
- **~100 hours of remedial instruction** increased FA (white-matter integrity, consistent with myelination or other microstructural changes) in poor readers, correlated with reading gains — [Keller & Just 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2796260)
- In children, the VWFA emerges within the first school year and its location is predicted by pre-existing connectivity — [Dehaene-Lambertz et al. 2018](https://doi.org/10.1371/journal.pbio.2004103); [Saygin et al. 2016](https://www.nature.com/articles/nn.4354)
- The N170 print-tuning response appears with letter–sound learning and peaks in the first years of instruction. It develops more slowly in children who become dyslexic — [Brem et al. 2010](https://doi.org/10.1073/pnas.0904402107); [review PMC4365954](https://pmc.ncbi.nlm.nih.gov/articles/PMC4365954)
- In E-Z Reader simulations, the main child–adult difference is the **rate of lexical processing** — [Rayner 2009 JEMR](https://bop.unibe.ch/JEMR/article/view/2281)
- Speed gains come from practice and language skill, not from speed-reading tricks — [Rayner et al. 2016 PSPI](https://www.psychologicalscience.org/publications/speed_reading.html)

**Maryanne Wolf, deep reading, screens**
- Wolf (*Proust and the Squid*, 2007; *Reader, Come Home*, 2018; Portuguese: *O cérebro no mundo digital*) argues that "**deep reading**" supports critical analysis, perspective-taking and empathy, and that a **skimming, browsing, word-spotting** style learned on screens is "bleeding over" into all reading. She describes losing some of her own deep-reading capacity and having to retrain it, and proposes a "**biliterate**" brain able to read deeply in both print and digital media — [Tufts Now, "Slow Down, Reader"](https://now.tufts.edu/articles/slow-down-reader); [CASBS book page](https://casbs.stanford.edu/reader-come-home-reading-brain-digital-world); [Education Next review (Doug Lemov)](https://www.educationnext.org/forgetting-how-to-read-review-reader-come-home-maryanne-wolf/)
- Meta-analysis of studies 2000–2017 comparing paper vs screen: an overall **paper advantage (Hedges' g ≈ −0.21)**. It is significant mainly when reading is **time-constrained** (g ≈ −0.26) and more pronounced for **expository/informational** texts. The screen disadvantage **grew over the years** studied (~0.01 per year, 2001–2017) — [Delgado, Vargas, Ackerman & Salmerón 2018, *Educational Research Review* 25:23–38](https://www.uv.es/lasalgon/papers/Delgado%202018%20dont%20throw%20away%20your%20printed%20books.pdf) (study count reported as 54 in a secondary source; not verified)

**Compact "beginner vs fluent reader" contrast (from the cited studies above)**

| Feature | Beginning reader (leitor iniciante) | Fluent reader (leitor fluente) | Source |
|---|---|---|---|
| Main route | Dorsal/phonological: sounding out (SMG, STG, IFG opercularis) | Ventral/lexical: direct recognition (VWFA → MTG/ATL), phonology still active but fast | Taylor et al. 2013; Jobard 2003 |
| VWFA | Emerging during the first school year; N170 print tuning growing | Stable, strong print response | Dehaene-Lambertz 2018; Brem 2010 |
| White matter | Arcuate fasciculus less organized | Higher FA in left arcuate (posterior segment) | Thiebaut de Schotten 2014 |
| Eye movements | Slower lexical processing → longer fixations, more regressions (per E-Z Reader) | Faster lexical processing | Rayner 2009 JEMR |

### Inferences
- The strongest plain-language message: **"Reading literally builds new circuits in your brain, at any age"**, backed by the Brazilian/Portuguese adult study and the remediation study.
- Wolf's "deep reading circuit" is best presented as a **useful metaphor and hypothesis**: the deep-reading processes map onto the comprehension systems in sections 6–8 (DMN, mentalizing, ATL, PFC monitoring), but there is no single anatomically defined "deep reading circuit." The screen-related claims rest mainly on behavioural meta-analyses (a modest paper advantage), not on brain imaging of screen readers.

### Gaps
- No neuroimaging study comparing brain activity for deep reading vs skimming, or screen vs paper, was retrieved this session.
- Clinton 2019 and later (2022–2026) screen-vs-paper meta-analyses were not retrieved; check whether the paper advantage has held or shrunk.
- Brazilian books were confirmed only partially. Cosenza & Guerra, *Neurociência e Educação: como o cérebro aprende* (Artmed; year listed as 2009 or 2011 depending on source) covers memory and neuroplasticity for teachers — [Minha Biblioteca catalog](https://minhabiblioteca.com.br/catalogo/livro/76395/neuroci-ncia-e-educa-o). Roberto Lent's *Cem bilhões de neurônios* (Atheneu) and the Portuguese editions of Dehaene (*Os neurônios da leitura*, Penso; *É assim que aprendemos*, Contexto) and Wolf (*O cérebro no mundo digital*, Contexto) could not be verified online this session (search budget exhausted). The publisher names above come from my own knowledge and should be checked.

---

## 10. Neurotransmitters relevant to reading, attention and learning (plain terms)

### Takeaway
Five chemical messengers matter most for a lay explanation. **Glutamate** is the main "go" signal carrying information between reading areas and strengthening synapses during learning (LTP). **GABA** is the main "brake" that sharpens timing and selectivity. **Dopamine** marks information as rewarding or interesting (curiosity) and boosts hippocampal memory. **Norepinephrine** from the locus coeruleus sets alertness and focus vs distractibility. **Acetylcholine** from the basal forebrain sharpens attention and plasticity. Only dopamine and norepinephrine were backed by sources this session; the rest is standard textbook content to be checked.

### Cited Findings
- **Dopamine:** curiosity activates the **SN/VTA** (dopamine-producing midbrain) and the **nucleus accumbens**, and midbrain–hippocampus coupling predicts better memory for what is learned while curious — [Gruber, Gelman & Ranganath 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494). Dopaminergic modulation of the hippocampus affects both encoding and consolidation — [Gruber & Ranganath 2019 (PACE)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6891259). Intrinsic motivation recruits "some of the same brain areas that are heavily involved in tangible, extrinsic motivation" (Gruber quote) — [ScienceDaily](https://www.sciencedaily.com/releases/2014/10/141002123631.htm)
- **Norepinephrine (noradrenaline):** locus coeruleus phasic vs tonic modes regulate focused task engagement vs disengagement/exploration (adaptive gain theory), and pupil size indexes this system — [Aston-Jones & Cohen 2005](https://collaborate.princeton.edu/en/publications/an-integrative-theory-of-locus-coeruleus-norepinephrine-function-/)
- **Emotional memory (norepinephrine/amygdala link, indirect):** arousing words are remembered better via an amygdala–hippocampal network, even under distraction — [Kensinger & Corkin 2004](https://pmc.ncbi.nlm.nih.gov/articles/PMC365786)

**Compact entries (plain language)**

| Neurotransmitter (EN / PT) | Main source in the brain | Plain-language role in reading | Evidence status |
|---|---|---|---|
| Glutamate (glutamato) | Almost all excitatory neurons of the cortex | The "electric current" carrying letters → sounds → meanings between areas; NMDA-receptor-dependent LTP strengthens connections used together | Textbook; **not sourced this session** |
| GABA (GABA, ácido gama-aminobutírico) | Inhibitory interneurons | The "brakes": silences competing words and meanings and shapes precise timing | Textbook; **not sourced this session** |
| Dopamine (dopamina) | VTA / substantia nigra | "This is interesting, save it!" Curiosity and reward signal that boosts hippocampal memory | Sourced (Gruber 2014; Gruber & Ranganath 2019) |
| Norepinephrine (noradrenalina / norepinefrina) | Locus coeruleus | Alertness knob: right level = focused reading; too low = drowsy; too high/tonic = distractible | Sourced (Aston-Jones & Cohen 2005) |
| Acetylcholine (acetilcolina) | Basal forebrain (núcleo basal de Meynert) → cortex and hippocampus | Sharpens attention to what's on the page and opens a "plasticity window" for learning | Textbook; **not sourced this session** |

### Inferences
- A simple story for laypeople: **glutamate carries the message, GABA keeps it clean, acetylcholine points the spotlight, norepinephrine sets the alertness, and dopamine stamps "worth remembering."** Only the last two are directly supported by sources gathered here.

### Gaps
- No source retrieved this session for **acetylcholine** (e.g., Hasselmo & Sarter 2011, *Neuropsychopharmacology*), **glutamate/LTP** (e.g., Bliss & Lømo 1973; Malenka & Bear 2004 *Neuron*) or **GABA** in learning and reading. There is also some GABA/glutamate MRS work in reading and dyslexia (e.g., Pugh et al. 2014), which was not retrieved. The writer should take these from a textbook (e.g., Lent, *Cem bilhões de neurônios*) or treat them as general background.
- Avoid overstated claims (e.g., "reading releases dopamine like a drug"). None of the sources supports that; Gruber 2014 concerns curiosity-driven anticipation in a trivia task.
