'use client';

import { useEffect } from 'react';
import { LeaderboardModel, TopModelsByBenchmark } from '@/lib/types';
import { useLeaderboardStore } from '@/state/useLeaderboardStore';
import { LeaderboardHeader } from '@/components/leaderboard/LeaderboardHeader';
import { LeaderboardGrid } from '@/components/leaderboard/LeaderboardGrid';
import { Loader2, AlertCircle } from 'lucide-react';

interface LeaderboardSectionProps {
  initialModels: LeaderboardModel[];
  initialTopModels: TopModelsByBenchmark;
}

export function LeaderboardSection({
  initialModels,
  initialTopModels,
}: LeaderboardSectionProps) {
  const { models, topModels, isLoading, error, setModels, calculateTopModels } =
    useLeaderboardStore();

  useEffect(() => {
    // Initialize store with server-fetched data
    if (initialModels.length > 0 && models.length === 0) {
      setModels(initialModels);
      calculateTopModels();
    }
  }, [initialModels, models.length, setModels, calculateTopModels]);

  // Use initial data if store is empty, otherwise use store data
  const displayTopModels =
    models.length > 0 ? topModels : initialTopModels;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
          <h2 className="text-xl font-semibold text-foreground">
            Error Loading Data
          </h2>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading leaderboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <LeaderboardHeader />
        <LeaderboardGrid topModels={displayTopModels} />
      </div>
    </div>
  );
}
