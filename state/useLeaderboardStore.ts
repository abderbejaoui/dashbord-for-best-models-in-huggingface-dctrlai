import { create } from 'zustand';
import { produce } from 'immer';
import { LeaderboardModel, TopModelsByBenchmark, BestModel } from '@/lib/types';

interface LeaderboardState {
  models: LeaderboardModel[];
  topModels: TopModelsByBenchmark;
  isLoading: boolean;
  error: string | null;
  setModels: (models: LeaderboardModel[]) => void;
  calculateTopModels: () => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useLeaderboardStore = create<LeaderboardState>((set) => ({
  models: [],
  topModels: {
    IFEval: [],
    BBH: [],
    'MATH Lvl 5': [],
    GPQA: [],
    MUSR: [],
    'MMLU-PRO': [],
    Average: [],
  },
  isLoading: false,
  error: null,

  setModels: (models: LeaderboardModel[]) =>
    set(
      produce((state: LeaderboardState) => {
        state.models = models;
      })
    ),

  calculateTopModels: () =>
    set(
      produce((state: LeaderboardState) => {
        const models = state.models;
        if (models.length === 0) return;

        const benchmarks: Array<keyof TopModelsByBenchmark> = [
          'IFEval',
          'BBH',
          'MATH Lvl 5',
          'GPQA',
          'MUSR',
          'MMLU-PRO',
          'Average',
        ];

        benchmarks.forEach((benchmark) => {
          const modelsWithScores: BestModel[] = models
            .map((model) => {
              const score =
                benchmark === 'Average'
                  ? model['Average ⬆️']
                  : model[benchmark];
              const rawScore =
                benchmark === 'Average'
                  ? model['Average ⬆️']
                  : (model[`${benchmark} Raw` as keyof LeaderboardModel] as number);

              return {
                model,
                benchmark: {
                  benchmarkName: benchmark,
                  score,
                  rawScore,
                },
              };
            })
            .sort((a, b) => b.benchmark.score - a.benchmark.score)
            .slice(0, 10);

          state.topModels[benchmark] = modelsWithScores;
        });
      })
    ),

  setLoading: (isLoading: boolean) =>
    set(
      produce((state: LeaderboardState) => {
        state.isLoading = isLoading;
      })
    ),

  setError: (error: string | null) =>
    set(
      produce((state: LeaderboardState) => {
        state.error = error;
      })
    ),
}));
