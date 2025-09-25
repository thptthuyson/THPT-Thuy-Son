import React from 'react';
import { LeaderboardEntry } from '../types';

interface LeaderboardScreenProps {
  leaderboard: LeaderboardEntry[];
  onBack: () => void;
}

const TrophyIcon: React.FC<{ rank: number }> = ({ rank }) => {
    const colors: { [key: number]: string } = {
        1: 'text-yellow-500',
        2: 'text-slate-400',
        3: 'text-orange-500',
    };
    if (rank > 3) return null;
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 mr-2 ${colors[rank]}`} viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.25 5.5h-1.5a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5zM2.75 5.5h1.5a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5zM10 2a3 3 0 00-3 3v1h6V5a3 3 0 00-3-3zM8.5 7v-.5A1.5 1.5 0 0110 5a1.5 1.5 0 011.5 1.5V7H13a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h1.5zM10 9a1 1 0 00-1 1v4a1 1 0 102 0v-4a1 1 0 00-1-1z" />
        </svg>
    );
};

const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ leaderboard, onBack }) => {
  return (
    <div className="p-6 md:p-8 min-h-[480px]">
      <h1 className="text-3xl font-bold text-center text-orange-800 mb-6">Bảng Xếp Hạng</h1>
      
      <div className="space-y-3 max-h-[320px] overflow-y-auto pr-2">
        {leaderboard.length > 0 ? (
          leaderboard.map((entry, index) => (
            <div
              key={index}
              className={`flex items-center p-3 rounded-lg border-2
                ${index === 0 ? 'bg-yellow-100/70 border-yellow-400 shadow-lg shadow-yellow-400/10' : ''}
                ${index === 1 ? 'bg-slate-200/70 border-slate-300' : ''}
                ${index === 2 ? 'bg-orange-100/70 border-orange-400' : ''}
                ${index > 2 ? 'bg-white/70 border-slate-200' : ''}
              `}
            >
              <span className="text-lg font-bold w-10 text-slate-500">{index + 1}</span>
              <div className="flex-grow flex items-center">
                <TrophyIcon rank={index + 1} />
                <span className="font-semibold text-slate-800 truncate">{entry.name}</span>
              </div>
              <span className="text-xl font-bold text-orange-600">{entry.score}</span>
            </div>
          ))
        ) : (
          <p className="text-center text-slate-500 mt-16">Chưa có ai trên bảng xếp hạng. Hãy là người đầu tiên!</p>
        )}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onBack}
          className="px-8 py-3 bg-transparent border-2 border-orange-500 text-orange-600 font-bold rounded-full shadow-sm hover:bg-orange-500 hover:text-white transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          Quay Lại
        </button>
      </div>
    </div>
  );
};

export default LeaderboardScreen;