import { LeaderboardModel } from './types';

const API_URL =
  'https://open-llm-leaderboard-open-llm-leaderboard.hf.space/api/leaderboard';

export async function fetchLeaderboardData(): Promise<LeaderboardModel[]> {
  try {
    const response = await fetch(API_URL, {
      cache: 'no-store', // Disable caching due to large response size (9MB+)
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch leaderboard data: ${response.status}`);
    }

    const data: LeaderboardModel[] = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching leaderboard data:', error);
    throw error;
  }
}
