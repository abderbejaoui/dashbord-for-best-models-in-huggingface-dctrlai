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
    
    console.log('\n========================================');
    console.log('=== ALL RAW LEADERBOARD DATA ===');
    console.log('========================================\n');
    console.log(`Total models: ${models.length}\n`);
    console.log('Full data dump:');
    console.log(JSON.stringify(models, null, 2));
    console.log('\n========================================\n');
    
    topModels = calculateTopModels(models);
    
    console.log('\n========================================');
    console.log('=== TOP 10 MODELS PER BENCHMARK ===');
    console.log('========================================\n');
    
    Object.entries(topModels).forEach(([benchmark, modelsList]) => {
      console.log(`\n━━━ ${benchmark} ━━━`);
      modelsList.forEach((item: BestModel, index: number) => {
        console.log(`${index + 1}. ${item.model.fullname}`);
        console.log(`   Score: ${item.benchmark.score.toFixed(4)}`);
        console.log(`   Raw Score: ${item.benchmark.rawScore.toFixed(6)}`);
        console.log(`   Params: ${item.model['#Params (B)']}B`);
        console.log(`   Architecture: ${item.model.Architecture}`);
        console.log('');
      });
    });
    
    console.log('\n========================================\n');
    
  } catch (error) {
    console.error('Failed to fetch leaderboard data:', error);
  }

  return (
    <main>
      <LeaderboardSection initialModels={models} initialTopModels={topModels} />
    </main>
  );
}
