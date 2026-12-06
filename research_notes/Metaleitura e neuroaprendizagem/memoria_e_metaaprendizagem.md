# Memory, learning and meta-learning: the science of encoding, assimilating and retaining what you read (state as of Dec 2026)

Legend and caveats (read first):
- **Grades:** STRONG = several meta-analyses or a large, consistent body of experiments, including delayed tests and real classrooms. MODERATE = consistent experimental support with important limits (narrow materials, few classroom studies, moderators). WEAK = small or inconsistent benefit, or benefit only under narrow conditions. MYTH = claim contradicted by evidence, or resting on no primary data. UNTESTED = no direct study; plausibility comes only from its parts.
- **Effect sizes:** d and g are standardized mean differences. Roughly 0.2 is small, 0.5 medium and 0.8 large.
- **Verification:** sources marked **†** are cited from bibliographic knowledge (well-known paper or DOI). They were **not opened in this session**: the web-search budget ran out, and pmc.ncbi.nlm.nih.gov, pubmed.ncbi.nlm.nih.gov, frontiersin.org, escholarship.org and education.wsu.edu were blocked for fetch. Check their numbers before publishing. Every other source was seen in search results this session, though often only at abstract or summary level.

---

## 1. How memory works in the brain (encoding, consolidation, retrieval) in plain terms

### Takeaway
Memory is a chain of stages. Information passes through a fleeting sensory buffer, then a tiny working-memory workspace (about 4 chunks). The hippocampus quickly "indexes" the cortical pieces of an experience. Over hours (synaptic consolidation, which needs protein synthesis) and over days to years (systems consolidation, much of it during sleep), the memory is stabilized and gradually rewritten into the neocortex. Every retrieval reactivates the memory and can strengthen or modify it (reconsolidation). Most forgetting is lost *access* (interference, weak retrieval cues), not erasure. That is why effortful retrieval and spacing work so well.

### Cited Findings
**Sensory and working memory**
- **Iconic memory:** visual sensory memory holds a large amount of information for only a fraction of a second. In partial-report experiments it decays within about 0.25–1 s. — [Sperling 1960, Psychological Monographs †](https://doi.org/10.1037/h0093759)
- **Baddeley's model of working memory:**
  - Baddeley & Hitch (1974) proposed a central executive plus a phonological loop and a visuospatial sketchpad.
  - Baddeley (2000) added the "episodic buffer", which binds information from those subsystems and from long-term memory.
  - [Baddeley 2000, Trends in Cognitive Sciences †](https://doi.org/10.1016/S1364-6613(00)01538-2)
- **Capacity:** when rehearsal and chunking are prevented, working memory holds about **3–5 chunks (≈4)**, not Miller's "7±2". — [Cowan 2001, Behavioral and Brain Sciences †](https://doi.org/10.1017/S0140525X01003922)
- **Chunking expands effective capacity.** Chess masters reconstruct real game positions far better than novices because they perceive familiar multi-piece "chunks". On random positions the advantage largely disappears. — [Chase & Simon 1973, Cognitive Psychology †](https://doi.org/10.1016/0010-0285(73)90004-2); [Gobet et al. 2001, TICS †](https://doi.org/10.1016/S1364-6613(00)01662-4)

**Long-term memory systems**
- **Declarative ("knowing that"):**
  - Episodic memory holds events.
  - Semantic memory holds facts and concepts.
  - Both depend on the medial temporal lobe and hippocampus.
- **Nondeclarative ("knowing how"):** procedural skills, priming and conditioning, which rely on the striatum, cerebellum and other circuits.
- Source for both: [Squire 2004, Neurobiology of Learning and Memory †](https://doi.org/10.1016/j.nlm.2004.06.005)
- **Hippocampal indexing theory:** the hippocampus does not store the content itself. It stores an "index" pointing to the distributed neocortical patterns that were active during the experience, and reactivating the index reinstates the whole pattern. — [Teyler & DiScenna 1986, Behavioral Neuroscience †](https://doi.org/10.1037/0735-7044.100.2.147)
- **Systems consolidation:** over time, memories become less dependent on the hippocampus and more on neocortical networks, especially the medial prefrontal cortex. Hippocampal–neocortical dialogue, including replay during sleep, drives this reorganization. — [Frankland & Bontempi 2005, Nature Reviews Neuroscience †](https://doi.org/10.1038/nrn1607); [Squire, Genzel, Wixted & Morris 2015, Cold Spring Harbor Perspectives in Biology †](https://doi.org/10.1101/cshperspect.a021766)
- **Sleep:**
  - Slow-wave sleep supports consolidation of declarative memories through hippocampal replay coordinated with slow oscillations and spindles.
  - Sleep soon after learning protects against interference.
  - [Diekelmann & Born 2010, Nature Reviews Neuroscience †](https://doi.org/10.1038/nrn2762); [Rasch & Born 2013, Physiological Reviews †](https://doi.org/10.1152/physrev.00032.2012)

**Cellular mechanisms**
- **Long-term potentiation (LTP):** high-frequency stimulation of hippocampal pathways produced a long-lasting increase in synaptic strength. LTP is the main cellular model of learning. — [Bliss & Lømo 1973, Journal of Physiology †](https://doi.org/10.1113/jphysiol.1973.sp010273)
- **Short-term vs long-term memory at the cell level:** short-term memory involves changes to existing proteins. Long-term memory requires gene expression and new protein synthesis (CREB pathway) and the growth of new synapses. Kandel shared the 2000 Nobel Prize for this work in Aplysia. — [Nobel Prize 2000 facts page †](https://www.nobelprize.org/prizes/medicine/2000/kandel/facts/)
- **Synaptic tagging and capture:**
  - Weak stimulation sets a temporary local "tag" at a synapse.
  - If strong stimulation elsewhere in the same neuron triggers plasticity-related proteins within a time window (roughly 1–2 h), the tagged synapse captures them and its change becomes long-lasting.
  - This is the cellular basis for "behavioral tagging": a novel, rewarding or arousing event close in time can rescue weak memories.
  - [Frey & Morris 1997, Nature †](https://doi.org/10.1038/385533a0)
- **Reconsolidation:** a consolidated fear memory became labile again when reactivated. Blocking protein synthesis in the amygdala right after reactivation erased it. Retrieved memories are therefore re-stored and can be updated. — [Nader, Schafe & LeDoux 2000, Nature †](https://doi.org/10.1038/35021052)
- **Emotion modulates consolidation.** Stress hormones (adrenaline, cortisol) acting through the basolateral amygdala enhance the consolidation of emotionally arousing events. — [McGaugh 2004, Annual Review of Neuroscience †](https://doi.org/10.1146/annurev.neuro.27.070203.144157)

**Forgetting**
- **Ebbinghaus (1885)** measured his own forgetting of nonsense syllables with the "savings" method and found steep early loss that then flattens. — [Ebbinghaus, "Memory" (English translation), Classics in the History of Psychology †](https://psychclassics.yorku.ca/Ebbinghaus/index.htm)
- **Murre & Dros (2015) replication:**
  - One subject spent 70 hours learning lists and relearning them after 20 min, 1 h, 9 h, 1 day, 2 days or 31 days.
  - The result was "similar to Ebbinghaus' original data".
  - The curve is "not completely smooth but most probably shows a jump upwards starting at the 24 hour data point", which the authors relate to sleep.
  - [Murre & Dros 2015, PLoS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644)
- **Interference:** proactive interference from previously learned material is a major cause of forgetting in list-learning studies. — [Underwood 1957, Psychological Review †](https://doi.org/10.1037/h0044404)
- **Bjork & Bjork's New Theory of Disuse (1992):** every memory has two strengths.
  - *Storage strength* is how well learned and interconnected an item is. It is assumed never to be lost.
  - *Retrieval strength* is how accessible the item is right now.
  - The lower the current retrieval strength, the larger the gain in storage strength from a successful retrieval or restudy. That is why "forgetting (loss of retrieval strength) can enhance learning".
  - [Bjork Lab, UCLA, research page](https://bjorklab.psych.ucla.edu/research/); [Bjork & Bjork 2020, "Desirable difficulties in theory and practice" (PDF)](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2021/01/RABjorkELBjorkJARMAC2020ForPostingSingleSpaced.pdf)

**Synthesis frameworks and Brazilian research**
- **Dehaene's "four pillars of learning":** attention, active engagement, error feedback and consolidation. Portuguese edition: *É assim que aprendemos* (Contexto, 2022). — [Minha Biblioteca catalog](https://minhabiblioteca.com.br/catalogo/livro/86316/-assim-que-aprendemos); [Perlego listing](https://www.perlego.com/book/5108593/assim-que-aprendemos-por-que-o-crebro-funciona-melhor-do-que-qualquer-mquina-ainda-pdf)
- **Iván Izquierdo (1937–2021):** Argentine-born Brazilian neuroscientist, the leading memory researcher based in Brazil. He founded and coordinated the Centro de Memória at PUCRS (InsCer, Porto Alegre). — [PUCRS obituary](https://portal.pucrs.br/blog/morre-ivan-izquierdo-neurocientista-especialista-em-memoria/); [Arquivos de Neuro-Psiquiatria obituary (SciELO)](https://www.scielo.br/j/anp/a/xZMGWFvKgbn7gBq58Q9b7sb/)
- **Izquierdo's book *Memória*:** published by Artmed (Porto Alegre; 1st ed. 2002). It summarizes 40 years of research in ten chapters, including one on consolidation and memory loss. — [Review in Psicologia em Pesquisa (UFJF)](https://periodicos.ufjf.br/index.php/psicologiaempesquisa/article/view/23576/13058)

### Inferences
- **Reading implication 1 (working memory):** working memory is the bottleneck. Dense text overloads it unless you already own chunks (prior knowledge) for the domain. So build vocabulary and schemas first (glossary, overview, easier introductory text), then go to the dense book.
- **Reading implication 2 (consolidation):** consolidation happens *after* reading, in the hours and the night that follow. A session followed by sleep and later retrieval beats a single long session.
- **Reading implication 3 (retrieval):** every act of recalling a chapter's ideas reactivates them and lets them be re-stored, strengthened and connected (reconsolidation, new theory of disuse). Rereading mainly raises momentary retrieval strength (familiarity) without much storage strength.
- **Reading implication 4 (sleep):** the "jump" at 24 h in Murre & Dros is consistent with sleep consolidation. Review once the same day and again the next day, not both in the same hour.

### Gaps
- **Kandel's memoir:** the Portuguese edition of *In Search of Memory* (*Em busca da memória*, believed to be Companhia das Letras, 2009) could not be confirmed this session.
- **Izquierdo's BDNF work:** his group's experiments on BDNF and memory persistence (e.g., Bekinschtein et al. 2008, PNAS, with Medina and Cammarota) were not verified this session. The current Artmed edition of *Memória* (reportedly 2nd/3rd ed.) and his popular book *A arte de esquecer* were also not verified.
- **Reconsolidation in human learning:** evidence that reconsolidation can be harnessed for updating educational knowledge (beyond fear memories in animals) is limited and was not reviewed here.

---

## 2. Evidence-graded learning techniques (Dunlosky et al. 2013 and later meta-analyses), translated to reading a book

### Takeaway
Across a decade of meta-analyses the ranking has stayed stable:
- **Practice testing (retrieval)** and **distributed practice (spacing)** are the two STRONG techniques, with typical g ≈ 0.5–0.75.
- Self-explanation, elaborative interrogation, interleaving, pre-questions/pretesting, generation and learning by teaching are MODERATE.
- Rereading, highlighting, summarizing (untrained), the keyword mnemonic and imagery for text are WEAK.
- "Learning styles" and the "10-minute attention span" are MYTHS.

For a reader, the core loop is:
1. Ask questions before reading.
2. Read actively, explaining "why".
3. Close the book and recall.
4. Turn key ideas into questions.
5. Re-answer them on an expanding schedule.

### Cited Findings
**The anchor review: Dunlosky et al. (2013)**
- Dunlosky, Rawson, Marsh, Nathan & Willingham reviewed 10 techniques and rated their utility:
  - **High:** practice testing; distributed practice.
  - **Moderate:** elaborative interrogation; self-explanation; interleaved practice.
  - **Low:** summarization; highlighting/underlining; keyword mnemonic; imagery for text; rereading.
- [Dunlosky et al. 2013, Psychological Science in the Public Interest 14(1) †](https://journals.sagepub.com/doi/10.1177/1529100612453266). Donoghue & Hattie confirm that Dunlosky sorted the techniques into high, medium and low support: [Donoghue & Hattie 2021](https://www.doi.org/10.3389/feduc.2021.581216)

**Donoghue & Hattie (2021) meta-analysis of the same 10 techniques**
- Scale: 242 studies, 1,619 effects, overall mean effect **0.56**. One abstract version gives 169,179 participants and another 130,867.
- "The most effective techniques are Distributed Practice and Practice Testing." The least effective were underlining and summarization, "but still with relatively high effects".
- Effects were "much greater for lower than higher ability students". Feedback and near versus far transfer also moderated the effects.
- Main limitation: "the majority of studies … were based on surface or factual outcomes".
- [Donoghue & Hattie 2021, Frontiers in Education](https://www.doi.org/10.3389/feduc.2021.581216); [University of Melbourne repository copy](https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/f6a713c2-4376-5e66-819e-c117cf1046cd/content)

**Practice testing / retrieval practice: STRONG**
- **Roediger & Karpicke (2006):**
  - Students learned roughly 250-word prose passages.
  - After one week, a study-test-test-test group recalled **61%** of the passage versus **40%** for study-study-study-study.
  - At 5 minutes, repeated study looked better: 81% versus 75% as reported by the press release. These short-delay figures appear to come from Experiment 1 (SS vs ST); check the paper.
  - Lesson: restudy wins only on immediate tests.
  - [PubMed record](https://pubmed.ncbi.nlm.nih.gov/16507066/); [WashU press release](https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/); [Paper PDF](https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf)
- **Karpicke & Blunt (2011), Science:**
  - Retrieval practice (free recall of a science text) produced more learning one week later than elaborative studying with concept mapping. Concept mapping "was not significantly better than spending additional time reading".
  - The advantage held for **inference questions** and even when the final test was *building a concept map*.
  - [PubMed record](https://pubmed.ncbi.nlm.nih.gov/21252317/); [Purdue news](https://www.purdue.edu/newsroom/research/2011/110120KarpickeScience.html); [Full text PDF](https://www.bates.edu/research/files/2018/07/science.1199327.full_.pdf)
- **Rowland (2014) meta-analysis:** testing effect vs restudy, mean **g ≈ 0.50**. Effects were larger with feedback and with recall-type (more effortful) tests. — [Rowland 2014, Psychological Bulletin †](https://doi.org/10.1037/a0037559)
- **Adesope, Trevisan & Sundararajan (2017):**
  - 118 articles, 272 effect sizes, 15,472 participants.
  - "Practice tests are more beneficial for learning than restudying and all other comparison conditions."
  - The overall effect is commonly reported as g ≈ 0.61, but a 2019 review cites g = 0.70. The primary abstract could not be fetched to resolve this.
  - Feedback did not always add a significant benefit.
  - [WSU research repository](https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/Rethinking-the-Use-of-Tests-A/99900601154801842); [DOI](https://doi.org/10.3102/0034654316689306)
- **Yang, Luo, Vadillo, Yu & Shanks (2021), classroom quizzing:**
  - 222 classroom studies, more than 48,000 students, **g ≈ 0.50** (0.499).
  - Moderators: feedback, number of test repetitions, treatment duration and the control condition's strategy.
  - Three supported explanations: additional exposure, transfer-appropriate processing and motivation.
  - [PubMed record](https://www.pubmed.gov/33683913/); [HKBU record](https://scholars.hkbu.edu.hk/en/publications/testing-quizzing-boosts-classroom-learning-a-systematic-and-meta-/); [Yang et al. 2023 citing the figures (PDF)](https://metacog.bnu.edu.cn/pdf/articles/2023/YangLiZhaoLuo2023.pdf)
- **Agarwal, Nunes & Blunt (2021):** systematic review of retrieval practice in real schools and classrooms. Retrieval practice consistently benefited learning, with most effects medium or large. — [Agarwal et al. 2021, Educational Psychology Review (link seen in results; details †)](https://link.springer.com/10.1007/s10648-021-09595-9); practitioner site: [retrievalpractice.org †](https://www.retrievalpractice.org/)
- **Retrieval practice protects memory under stress.** Material learned by retrieval practice was not impaired by acute stress before the test, whereas restudied material was. — [Smith, Floerke & Thomas 2016, Science †](https://doi.org/10.1126/science.aah5067); [Commentary (Frontiers)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5348509/)

**Distributed practice / spacing: STRONG**
- **Cepeda et al. (2006) meta-analysis:** 839 assessments in 317 experiments (184 articles). Spacing beats massing, and the optimal gap grows with the retention interval. — [Cepeda et al. 2006, Psychological Bulletin †](https://doi.org/10.1037/0033-2909.132.3.354)
- **Cepeda et al. (2008), "temporal ridgeline":**
  - 26 combinations of gap and retention interval, up to a 1-year test delay.
  - At any fixed retention interval, a longer gap first improves and then gradually reduces test performance.
  - **The optimal gap fell from about 20–40% of a 1-week test delay to about 5–10% of a 1-year test delay.**
  - Conflict: an earlier preprint version reportedly gave about 20% for a one-year delay. The published 5–10% figure is preferred.
  - The commonly quoted "10–20% rule" is therefore a simplification: the ratio shrinks as the target horizon grows.
  - [PubMed record](https://pubmed.ncbi.nlm.nih.gov/19076480/); [USF Scholar Commons](https://digitalcommons.usf.edu/psy_facpub/1766/)
- **Latimier, Peyre & Ramus (2021):** spaced versus massed *retrieval practice* across 29 studies, **g = 0.74**. The lag analyses were not retrievable this session. — [Educational Psychology Review](https://link.springer.com/10.1007/s10648-020-09572-8)
- **IES practice guide:** recommends spacing learning over time, reviewing key content at least weeks to months later, using quizzing to promote learning, interleaving worked examples with problems, combining graphics with verbal descriptions, linking abstract and concrete representations, and asking deep explanatory questions. — [Pashler et al. 2007, IES Practice Guide "Organizing Instruction and Study to Improve Student Learning" †](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)

**Spaced repetition software**
- **FSRS in Anki:** Anki's FAQ says FSRS was added alongside the SM-2-based legacy algorithm, and that with FSRS users need fewer reviews than with the default algorithm for the same retention. FSRS4Anki documentation recommends **desired retention 0.90** as a starting point; higher values raise workload steeply. — [Anki FAQ: which spaced repetition algorithm](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm); [FSRS4Anki wiki: the optimal retention](https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention)
- **Benchmark claims:** an independent benchmark compares FSRS versions, SM-2 and other schedulers on large Anki review logs. A secondary claim that "default FSRS-6 parameters beat SM-2 for 99.5% of users" could not be verified at the primary source. — [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- **Leitner system:** physical flashcards move to a box reviewed less often when answered correctly and back to box 1 when missed. It is a manual approximation of expanding spaced retrieval. — [Wikipedia: Leitner system †](https://en.wikipedia.org/wiki/Leitner_system)

**Interleaving: MODERATE (conditional)**
- **Brunmair & Richter (2019):**
  - 59 studies, 238 effect sizes, overall **g = 0.42**.
  - Effects were stronger when categories are similar to each other and items within a category vary, and for complex material.
  - Paintings and other visual categories: g = 0.67. Mathematics: small but significant.
  - The authors advise **caution for expository texts and words**.
  - [PubMed record](https://pubmed.ncbi.nlm.nih.gov/31556629/); [Author PDF](https://www.psychologie.uni-wuerzburg.de/fileadmin/06020400/2019/Brunmair_Richter_in_press__2019_META-ANALYSIS_OF_INTERLEAVED_LEARNING.pdf)
- **Spacing vs massing in category learning (Kornell & Bjork 2008):** interleaved/spaced study of painters' styles beat massed study, yet most participants *believed* massing worked better (a metacognitive illusion). — [Kornell & Bjork 2008, Psychological Science †](https://doi.org/10.1111/j.1467-9280.2008.02127.x)

**Self-explanation: MODERATE to STRONG**
- **Bisra, Liu, Nesbit, Salimi & Winne (2018):**
  - 64 studies, about 6,000 participants. Prompted self-explanation outperformed instructor explanations and other uses of study time.
  - Moderator effects: interrogative prompts g = 0.56; imperative prompts g = 0.40; no additional explanation given g = 0.67.
  - The often-quoted overall g ≈ .55 was not confirmed in the snippets.
  - [DOI](https://doi.org/10.1007/s10648-018-9434-x); [BPS Research Digest](https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies); [Clearing House Unterricht summary (TUM)](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/09/CHU-KR-25_ENG_Bisra_2018_Selbsterklaerungen.pdf)
- **Chi et al. (1989):** students who generated more self-explanations while studying worked examples learned more. — [Chi et al. 1989, Cognitive Science †](https://doi.org/10.1207/s15516709cog1302_1)

**Elaborative interrogation: MODERATE**
- Elaborative interrogation means asking "why is this true?" for each stated fact. Dunlosky rated it moderate: the best evidence is for factual lists and prose, with benefits depending on prior knowledge. — [Dunlosky et al. 2013 †](https://journals.sagepub.com/doi/10.1177/1529100612453266)

**Generation effect: MODERATE**
- Self-generated items (e.g., completing a fragment) are remembered better than items simply read. Meta-analytic mean **d ≈ 0.40**. — [Bertsch, Pesta, Wiscott & McDaniel 2007, Memory & Cognition †](https://doi.org/10.3758/BF03193441)

**Learning by teaching / protégé effect: MODERATE**
- **Kobayashi (2024) meta-analysis:**
  - Studying with the *expectation* of teaching: **g = 0.48** versus studying without that expectation.
  - Studying without the expectation: g = −0.02.
  - Actually teaching after studying with the expectancy: additional **g = 0.38** (14 studies).
  - [Abstract (x-mol)](https://www.x-mol.com/paperRedirect/1763030854519197696)
- **Earlier pooled estimate:** Ribosa & Duran's estimate of g = 0.17 for creating teaching materials was criticized for pooling conceptually different groups. — [Kobayashi 2023, Frontiers in Psychology](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9979973/)
- **Teaching a fictitious audience** (e.g., explaining to a camera) also shows a learning-by-teaching benefit, but some studies found null or negative effects. — [Educational Psychology Review 2021 review](https://link.springer.com/article/10.1007/s10648-021-09643-4)

**Dual coding and concrete examples: MODERATE**
- **Dual coding theory:** verbal and imagery codes are separate but linked, so information encoded in both is more retrievable. — [Paivio 1991, Canadian Journal of Psychology †](https://doi.org/10.1037/h0084295); [Clark & Paivio 1991, Educational Psychology Review †](https://doi.org/10.1007/BF01320076)
- **IES guidance:** recommends combining graphics with verbal descriptions and connecting abstract with concrete representations, rating the evidence moderate. — [Pashler et al. 2007 IES guide †](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)
- **Learning Scientists' six strategies:** spaced practice, retrieval practice, elaboration, interleaving, concrete examples and dual coding. — [The Learning Scientists †](https://www.learningscientists.org/)

**Summarization: WEAK**
- Dunlosky rated summarization low utility: benefits appear mainly when learners are trained to summarize. — [Dunlosky et al. 2013 †](https://journals.sagepub.com/doi/10.1177/1529100612453266)
- Donoghue & Hattie also found summarization among the least effective techniques, though still positive. — [Donoghue & Hattie 2021](https://www.doi.org/10.3389/feduc.2021.581216)

**Highlighting / underlining: WEAK**
- **Ponce, Mayer & Méndez (2022):**
  - 36 articles (1938–2019), 85 effect sizes.
  - **Learner-generated** highlighting improved *memory* (g ≈ 0.36) but did not significantly improve *comprehension* (≈ 0.20). It helped college students (0.39) but not school students (0.24).
  - **Instructor-provided** highlighting helped both memory and comprehension (≈ 0.44).
  - [Educational Psychology Review](https://link.springer.com/10.1007/s10648-021-09654-1); [x-mol abstract](https://www.x-mol.com/paper/1479965151097671680)
- **Outlining:** the related 2023 meta-analysis found instructor-provided outlines gave g = 0.61 for memory and 0.34 for comprehension. — [x-mol abstract](https://ma.x-mol.com/paper/1657493595254771712)

**Rereading, keyword mnemonic, imagery for text: WEAK**
- All three were rated low utility by Dunlosky:
  - Rereading gives small, fluency-inflating gains.
  - The keyword mnemonic helps short-term foreign-vocabulary learning but its benefit can decay.
  - Imagery helps mainly for easily imagined text.
  - [Dunlosky et al. 2013 †](https://journals.sagepub.com/doi/10.1177/1529100612453266)
- **Students' habits:** most students rely on rereading. In one survey, 84% reported rereading notes or textbooks and few named self-testing as their main strategy. — [Karpicke, Butler & Roediger 2009, Memory †](https://doi.org/10.1080/09658210802647009)

**Myths**
- **"Learning styles"** (matching instruction to visual, auditory or kinesthetic preferences): no adequate evidence supports the meshing hypothesis. Grade: MYTH. — [Pashler, McDaniel, Rohrer & Bjork 2008, Psychological Science in the Public Interest †](https://doi.org/10.1111/j.1539-6053.2009.01038.x)
- **"10–15 minute attention span":** "The available primary data do not support the concept of a 10- to 15-min attention limit". The idea traces to a single 1978 manuscript. Grade: MYTH. — [Bradbury 2016, Advances in Physiology Education](https://pubmed.ncbi.nlm.nih.gov/28145268/); [Wilson & Korn 2007, Teaching of Psychology](https://journals.sagepub.com/doi/10.1080/00986280701291291)

**Grade table**

| Technique | Grade | Key effect size | How to use it while reading a book |
|---|---|---|---|
| Retrieval practice | STRONG | g≈0.50 (Rowland; Yang); ≈0.61–0.70 (Adesope); 61% vs 40% at 1 week (Roediger & Karpicke) | After each section or chapter, close the book and write or say everything you remember for 2–5 min ("brain dump"), then check. Turn key ideas into Q&A cards. |
| Spacing / spaced repetition | STRONG | g=0.74 spaced vs massed retrieval (Latimier); optimal gap 20–40% of retention interval for 1 week, 5–10% for 1 year (Cepeda 2008) | Re-answer your chapter questions on day 1, then about day 3, about day 7–10, about day 21–30, then let FSRS schedule them. |
| Pretesting / prequestions | MODERATE (tested content) | g=0.54; g=0.65 when answers are generated vs 0.22 when only read | Before a chapter, turn headings and the summary into questions and *guess* the answers in writing. |
| Self-explanation | MODERATE–STRONG | g≈0.40–0.67 by prompt type (Bisra) | After each paragraph or figure, ask "How does this connect to what came before? Why does this step follow?" |
| Elaborative interrogation | MODERATE | Dunlosky "moderate" | For each key claim, write "Why would this be true?" in the margin and answer it. |
| Interleaving | MODERATE (conditional) | g=0.42; caution for expository text | Alternate review between related chapters or books; mix questions from several chapters in one review session. |
| Generation | MODERATE | d≈0.40 | Write your own examples, analogies and "fill-in" versions instead of copying the author's. |
| Learning by teaching / Feynman | MODERATE (components); UNTESTED as a package | g=0.48 expectancy; +0.38 teaching | Read *intending* to teach; afterwards explain the chapter from memory in plain words to a real or imagined novice and note where you get stuck. |
| Dual coding / concrete examples | MODERATE | IES "moderate" | Sketch a diagram, timeline or concept map *from memory*, and pair each abstract idea with a concrete example. |
| Summarization | WEAK (better if trained and from memory) | low (Dunlosky) | Only useful if written from memory in your own words, which turns it into retrieval. |
| Highlighting | WEAK | g≈0.36 memory, n.s. comprehension | Highlight sparingly *after* reading a section, as a marker for questions to write, never as the study method. |
| Rereading | WEAK | low (Dunlosky) | Reread only to check answers after a recall attempt, or for a second, deeper pass that is spaced in time. |
| Keyword mnemonic / imagery for text | WEAK for texts | low (Dunlosky) | Reserve for names, foreign terms and lists embedded in the book. |
| Learning styles; 10-min attention span | MYTH | — | Ignore. |

### Inferences
- **For prose (books), use retrieval *of the text's ideas*.** The strongest evidence comes from free recall of passages (Roediger & Karpicke; Karpicke & Blunt) and short-answer questions, not from recognition. Free recall of a section is the single highest-value habit for readers.
- **Combine spacing and retrieval.** Spacing works best through retrieval ("successive relearning": recall to criterion, then repeat on later days). Spaced *rereading* is better than massed rereading but still inferior to spaced recall.
- **Concept mapping should come from memory.** The Karpicke & Blunt result does not say maps are useless. It says *building a map while looking at the text* is weaker than recalling. Drawing the map *from memory* converts it into retrieval practice (inference consistent with Blunt & Karpicke's later work; not verified here).
- **"Feynman technique":** a popular label for explaining simply to a novice. It combines self-explanation, retrieval and the learning-by-teaching expectancy, so it inherits their MODERATE support. No controlled trial of the "Feynman technique" as such was found.

### Gaps
- **Per-technique effect sizes in Donoghue & Hattie (2021):** the article's table could not be fetched. I recall distributed practice ≈0.85 and practice testing ≈0.74, but this is unverified, so these are not reported as findings.
- **Adesope (2017) overall effect:** g = 0.61 versus g = 0.70 remains unresolved without the primary abstract.
- **Newest work:** I could not run targeted searches for 2025–2026 meta-analyses on retrieval or spacing (search budget exhausted). Two 2026 papers by S. C. Pan are listed on the author's site and may update the pretesting and retrieval picture: [PS_2026.pdf](https://sc-pan.github.io/pdf/PS_2026.pdf); [RBPT_2026.pdf](https://sc-pan.github.io/pdf/RBPT_2026.pdf). Their content was not checked.
- **Expanding vs uniform schedules:** whether expanding intervals beat equal intervals for long-term retention is still debated (e.g., Karpicke & Roediger 2007 found equal spacing as good or better). This was not re-verified here.

---

## 3. Mnemonics and the memory palace (method of loci), and how to apply them to the content of books

### Takeaway
The method of loci is STRONG for remembering *ordered, discrete items* (words, numbers, lists, sequences of arguments). Six weeks of practice (40 sessions × 30 min) roughly doubled word recall in naive adults, kept gains at 4 months, and made their brain connectivity resemble memory champions'. For understanding and applying the ideas of a book, mnemonics are at best a scaffold (WEAK/UNTESTED). Use them for the skeleton (sequence of chapters, key names, numbers, lists of principles) and use retrieval plus elaboration for the meaning.

### Cited Findings
- **Dresler et al. (2017), Neuron: training design and recall gains.**
  - 51 mnemonics-naive men were assigned to six weeks of daily method-of-loci training, working-memory training or no training.
  - Before training they recalled about 26–30 words from 72.
  - The loci group "more than doubled" recall (press summaries frame it as ~26 → ~62 words). The loci group gained about 35 words, versus +11 for working-memory training and +7 for no training.
  - Gains persisted 4 months later without further training.
  - [Stanford Medicine news](https://med.stanford.edu/news/all-news/2017/03/memorization-tool-bulks-up-brains-internal-connections.html); [ScienceDaily](https://www.sciencedaily.com/releases/2017/03/170308131236.htm); [Alzforum summary](https://alzforum.org/node/761291); [Full paper (PMC) — not fetched](https://pmc.ncbi.nlm.nih.gov/articles/PMC5439266)
- **Dresler et al. (2017): athletes and brain networks.**
  - Memory athletes (top 50 in memory sports) recalled nearly 71 of 72 words after 20 min of study, versus about 40 for untrained controls.
  - Mnemonic training shifted the trainees' brain-network connectivity toward the athletes' pattern (r = .22).
  - No such change occurred with working-memory training or no training.
  - [Stanford Medicine news](https://med.stanford.edu/news/all-news/2017/03/memorization-tool-bulks-up-brains-internal-connections.html); [NPR transcript](https://www.npr.org/transcripts/518815297)
- **Wagner, Konrad et al. (2021), Science Advances:**
  - Naive participants trained in method of loci for six weeks (40 × 30 min) formed significantly more durable memories, with less forgetting than active and passive controls. Benefits were partly retained at 4 months.
  - Brain changes: lower activation in lateral prefrontal, parahippocampal and retrosplenial cortex ("neural efficiency"). Stronger hippocampal–neocortical coupling during consolidation predicted more durable memories.
  - [DOI](https://doi.org/10.1126/sciadv.abc7606); [AAAS news](https://www.aaas.org/news/ancient-memory-journey-technique-enhances-long-term-memories)
- **Dunlosky's verdict on related mnemonics:** the keyword mnemonic and imagery for text were rated *low* utility for typical educational texts. The keyword mnemonic helps vocabulary and term–definition pairs short-term, but its benefits may not last or transfer. — [Dunlosky et al. 2013 †](https://journals.sagepub.com/doi/10.1177/1529100612453266)
- **Major system:** converts digits to consonant sounds and then to words or images, allowing numbers (dates, figures) to be memorized as images. — [Wikipedia: Mnemonic major system †](https://en.wikipedia.org/wiki/Mnemonic_major_system)
- **PAO (Person-Action-Object):** an advanced variant used by competitors that encodes three chunks per image. — [Wikipedia: Method of loci (overview of competition systems) †](https://en.wikipedia.org/wiki/Method_of_loci)

### Inferences
- **How to apply mnemonics to a book.** Choose the *structure* to encode, not the prose:
  1. **Chapter palace:** one familiar route, such as your apartment or your daily walk, for the whole book. Each room or station is one chapter. Put a vivid, interacting image for the chapter's central idea at each station, plus 2–4 images for its sub-points.
  2. **Argument chain:** for a book whose value is a sequence of claims (e.g., a list of principles, a historical timeline, the steps of a method), place one image per claim along a route. Walking the route becomes a free-recall cue for later retrieval practice.
  3. **Names, dates, numbers:** use the major system or PAO images placed at the relevant chapter station.
  4. **Always pair the palace with meaning.** At each station, explain the idea aloud (self-explanation) and give one example. The palace provides retrieval cues; the explanation builds the semantic network that comprehension tests require.
- **Benefit for retrieval practice.** The palace converts free recall of a book (hard: "what did chapter 5 say?") into cued recall (easier, but still effortful). This makes regular spaced review of a whole book feasible in minutes.
- **Cost-benefit.** The 40 × 30 min (≈20 h) training investment in Dresler and Wagner pays off for people who need to memorize many lists or sequences. For a casual reader, a simple single-route palace learned in about an hour is enough to encode book outlines.

### Gaps
- **Prose and lectures:** no controlled study was found in this session testing the method of loci for *comprehension and transfer* of book-length expository content, as opposed to word lists. Small studies exist (e.g., a medical-education study using loci for endocrinology content, Qureshi et al. 2014, Advances in Physiology Education), but they were not verified here.
- **Meta-analysis:** a meta-analysis of the loci method (Twomey & Kroneisen 2021, Quarterly Journal of Experimental Psychology) exists, but its effect size was not verified this session.
- **Primary numbers:** the exact means and SDs in Dresler 2017 (e.g., 26.2 → 62.x words) could not be checked against the paper because the PMC fetch was blocked. Use "about 26–30 → more than double (~+35 words)".

---

## 4. Chunking and expertise, cognitive load theory, and desirable difficulties

### Takeaway
- **Experts and working memory:** experts beat working-memory limits by holding large, meaningful chunks and schemas in long-term memory.
- **Cognitive load theory:** dense text overloads novices. Reduce *extraneous* load, manage *intrinsic* load (element interactivity) by building prior knowledge, and spend spare capacity on schema-building.
- **Expertise reversal:** guidance that helps novices can hurt experts.
- **Desirable difficulties:** spacing, testing, interleaving and generation feel harder and yield lower in-session performance but stronger long-term memory. Ease while studying is not evidence of learning.

### Cited Findings
- **Chunking:** chess masters' superiority in recalling briefly shown positions depends on meaningful chunks and disappears for random boards. — [Chase & Simon 1973 †](https://doi.org/10.1016/0010-0285(73)90004-2)
- **Deliberate practice:** Ericsson's theory holds that expert performance results from prolonged, effortful practice designed to improve specific weaknesses with feedback. — [Ericsson, Krampe & Tesch-Römer 1993, Psychological Review †](https://doi.org/10.1037/0033-295X.100.3.363)
- **Limits of deliberate practice:** a meta-analysis found it explained about 12% of variance in performance overall: about 26% in games, 21% in music, 18% in sports, 4% in education and under 1% in professions. Practice matters, but it is far from the whole story. — [Macnamara, Hambrick & Oswald 2014, Psychological Science †](https://doi.org/10.1177/0956797614535810)
- **Cognitive load theory (CLT):**
  - Learning is limited by working memory when processing novel information.
  - Instruction should minimize extraneous load (poor presentation, split attention, redundancy).
  - The theory distinguishes productive load (intrinsic and germane) from wasteful (extraneous) load.
  - [Sweller 1988, Cognitive Science †](https://doi.org/10.1207/s15516709cog1202_4); [Sweller, van Merriënboer & Paas 2019, "Cognitive architecture and instructional design: 20 years later" †](https://doi.org/10.1007/s10648-019-09465-5). On the productive/wasteful distinction: [Kalyuga 2007](https://link.springer.com/article/10.1007%2Fs10648-007-9054-3)
- **Expertise reversal effect:**
  - "Instructional techniques that are highly effective with inexperienced learners can lose their effectiveness and even have negative consequences when used with more experienced learners."
  - It is explained by a mismatch between the learner's organized knowledge base and the guidance provided.
  - [Kalyuga 2007, Educational Psychology Review](https://link.springer.com/article/10.1007%2Fs10648-007-9054-3); [Kalyuga, Rikers & Paas 2012](https://link.springer.com/doi/10.1007/s10648-012-9195-x)
- **Desirable difficulties:**
  - Conditions that slow apparent learning, such as spacing, interleaving, varying conditions and testing, often enhance long-term retention and transfer.
  - Training that builds retrieval strength rapidly without appreciable storage strength "results in rapid loss of access … after training".
  - [Bjork & Bjork 2020 (PDF)](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2021/01/RABjorkELBjorkJARMAC2020ForPostingSingleSpaced.pdf); [Bjork 1999, "Assessing our own competence: heuristics and illusions" (PDF)](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Bjork_1999.pdf)
- **Illusions of competence:** high momentary retrieval strength (e.g., just after rereading) masks low storage strength, so learners and teachers mistake fluency for mastery. — [Bjork Lab research page](https://bjorklab.psych.ucla.edu/research/); secondary: [Structural Learning summary](https://www.structural-learning.com/post/storage-strength-retrieval-strength)

### Inferences
- **Reading dense material (CLT applied):**
  - **Reduce extraneous load:** read in a quiet, single-task environment, with the phone out of the room. Keep figures and their explanations together (avoid split attention by placing your notes next to the figure). Skip redundant re-explanations you already know.
  - **Manage intrinsic load:**
    1. If a chapter has many interacting elements (formulas, technical vocabulary), first build "chunks": learn the 10–20 key terms as flashcards *before* reading the chapter.
    2. Read an easier overview (encyclopedia entry, introductory lecture, summary) first.
    3. Then read the dense text.
  - **Use freed capacity productively:** self-explain and connect to prior knowledge.
- **Expertise reversal for readers.** As a novice, worked examples, summaries and guided questions help. As you gain expertise in the topic, drop the scaffolds and switch to harder generation (solve problems before reading the solution; predict the author's next argument).
- **Desirable difficulty must stay achievable.** If you can't retrieve almost anything, the gap was too long or the encoding too weak: restudy, then retest sooner. Expect target success rates of roughly 70–90% in reviews (consistent with FSRS's 0.9 default desired retention).

### Gaps
- **Germane load:** its status as a separate category has been revised in recent CLT writing (it is now often treated as a function of intrinsic load). The exact current position (Sweller et al. 2019) was not verified this session.
- **Deliberate practice in reading:** no direct evidence was found applying deliberate practice specifically to reading comprehension of books.

---

## 5. Note-taking systems for reading (Cornell, Zettelkasten, progressive summarization, "write the book in your own words"): evidence vs opinion

### Takeaway
No note-taking *system* has strong direct evidence. What the evidence supports is the *processing* that notes induce:
- Generative notes in your own words, written from memory and later used for self-testing, help.
- Verbatim copying and highlighting-style layering help little.
- Cornell notes are WEAK/mixed.
- Zettelkasten is OPINION/UNTESTED (case-study evidence from Luhmann). Its plausible active ingredients (writing permanent notes in your own words, linking to prior notes, elaboration) map onto MODERATE techniques.
- Progressive summarization (layered highlighting) is WEAK by extension of the highlighting evidence.

### Cited Findings
- **Zettelkasten:** "No controlled study" testing Zettelkasten against other systems was found. A review of Sönke Ahrens' *How to Take Smart Notes* notes the book "relies heavily on Luhmann's success as a case study, and the lack of broader empirical evidence raises questions". — [Review of Ahrens (Substack)](https://steventennies.substack.com/p/a-review-of-how-to-take-smart-notes)
- **Longhand vs laptop and the role of review:**
  - Lecture note-taking meta-analyses find that the medium (longhand vs laptop) has little influence on achievement, and that when notes are *reviewed*, the longhand advantage disappears.
  - The famous longhand advantage did not hold in a close replication: [Mueller & Oppenheimer 2014, Psychological Science †](https://doi.org/10.1177/0956797614524581); [Urry et al. 2021 replication, Psychological Science †](https://doi.org/10.1177/0956797620965541)
  - Summary of the meta-analytic picture: [WashU Center for Teaching and Learning](https://ctl.wustl.edu/learningcenter/?p=12091)
- **Structured formats and generative processing:** structured note formats differ in how much they support generative processing, and empirical findings on note-taking methods (including Cornell) remain mixed. A 2025 randomized trial in teacher candidates compared Cornell, parallel, digital and sentence notes. The mapping between this summary and the specific article was not verified. — [Frontiers in Psychology 2025](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1697151/full); [PMC article (not fetched)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12869716)
- **Highlighting and outlining:** learner highlighting gives modest memory gains and non-significant comprehension gains (relevant to progressive summarization). Instructor-provided outlines help more than self-generated ones in the 2023 meta-analysis. — [Ponce et al. 2022](https://link.springer.com/10.1007/s10648-021-09654-1); [Outlining meta-analysis 2023](https://ma.x-mol.com/paper/1657493595254771712)
- **Writing from memory beats studying with the text open:** retrieval-based writing (free recall) beat concept mapping done with the text available. — [Karpicke & Blunt 2011](https://pubmed.ncbi.nlm.nih.gov/21252317/)

### Inferences
- **Recommended evidence-aligned reading-notes protocol** (synthesizes Cornell's cue column, Zettelkasten's permanent notes and retrieval practice):
  1. **During reading:** at most minimal marks (a pencil tick or a page number) plus margin questions ("why?", "example?").
  2. **End of each section:** close the book and write a 3–6 sentence summary *from memory* in your own words. This makes it retrieval plus generation, not summarization from the text.
  3. **End of chapter (Cornell-style):** create a cue column of questions on the left and your from-memory answers on the right. The questions become flashcards. Check against the book and fix errors in a different color (error feedback).
  4. **Permanent notes (Zettelkasten-style, optional):** one idea per note, in your own words, with a link to one or two related notes or books and a personal application (self-reference). This is elaboration; grade it MODERATE by analogy, UNTESTED as a system.
  5. **Weekly:** use the cue questions for spaced self-testing; don't reread the notes passively.
- **"Write the book in your own words":** effective only if done mostly from memory (retrieval and generation). If done by paraphrasing with the book open, it approaches summarization (WEAK) and costs a lot of time.

### Gaps
- No randomized trial of Zettelkasten, progressive summarization (Tiago Forte) or "Building a Second Brain" was found. Claims about them are opinion.
- **Portuguese edition of Ahrens:** could not be confirmed; no Brazilian edition found in search.
- **2025 Cornell RCT:** its details (effect sizes, retention interval) were not retrievable.

---

## 6. Curiosity, prediction (pretesting / prequestions), emotion, relevance and self-reference

### Takeaway
- **Curiosity:** puts the brain in a dopamine-driven "learning state" that boosts hippocampal encoding, even for incidental information.
- **Pretesting:** guessing answers before reading reliably improves memory for the pretested content (g ≈ 0.54; larger when you actually generate a guess), with weaker benefits for non-pretested content.
- **Emotion and stress:** arousal enhances consolidation; stress right before retrieval impairs it.
- **Self-reference:** relating material to yourself is among the most effective encoding strategies.

### Cited Findings
- **Gruber, Gelman & Ranganath (2014), Neuron:**
  - When participants were highly curious about a trivia answer, they remembered both the answer *and unrelated faces shown during the waiting period* better. This held at immediate and one-day-delayed tests.
  - Midbrain (VTA/SN) and nucleus accumbens activity increased in high-curiosity states.
  - The incidental-memory benefit was predicted by anticipatory midbrain and hippocampal activity and their connectivity.
  - [Full text (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494); [Scientific American coverage](https://scientificamerican.com/article/curiosity-prepares-the-brain-for-better-learning/); [eScholarship record](https://escholarship.org/uc/item/2zd605r7)
- **PACE framework:** Gruber & Ranganath (2019) model curiosity as triggered by a *prediction error / information gap* (Prediction, Appraisal, Curiosity, Exploration), with dopaminergic modulation of hippocampal plasticity. — [Gruber & Ranganath 2019, TICS (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6891259)
- **Pan & Carpenter (2023) review of pre-instruction testing** (prequestions and pretests): they "can often improve learning", but the size of the benefit depends on procedure and on how learning is measured. — [Educational Psychology Review](https://link.springer.com/10.1007/s10648-023-09814-5)
- **St. Hilaire, Chan & Ahn (2024) meta-analysis of the prequestion effect** (preregistered):
  - **g = 0.54** for prequestioned content across 97 studies.
  - Larger when learners generated answers (g = 0.65) than when they only read the questions (g = 0.22).
  - The effect for non-prequestioned content is smaller; its value was cut off in the snippet.
  - [DOI](https://doi.org/10.3758/s13423-023-02353-8); [NSF PAR copy](https://par.nsf.gov/servlets/purl/10511812)
- **Richland, Kornell & Kao (2009):** unsuccessful retrieval attempts (pretest questions answered wrongly before reading a passage) enhanced later learning of that passage compared with extra study time. — [Journal of Experimental Psychology: Applied †](https://doi.org/10.1037/a0016496)
- **Dehaene's pillars:** active engagement and error feedback are two of the four. Learning is driven by prediction and the correction of prediction errors. — [É assim que aprendemos (Contexto)](https://minhabiblioteca.com.br/catalogo/livro/86316/-assim-que-aprendemos)
- **Self-reference effect:** Symons & Johnson's meta-analysis of 129 studies found that self-referent encoding produces better memory than semantic encoding and other-referent encoding. The effect was significant but variable across studies. — [Symons & Johnson 1997, Psychological Bulletin (DOI)](https://doi.org/10.1037/0033-2909.121.3.371); [Open-access PDF (CORE)](https://core.ac.uk/download/194456453.pdf)
- **Emotional arousal** enhances consolidation via the amygdala and stress hormones. — [McGaugh 2004 †](https://doi.org/10.1146/annurev.neuro.27.070203.144157)
- **Acute stress by phase (Shields et al. 2017):**
  - Meta-analysis of 113 studies, 6,216 participants.
  - Stress just before or during **retrieval impairs memory**, more so for emotional material.
  - Stress immediately before encoding can enhance memory, while stress onset more than 25 min before encoding impairs it.
  - Post-encoding stress can benefit memory.
  - Cortisol magnitude did not predict the effects.
  - [Shields et al. 2017, Psychological Bulletin (PDF)](https://hmlpubs.faculty.ucdavis.edu/wp-content/uploads/sites/214/2017/05/2017_Shields.pdf)

### Inferences
- **Before reading a chapter (2–5 min):**
  1. Read the headings, summary and end-of-chapter questions.
  2. Write 3–5 questions and *guess* the answers in writing. Generating a guess matters: g 0.65 vs 0.22 for only reading the questions.
  3. Note what you predict the author will argue.
  This creates information gaps (curiosity) and prediction errors that boost encoding.
- **Relevance:** for each chapter, write one line answering "where in my own life or work would I use this?" This draws on the self-reference effect and on goal relevance.
- **Emotion:** cannot be manufactured for every fact, but vivid stories, surprising facts and personal stakes in the book are worth anchoring on. Make cards about the surprising claims.
- **Stress:** avoid cramming under pressure. Prior retrieval practice makes memories more stress-resistant (Smith et al. 2016 †), which is another reason to practice recall before an important use.

### Gaps
- **Symons & Johnson effect size:** the overall effect (commonly cited as d ≈ 0.5 for self vs semantic) was not retrieved this session.
- **Non-prequestioned content:** the St. Hilaire et al. effect for content *not* prequestioned was not retrieved; in general it is small or near zero.
- **Curiosity interventions:** no evidence was found on whether deliberately inducing curiosity with self-written questions reproduces the dopaminergic effects in Gruber et al. (which used trivia).

---

## 7. Meta-learning: learning how to learn, metacognition and self-regulated learning

### Takeaway
Self-regulated learners plan (forethought), monitor (performance) and evaluate (self-reflection). The main obstacle is that our moment-to-moment feelings of learning are biased toward fluency:
- We overrate rereading and massing.
- We underrate testing and spacing.
- Immediate judgments of learning (JOLs) are inaccurate.

Popular frameworks (Oakley & Sejnowski's "Learning How to Learn", Scott Young's "Ultralearning") repackage the evidence-based techniques with useful motivational advice, but their distinctive constructs ("diffuse mode", the "ultralearning" principles) are expert opinion, not tested interventions.

### Cited Findings
- **Zimmerman's cyclical model of self-regulated learning:** three phases.
  1. **Forethought:** task analysis, goal setting, strategic planning, self-efficacy and intrinsic interest.
  2. **Performance:** self-control strategies and self-observation (monitoring).
  3. **Self-reflection:** self-evaluation, causal attribution and adaptive reactions.
  [Zimmerman 2002, "Becoming a self-regulated learner", Theory Into Practice †](https://doi.org/10.1207/s15430421tip4102_2)
- **Fluency illusion with spacing:** most learners believed massed study had been as good or better, even though spaced study produced better induction. — [Kornell & Bjork 2008 †](https://doi.org/10.1111/j.1467-9280.2008.02127.x)
- **Strategy choice:** students overwhelmingly report rereading as a strategy and rarely choose self-testing as a learning (rather than diagnostic) tool. — [Karpicke, Butler & Roediger 2009 †](https://doi.org/10.1080/09658210802647009)
- **Delayed-JOL effect:** judgments of learning made after a delay, by trying to retrieve the item from a cue alone, are much more accurate than immediate JOLs. — [Nelson & Dunlosky 1991, Psychological Science †](https://doi.org/10.1111/j.1467-9280.1991.tb00151.x)
- **Bjork on illusions of competence:** learners' judgments of their own competence rely on heuristics such as fluency, which mislead them about storage strength. — [Bjork 1999 (PDF)](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Bjork_1999.pdf)
- **Dunning–Kruger:**
  - Original finding: low performers overestimated their percentile rank. — [Kruger & Dunning 1999, JPSP †](https://doi.org/10.1037/0022-3514.77.6.1121)
  - Critique: much of the classic pattern is a statistical artefact (regression to the mean and the better-than-average effect). — [Gignac & Zajenkowski 2020, Intelligence †](https://doi.org/10.1016/j.intell.2020.101449)
  - Grade: the popular "Mount Stupid" curve is MYTH-adjacent. Miscalibration itself is real.
- **Oakley & Sejnowski, "Learning How to Learn":**
  - One of the most-enrolled MOOCs (Coursera, UC San Diego).
  - Covers focused vs diffuse modes of thinking, chunking, procrastination and the Pomodoro technique, illusions of competence, recall, spacing and sleep.
  - "Diffuse mode" is a heuristic metaphor, loosely related to incubation and default-network research, not a measured brain state.
  - [Coursera course page †](https://www.coursera.org/learn/learning-how-to-learn)
- **Incubation:** stepping away from a problem (incubation) has a positive effect on problem solving, largest for divergent (creative) tasks. This is the nearest empirical analogue to "diffuse mode". — [Sio & Ormerod 2009, Psychological Bulletin †](https://doi.org/10.1037/a0014212)
- **Scott Young, *Ultralearning* (2019):**
  - Nine principles: metalearning, focus, directness, drill, retrieval, feedback, retention, intuition, experimentation.
  - The author reports learning four languages in a year and covering MIT's computer-science curriculum in a year (self-reported case studies).
  - Portuguese edition: *Ultra-aprendizado* (HarperCollins Brasil, 2020; translated by Lucas Bandeira; 304 pp.; ISBN 9786555110050).
  - [TSE library catalog record](https://bibliotecadigital.tse.jus.br/bitstreams/442a57a7-e60b-4271-9586-7f8956c834b6/download); [Blinkist PT summary](https://www.blinkist.com/pt/books/ultra-aprendizado-pt); [Shortform PT summary](https://www.shortform.com/pt-br/summary/ultralearning-summary-scott-young)
- **Pomodoro technique: evidence (WEAK–MODERATE).**
  - **Biwer et al. (2023), BJEP:** Pomodoro-style breaks (24 min work / 6 min break) and shorter fixed breaks (12/3), compared with self-regulated breaks. Self-regulated breakers reported more fatigue and distraction and less concentration and motivation. There was no difference in effort or task completion. — [PubMed record](https://pubmed.ncbi.nlm.nih.gov/36859717/)
  - **2025 follow-up:** Pomodoro breaks produced faster rises in fatigue and drops in motivation than self-regulated breaks, with no difference in task completion or flow. — [Behavioral Sciences (MDPI) 2025](https://www.mdpi.com/2076-328X/15/7/861); [PMC copy](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12292963/)
  - **2025 scoping review:** three RCTs (n = 87) reported about 20% lower fatigue and modest gains in distractibility and motivation with structured intervals. The snippet was partly garbled. — [BMC Medical Education 2025](https://link.springer.com/article/10.1186/s12909-025-08001-0)
  - **Overall:** "research evidence for the pomodoro technique is not that strong". — [TES](https://www.tes.com/magazine/teaching-learning/general/what-is-the-pomodoro-technique)
- **Learning a skill vs studying for a test:** Make It Stick summarizes retrieval, spacing, interleaving, elaboration, generation, reflection and calibration for lay readers. Portuguese title: *Fixe o conhecimento: a ciência da aprendizagem bem-sucedida* (313 pp.). — [Goodreads PT edition](https://www.goodreads.com/user_status/book/41433201); [WashU CIRCLE on the book](https://circle.wustl.edu/?p=315)

### Inferences
- **Meta-learning protocol for a reader (Zimmerman's cycle applied to a book):**
  - **Forethought (5 min per book or chapter):**
    1. Why am I reading this, and what should I be able to *do* afterward (directness)?
    2. Map the book: skim the table of contents, find the 5–10 core concepts, look up 1–2 reviews or summaries. This is Young's "metalearning map".
    3. Choose techniques: prequestions, recall, cards and a review schedule.
  - **Performance:**
    1. Read in timed blocks.
    2. After each section, run a free-recall check *before* judging understanding (avoids the fluency illusion).
    3. Mark "can't explain" spots.
  - **Self-reflection:**
    1. Use delayed self-tests, a day or more later, as the honest JOL.
    2. Attribute failures to strategy rather than ability.
    3. Adapt: shorter gaps, more elaboration, an easier prerequisite text.
- **Calibration rule:** never judge "I know this" while the page is open or right after reading. Judge only from a blank-page recall attempt a day later. This operationalizes the delayed-JOL effect.
- **Diffuse mode, practically:** after a stuck point, take a walk or shower or sleep on it, then retry recall. This is consistent with the incubation and sleep-consolidation evidence. The "two modes" framing itself is metaphorical.

### Gaps
- **Oakley's books in Portuguese:** editions of *A Mind for Numbers* and *Learning How to Learn* (believed published in Brazil as *Aprendendo a aprender*) could not be confirmed this session.
- **Make It Stick publisher:** the Brazilian publisher of *Fixe o conhecimento* is believed to be Penso (Grupo A), but this is not confirmed.
- **Dunning–Kruger critique:** the 2020–2022 critiques were not fetched (search budget). The grade relies on bibliographic knowledge.
- **Programs:** no RCT was found of Oakley's MOOC or of "ultralearning" as programs.

---

## 8. Physiological factors: sleep, exercise and BDNF, stress, caffeine, hydration, nutrition

### Takeaway
- **Sleep:** the biggest physiological lever, STRONG.
- **Exercise:** acute exercise *after* learning (consolidation window) gives small-to-moderate benefits; one widely cited study found the benefit when exercise was done 4 h after learning. MODERATE.
- **Stress:** right before retrieval it impairs memory, STRONG.
- **Caffeine:** post-study caffeine for consolidation is WEAK/contested; its alertness effects are real.
- **Hydration:** dehydration above about 2% of body mass impairs attention, MODERATE †.
- **Supplements:** avoid hype; no strong evidence was collected.

### Cited Findings
- **Sleep and consolidation:** sleep after learning consolidates declarative memory via hippocampal replay during slow-wave sleep, and sleep deprivation impairs subsequent encoding. — [Diekelmann & Born 2010 †](https://doi.org/10.1038/nrn2762); [Rasch & Born 2013 †](https://doi.org/10.1152/physrev.00032.2012)
- **The 24-hour bump:** the forgetting-curve replication's "jump upwards starting at the 24 hour data point" is consistent with sleep consolidation. — [Murre & Dros 2015](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644)
- **Wakeful rest:** a brief period (about 10 min) of quiet, eyes-closed rest right after learning improved memory a week later compared with doing a distractor task. — [Dewar et al. 2012, Psychological Science †](https://doi.org/10.1177/0956797612441220)
- **van Dongen et al. (2016), Current Biology:**
  - 72 participants learned 90 picture–location associations.
  - 35 min of interval cycling at up to 80% of maximum heart rate, done **4 h after learning**, improved cued recall at 48 h compared with no exercise. Immediate exercise did not.
  - It also produced more consistent hippocampal activity patterns at retrieval.
  - This is a single study; the optimal delay is unknown.
  - [PubMed record](https://pubmed.ncbi.nlm.nih.gov/27321998/); [Harvard Health summary](https://www.health.harvard.edu/improving-memory/need-to-remember-something-exercise-four-hours-later)
- **Loprinzi et al. (2019) meta-analysis of exercise timing** (25 articles):
  - Before encoding: d = 0.11, not significant.
  - During encoding: d = −0.12.
  - Early consolidation: d = 0.47.
  - Late consolidation: d = 1.05, with a wide CI.
  - [Loprinzi et al. 2019 (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6523402/)
- **Other timing reviews:**
  - Roig et al. (2013): larger effects for exercise after encoding than before.
  - Qazi et al. (2024): 42 experiments; post-encoding exercise d = 0.33; during encoding d = −0.04.
  - [Loprinzi, Roig et al. 2021 review (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8584999/); [Qazi et al. 2024, Frontiers in Cognition](https://www.frontiersin.org/articles/10.3389/fcogn.2024.1367569)
- **BDNF:** acute exercise increases peripheral BDNF, with larger increases after regular training. BDNF is one proposed mediator of exercise's memory benefits. — [Szuhany, Bugatti & Otto 2015 meta-analysis, Journal of Psychiatric Research †](https://doi.org/10.1016/j.jpsychires.2014.10.003)
- **Stress (Shields et al. 2017):** stress before or during retrieval impairs memory, and stress more than 25 min before encoding impairs encoding. — [Shields et al. 2017 (PDF)](https://hmlpubs.faculty.ucdavis.edu/wp-content/uploads/sites/214/2017/05/2017_Shields.pdf)
- **Yerkes–Dodson:** the inverted-U "law" is often overgeneralized; the original 1908 data concerned mice and discrimination difficulty. — [Teigen 1994, Theory & Psychology †](https://doi.org/10.1177/0959354394044004)
- **Borota et al. (2014), Nature Neuroscience:**
  - 200 mg caffeine taken *after* studying images improved discrimination of similar lures (pattern separation) 24 h later.
  - Inverted-U dose response; the effect was attributed to consolidation, not retrieval.
  - [Nature Neuroscience](https://www.nature.com/articles/nn.3623); [JHU Hub](https://hub.jhu.edu/2014/01/12/caffeine-enhances-memory/)
- **Caffeine follow-ups:** Aust & Stahl (2020, *Memory*) concluded the effect is "at best small", and a 2019 Tufts replication found no effect. — [Tufts dissertation (Perry 2019)](https://dl.tufts.edu/concern/pdfs/bn999m46q); Aust & Stahl was reported in search summaries (not fetched).
- **Hydration:** a meta-analysis found that dehydration above about 2% body-mass loss impairs attention, executive function and motor coordination. — [Wittbrodt & Millard-Stafford 2018, Medicine & Science in Sports & Exercise †](https://doi.org/10.1249/MSS.0000000000001682)

### Inferences
- **Reader's physiological rules:**
  1. Read and do the recall session, then sleep on it. Do the first review the next day.
  2. Avoid studying while sleep-deprived; encoding suffers.
  3. After an important study session, take about 10 minutes of quiet rest without a phone.
  4. Do moderate-to-vigorous exercise in the hours after studying (e.g., study in the morning, exercise in the afternoon). It is cheap, healthy and has small-to-moderate supporting evidence.
  5. Don't exercise intensely *while* reading.
  6. Caffeine: use it for alertness if you already drink it. Don't count on a post-study dose as a memory enhancer.
  7. Keep water at hand.
  8. Reduce acute stress before tests or presentations; prior retrieval practice protects against stress.

### Gaps
- **Nutrition:** no nutrition evidence was collected (glucose, omega-3, breakfast). Supplement claims (ginkgo, "nootropics") were deliberately not researched; treat them as unproven.
- **Ultradian rhythm:** the claim that waking attention follows a 90-minute "basic rest–activity cycle" (Kleitman) was not verified; no supporting source was found this session. Treat as UNSUPPORTED.
- **Exercise timing in readers:** the 4-hour timing has not been independently replicated in the sources found.

---

## 9. Concrete parameters for a reader: session length, breaks, flashcards per day, spacing schedule, converting a chapter into retrieval questions

### Takeaway
The evidence supports principles more than exact numbers:
- Space reviews, with the gap roughly 20–40% of the retention horizon for short horizons and 5–10% for horizons of about a year.
- Retrieve rather than reread.
- Aim for about 85–90% success in reviews.
- Keep sessions to blocks you can sustain with scheduled short breaks.

The schedule below is an evidence-informed default, not a proven optimum.

### Cited Findings
- **Optimal gap as a fraction of the retention interval** shrinks from about 20–40% for a 1-week retention interval to about 5–10% for a 1-year interval. — [Cepeda et al. 2008](https://pubmed.ncbi.nlm.nih.gov/19076480/); [USF record](https://digitalcommons.usf.edu/psy_facpub/1766/)
- **Spaced vs massed retrieval:** g = 0.74. — [Latimier et al. 2021](https://link.springer.com/10.1007/s10648-020-09572-8)
- **Desired retention:** 0.90 is the recommended starting point; higher values sharply increase workload. FSRS needs fewer reviews than SM-2 for the same retention. — [FSRS4Anki wiki](https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention); [Anki FAQ](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)
- **Anki defaults:** 20 new cards/day and a 200 reviews/day cap. — [Anki manual: deck options †](https://docs.ankiweb.net/deck-options.html)
- **Card-writing rules:** minimum information principle (one fact per card), understand before memorizing, use cloze deletions, avoid sets and enumerations. — [Wozniak, "Effective learning: Twenty rules of formulating knowledge" (SuperMemo) †](https://www.supermemo.com/en/blog/twenty-rules-of-formulating-knowledge)
- **Session length and breaks:**
  - Scheduled breaks (24/6 or 12/3) gave better mood, concentration and motivation than self-regulated breaks, without differences in task completion. — [Biwer et al. 2023](https://pubmed.ncbi.nlm.nih.gov/36859717/)
  - Results with Pomodoro breaks were mixed in 2025. — [Behavioral Sciences 2025](https://www.mdpi.com/2076-328X/15/7/861)
  - The 10–15 min attention limit is unsupported. — [Bradbury 2016](https://pubmed.ncbi.nlm.nih.gov/28145268/)
  - In lectures, attention lapses become more frequent over time (about every two minutes by the end of one observed lecture). — [Bradbury 2016 PDF via EPALE](https://epale.ec.europa.eu/sites/default/files/advan.00109.2016.pdf)
- **Prequestions:** writing guesses beats only reading the questions (g = 0.65 vs 0.22). — [St. Hilaire et al. 2024](https://doi.org/10.3758/s13423-023-02353-8)
- **Free recall of a text** is an effective retrieval format that also improves inference answers. — [Karpicke & Blunt 2011](https://pubmed.ncbi.nlm.nih.gov/21252317/)

### Inferences
**Default protocol (inferred from the findings above):**

1. **Session structure** for one chapter or 20–40 pages:
   - **Pre-read, 3–5 min:** skim headings, figures and the summary. Write 3–5 questions with written *guesses* (pretesting).
   - **Read in blocks of 25–50 min:** choose the block length you can sustain, then take a 5–10 min break away from screens. Scheduled breaks beat ad hoc ones for mood and focus. No evidence supports a strict 25 min.
   - **End of each section, 1–3 min:** look away from the book and recall the main points (silently, aloud or in a few lines). Fix gaps immediately (error feedback).
   - **End of chapter, 10–15 min:**
     - Close the book and write a full free-recall "brain dump".
     - Draw a concept sketch from memory.
     - Then check against the text and correct in a different color.
     - Write 5–15 retrieval questions (see step 2).
     - Write one sentence: "How does this apply to me?"
   - **Optional:** about 10 min of quiet rest afterward, and exercise later in the day.
2. **Converting a chapter into retrieval questions** (aim for 5–15 per chapter, depending on density):
   - **Main idea:** "What is the central claim of chapter X, and what are the 3 supporting arguments?"
   - **Why/how (elaborative interrogation):** "Why does the author say A causes B? What mechanism?"
   - **Concepts:** "Define [term] in your own words and give an example not in the book."
   - **Comparison (interleaving across chapters):** "How does idea X (ch. 3) differ from idea Y (ch. 7)?"
   - **Application / transfer:** "How would you use X to solve [real situation]?"
   - **Prediction / reversal:** "What would happen if X were false?"
   - **Cloze cards** for key facts, names, numbers and definitions (one fact per card).
   - **Avoid:** yes/no questions, cards copying whole paragraphs, and lists of more than 3–4 items. Convert lists to cloze or to a memory-palace route.
3. **Spacing schedule** (for retaining a book's key ideas for one year or more):
   - **Day 0:** read plus recall (above).
   - **Day 1:** answer the chapter questions from memory, about 5–10 min.
   - **Day 3–4:** second retrieval round.
   - **Day 7–10:** third round, mixed with questions from other chapters (interleaving).
   - **Day 21–30:** fourth round. For a 1-year horizon, Cepeda's 5–10% ratio implies an optimal first-to-review gap of about 18–36 days. For a test in one week, use gaps of about 1–3 days.
   - **Then:** let FSRS (Anki) schedule at desired retention 0.85–0.90.
   - **Rule:** if a review fails, restudy the source passage briefly and shorten the next gap. If it's too easy, lengthen it.
4. **Daily flashcard load** (inferred heuristics, not tested in trials):
   - For a reader doing 1–2 books per month: about 5–20 new cards per day, which typically yields roughly 50–150 reviews per day once steady (about 10–20 min per day).
   - Keep the daily review time fixed (e.g., 15 min) and cut new cards if reviews pile up.
   - Prioritize conceptual "why/how" cards over trivia.
5. **Whole-book consolidation:**
   - After finishing, write a one-page summary of the book *from memory*, then check it.
   - Explain the book in 5 minutes to someone, or record yourself (learning by teaching, with the expectancy set *before* reading).
   - Build or refresh the book's memory-palace route (one station per chapter).

### Gaps
- **Card throughput:** no trial establishes an optimal number of new cards per day or the reviews-to-new-cards ratio. The "about 10× reviews" heuristic is community lore, unverified.
- **Session length and breaks:** no high-quality evidence fixes an optimal reading-session length or break length. The 25/5 Pomodoro is convention; studies used 24/6 and 12/3.
- **Expanding vs equal spacing:** whether expanding intervals (1-3-7-21) beat equal intervals for prose learning remains unresolved in the sources gathered. FSRS sidesteps this by estimating per-card memory stability.
- **Reading speed:** the effects of reading speed or "speed reading" on comprehension were outside scope and not researched.
