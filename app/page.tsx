import { fetchLeaderboardData } from '@/lib/api';
import { LeaderboardSection } from '@/sections/LeaderboardSection';
import { LeaderboardModel, TopModelsByBenchmark, BestModel } from '@/lib/types';

export const dynamic = 'force-dynamic';

function calculateTopModels(models: LeaderboardModel[]): TopModelsByBenchmark {
  const topModels: TopModelsByBenchmark = {
    IFEval: [],
    BBH: [],
    'MATH Lvl 5': [],
    GPQA: [],
    MUSR: [],
    'MMLU-PRO': [],
    Average: [],
  };

  if (models.length === 0) return topModels;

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
          benchmark === 'Average' ? model['Average ⬆️'] : model[benchmark];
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

    topModels[benchmark] = modelsWithScores;
  });

  return topModels;
}

export default async function Home() {
  let models: LeaderboardModel[] = [];
  let topModels: TopModelsByBenchmark = {
    IFEval: [],
    BBH: [],
    'MATH Lvl 5': [],
    GPQA: [],
    MUSR: [],
    'MMLU-PRO': [],
    Average: [],
  };

  try {
    models = await fetchLeaderboardData();
    topModels = calculateTopModels(models);
  } catch (error) {
    console.error('Failed to fetch leaderboard data:', error);
  }

  return (
    <main>
      <LeaderboardSection initialModels={models} initialTopModels={topModels} />
    </main>
  );
}
