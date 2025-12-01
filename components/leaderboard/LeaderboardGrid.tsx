import { TopModelsByBenchmark } from '@/lib/types';
import { ModelCard } from './ModelCard';

interface LeaderboardGridProps {
  topModels: TopModelsByBenchmark;
}

export function LeaderboardGrid({ topModels }: LeaderboardGridProps) {
  const benchmarks: Array<keyof TopModelsByBenchmark> = [
    'Average',
    'IFEval',
    'BBH',
    'MATH Lvl 5',
    'GPQA',
    'MUSR',
    'MMLU-PRO',
  ];

  const hasAnyModels = benchmarks.some(
    (benchmark) => topModels[benchmark].length > 0
  );

  if (!hasAnyModels) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No models found</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {benchmarks.map((benchmark) => {
        const models = topModels[benchmark];
        if (models.length === 0) return null;

        return (
          <div key={benchmark} className="space-y-6">
            <div className="border-b border-border pb-3">
              <h2 className="text-2xl font-bold text-foreground">
                {benchmark}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Top {models.length} performing models
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {models.map((modelData, index) => (
                <ModelCard
                  key={`${modelData.model.fullname}-${benchmark}-${index}`}
                  bestModel={modelData}
                  rank={index + 1}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
