import { LeaderboardEntry } from '../types';

const LEADERBOARD_KEY = 'chemQuestLeaderboard';
const MAX_LEADERBOARD_ENTRIES = 10;

export const getLeaderboard = (): LeaderboardEntry[] => {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY);
    if (!data) {
      return [];
    }
    const leaderboard = JSON.parse(data) as LeaderboardEntry[];
    // Ensure data is sorted
    return leaderboard.sort((a, b) => b.score - a.score);
  } catch (error) {
    console.error('Failed to retrieve leaderboard:', error);
    return [];
  }
};

const saveLeaderboard = (leaderboard: LeaderboardEntry[]): void => {
  try {
    const data = JSON.stringify(leaderboard);
    localStorage.setItem(LEADERBOARD_KEY, data);
  } catch (error) {
    console.error('Failed to save leaderboard:', error);
  }
};

export const addScore = (name: string, score: number): void => {
  if (!name.trim()) return;

  const leaderboard = getLeaderboard();
  const newEntry: LeaderboardEntry = { name, score };
  
  leaderboard.push(newEntry);
  
  const sortedLeaderboard = leaderboard.sort((a, b) => b.score - a.score);
  
  const topScores = sortedLeaderboard.slice(0, MAX_LEADERBOARD_ENTRIES);
  
  saveLeaderboard(topScores);
};