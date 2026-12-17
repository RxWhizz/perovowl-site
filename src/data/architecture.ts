export type Status = 'found' | 'dev' | 'plan';

export const statusLabel: Record<Status, string> = {
  found: 'Research foundation',
  dev: 'Active development',
  plan: 'Planned / future',
};

export interface Stage {
  id: string;
  title: string;
  phase: 'Knowledge' | 'Discovery' | 'Validation' | 'Experimentation';
  status: Status;
  agent: string;
  summary: string;
  points: string[];
  evidence?: string;
  modules?: string[];
}

// Grounded in the PEROVOWL repository (src/buho, src/dft_cspbi3, src/ml_surrogate).
// Anything not present in the codebase is marked 'plan'.
export const stages: Stage[] = [
  {
    id: 'knowledge',
    title: 'Scientific knowledge & materials databases',
    phase: 'Knowledge',
    status: 'plan',
    agent: 'Research agent',
    summary:
      'A retrieval layer that brings literature, experimental protocols and materials data into the loop as citable evidence.',
    points: [
      'Pluggable retrieval providers: web-scale search APIs, academic search engines, materials databases',
      'Evidence extraction with source attribution',
      'Today the workflow relies on curated tables (e.g. Shannon ionic radii) rather than automated retrieval',
    ],
  },
  {
    id: 'planning',
    title: 'Research planning & hypothesis generation',
    phase: 'Knowledge',
    status: 'plan',
    agent: 'Research agent',
    summary:
      'Turn retrieved evidence into explicit, testable hypotheses and a search space the discovery engine can act on.',
    points: [
      'Research-gap identification',
      'Hypotheses expressed as constraints and objectives, not free text',
      'Human review before a plan reaches compute',
    ],
  },
  {
    id: 'generation',
    title: 'Candidate generation',
    phase: 'Discovery',
    status: 'found',
    agent: 'Statistical agent',
    summary:
      'Pure and mixed ABX₃ compositions sampled per site, with fractions carried explicitly and seeded, reproducible batches.',
    points: [
      'Up to two A cations, two B metals and three halides per candidate',
      'Continuous or grid sampling of site fractions',
      'Persistent registry prevents re-sampling already seen compositions',
    ],
    evidence: 'E0 — generated composition',
    modules: ['src/buho/generator/'],
  },
  {
    id: 'screening',
    title: 'Physical screening & constraints',
    phase: 'Discovery',
    status: 'found',
    agent: 'Physical agent',
    summary:
      'Tier 0 of a three-tier cascade: microsecond-scale physical filters discard infeasible compositions before any model runs.',
    points: [
      'Goldschmidt tolerance factor (0.80–1.10) and octahedral factor (0.40–0.90)',
      'Charge neutrality and volume bounds',
      'Discarded candidates keep their drop tier and reason for auditability',
    ],
    modules: ['src/buho/filters/', 'src/buho/screening/cascade.py'],
  },
  {
    id: 'ml',
    title: 'ML predictions & uncertainty estimation',
    phase: 'Discovery',
    status: 'found',
    agent: 'Statistical agent',
    summary:
      'A compositional bandgap surrogate and pretrained graph-network potentials prioritise what deserves compute.',
    points: [
      'RandomForest + GradientBoosting ensemble with bootstrap dispersion',
      'MEGNet / M3GNet formation energies with model-disagreement tracking',
      'UCB-style acquisition rewards uncertain candidates, not only promising ones',
      'Dispersion is reported as dispersion — not as calibrated uncertainty',
    ],
    evidence: 'E1 — ML prediction',
    modules: ['src/ml_surrogate/', 'src/buho/scoring/'],
  },
  {
    id: 'dft',
    title: 'Physics-based computational validation',
    phase: 'Validation',
    status: 'found',
    agent: 'Physical agent',
    summary:
      'Survivors become explicit crystal structures; competing tilt phases are ranked with an interatomic potential before screening-level DFT.',
    points: [
      'Five octahedral-tilt distortions compete; space group identified with spglib',
      'Screening-profile DFT with GPAW (PBE, single-point) — deliberately cheap',
      'Energy-and-force labelling to fine-tune MACE from MACE-MP-0 (active development)',
    ],
    evidence: 'E2 structure · E3 exploratory DFT',
    modules: ['src/buho/structure/', 'src/buho/dft_jobs/', 'src/buho/phase2_force/'],
  },
  {
    id: 'characterization',
    title: 'Detailed characterization',
    phase: 'Validation',
    status: 'found',
    agent: 'Physical agent',
    summary:
      'A 26-step first-principles workflow characterises a single material in depth, developed against α-CsPbI₃.',
    points: [
      'Relaxation, SCF, band structure, DOS, spin–orbit coupling',
      'Meta-GGA (SCAN, r²SCAN) and hybrid HSE06',
      'Phonons, LO–TO splitting, effective masses, optical response',
      'Radiative efficiency bounds (Shockley–Queisser, SLME)',
    ],
    evidence: 'Towards E4 — reference DFT (benchmarking in progress)',
    modules: ['src/dft_cspbi3/'],
  },
  {
    id: 'exp-planning',
    title: 'Experimental planning',
    phase: 'Experimentation',
    status: 'plan',
    agent: 'Lab agent',
    summary:
      'Translate computationally supported candidates into synthesis and characterization protocols grounded in literature.',
    points: [
      'Protocol retrieval and adaptation',
      'Feasibility and safety review by a human scientist',
    ],
  },
  {
    id: 'automation',
    title: 'Laboratory automation & robotics',
    phase: 'Experimentation',
    status: 'plan',
    agent: 'Lab agent',
    summary:
      'Instrument and robotics integration so that selected experiments can be executed under human supervision.',
    points: [
      'Software-to-hardware interfaces for existing instruments',
      'Automated synthesis and characterization',
    ],
  },
  {
    id: 'feedback',
    title: 'Experimental feedback & continuous learning',
    phase: 'Experimentation',
    status: 'dev',
    agent: 'Statistical agent',
    summary:
      'Closing the loop. The computational active-learning cycle already retrains on its own DFT results; experimental data is the next feedback source.',
    points: [
      'Outlier-guarded ingestion of new results into the training set',
      'Each retrain publishes the model the next screening round uses',
      'Autonomous discovery protocol runs rounds without manual re-invocation',
    ],
    modules: ['src/buho/active_learning/', 'src/buho/discovery/'],
  },
];

export const agents = [
  {
    name: 'Statistical agent',
    status: 'found' as Status,
    role: 'Prioritises candidates: surrogates, ensemble dispersion, acquisition strategy, active learning.',
  },
  {
    name: 'Physical agent',
    status: 'found' as Status,
    role: 'Evaluates feasibility and properties with physically grounded methods: constraints, phase competition, DFT.',
  },
  {
    name: 'Research agent',
    status: 'plan' as Status,
    role: 'Retrieves and grounds scientific knowledge through modular retrieval providers.',
  },
  {
    name: 'Lab agent',
    status: 'plan' as Status,
    role: 'Plans and supervises physical experiments through instrument and robotics interfaces.',
  },
];
