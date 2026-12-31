// Projects listed under the work grid. `cs` opens a case study; `href` links out instead.
export const projects = [
  {
    name: 'Singapore Flat Price Predictor',
    tags: ['Python', 'LightGBM', 'SHAP', 'FastAPI', 'Vercel'].map((t) => ({ t })),
    desc: 'A website that estimates what any HDB resale flat is worth, explains why and shows where the price could go next. The model was trained on 247,000 recent sales and is off by 3.55% on average.',
    tint: '#FFFFFF',
    ink: '#1C1C21',
    img: '/media/hdb-thumb.webp',
    cs: 'hdb',
  },
  {
    name: 'Does the Judge Decide Who Over-Refuses?',
    tags: ['Python', 'Hugging Face', 'WildGuard', 'Mistral-7B', 'Bootstrap CIs'].map((t) => ({ t })),
    desc: 'Testing whether the choice of automatic judge changes how often a model seems to refuse safe prompts. On the same answers, Gemma’s refusal rate was 3.2% under one judge and 12.7% under another.',
    tint: '#FFFFFF',
    ink: '#1C1C21',
    img: '/media/overrefusal-thumb.webp',
    cs: 'or',
  },
  {
    name: 'Financial Prediction from Market Mood',
    tags: ['Python', 'XGBoost', 'FinBERT', 'VADER', 'SHAP', 'FastAPI'].map((t) => ({ t })),
    desc: 'Predicting the S&P 500’s next-day open from the mood of 53,000+ financial news headlines.',
    tint: '#2C2D31',
    ink: '#FFFFFF',
    img: '/media/0bb319f4bdb9.webp',
    cs: 'mm',
  },
];

// Taken off the project list on 2026-12-30. Move an entry back into `projects` to show it again.
// The Steerability case study (SteerabilityCaseStudy.jsx) is still in the code, so its `cs: 'st'` works if restored.
export const archivedProjects = [
  {
    name: 'Steerability Challenge',
    tags: ['Claude Code', 'Google AI Studio', 'Gemma 4 31B', 'LLM evaluation'].map((t) => ({
      t,
    })),
    desc: 'Making open AI models more honest under pressure, for a NeurIPS 2026 competition.',
    tint: '#F2DCD2',
    ink: '#8A4630',
    img: '/media/steerability-thumb.webp',
    cs: 'st',
  },
  {
    name: 'Uber Eats',
    tags: [],
    desc: 'Reimagining campus dining on Uber Eats',
    tint: '#1F2A2A',
    ink: '#FFFFFF',
    img: '/media/15ae851da1a4.webp',
  },
];
