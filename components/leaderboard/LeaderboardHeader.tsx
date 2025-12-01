import { Award } from 'lucide-react';

export function LeaderboardHeader() {
  return (
    <div className="text-center space-y-4 mb-12">
      <div className="flex justify-center">
        <div className="rounded-full bg-primary/10 p-4">
          <Award className="h-12 w-12 text-primary" />
        </div>
      </div>
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">
          Top AI Models Leaderboard
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover the top 10 performing models for each benchmark on Hugging
          Face&apos;s Open LLM Leaderboard
        </p>
      </div>
      <div className="flex justify-center gap-2 text-sm text-muted-foreground">
        <span className="px-3 py-1 rounded-full bg-muted">Live Data</span>
      </div>
    </div>
  );
}
