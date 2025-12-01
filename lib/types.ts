export interface LeaderboardModel {
  eval_name: string;
  Precision: string;
  Type: string;
  T: string;
  'Weight type': string;
  Architecture: string;
  Model: string;
  fullname: string;
  'Model sha': string;
  'Average ⬆️': number;
  'Hub License': string;
  'Hub ❤️': number;
  '#Params (B)': number;
  'Available on the hub': boolean;
  MoE: boolean;
  Flagged: boolean;
  'Chat Template': boolean;
  'CO₂ cost (kg)': number;
  'IFEval Raw': number;
  IFEval: number;
  'BBH Raw': number;
  BBH: number;
  'MATH Lvl 5 Raw': number;
  'MATH Lvl 5': number;
  'GPQA Raw': number;
  GPQA: number;
  'MUSR Raw': number;
  MUSR: number;
  'MMLU-PRO Raw': number;
  'MMLU-PRO': number;
  Merged: boolean;
  'Official Providers': boolean;
  'Upload To Hub Date': string;
  'Submission Date': string;
  Generation: number;
  'Base Model': string;
}

export interface BenchmarkScore {
  benchmarkName: string;
  score: number;
  rawScore: number;
}

export interface BestModel {
  model: LeaderboardModel;
  benchmark: BenchmarkScore;
}

export interface TopModelsByBenchmark {
  IFEval: BestModel[];
  BBH: BestModel[];
  'MATH Lvl 5': BestModel[];
  GPQA: BestModel[];
  MUSR: BestModel[];
  'MMLU-PRO': BestModel[];
  Average: BestModel[];
}
