// Projects listed under the work grid. `cs` opens a case study.
export const projects = [
  {
    name: 'Financial Prediction from Market Mood',
    tags: ['Python', 'XGBoost', 'FinBERT', 'VADER', 'SHAP', 'FastAPI', 'Plotly'].map((t) => ({ t })),
    desc: 'Predicting the S&P 500’s next-day open from the mood of 53,000+ financial news headlines.',
    tint: '#2C2D31',
    ink: '#FFFFFF',
    img: '/media/0bb319f4bdb9.webp',
    cs: 'mm',
  },
  {
    name: 'Steerability Challenge',
    tags: ['Claude Code', 'Google AI Studio', 'Gemma 4 31B', 'LLM evaluation', 'Prompt engineering'].map((t) => ({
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
