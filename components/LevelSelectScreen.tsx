import React from 'react';
import { TOTAL_LEVELS, TOTAL_QUESTIONS } from '../constants';
import { getLevelTitle } from '../services/questionGenerator';

interface LevelSelectScreenProps {
  unlockedLevels: number;
  levelScores: { [level: number]: number };
  onStartLevel: (level: number) => void;
}

const LockIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${filled ? 'text-yellow-400' : 'text-slate-600'}`} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({ unlockedLevels, levelScores, onStartLevel }) => {
  return (
    <div className="p-6 md:p-8">
      <h1 className="text-3xl font-bold text-center text-cyan-400 mb-8">Chọn Vòng Thi</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1).map((level) => {
          const isLocked = level > unlockedLevels;
          const score = levelScores[level];

          return (
            <div
              key={level}
              className={`rounded-2xl border-2 p-5 flex flex-col justify-between transition-all duration-300 shadow-lg
                ${isLocked 
                  ? 'bg-slate-800/60 border-slate-700' 
                  : 'bg-gradient-to-br from-slate-700/80 to-slate-800/70 border-slate-600 hover:border-cyan-500 hover:shadow-cyan-500/20'
                }`}
            >
              <div>
                  <h2 className={`text-xl font-bold ${isLocked ? 'text-slate-500' : 'text-cyan-400'}`}>{getLevelTitle(level).split(': ')[0]}</h2>
                  <p className={`text-sm mb-4 ${isLocked ? 'text-slate-600' : 'text-slate-300'}`}>
                      {getLevelTitle(level).split(': ')[1]}
                  </p>
              </div>

              {isLocked ? (
                <div className="flex flex-col items-center justify-center h-full py-4">
                  <LockIcon />
                  <p className="text-slate-500 mt-2 font-semibold">Đã khóa</p>
                </div>
              ) : (
                <div className="flex flex-col items-start">
                  <div className="text-sm font-semibold text-slate-400 mb-3">
                    {typeof score === 'number'
                      ? `Thành tích cao: ${score}/${TOTAL_QUESTIONS}`
                      : 'Chưa chơi'}
                  </div>
                  <button
                    onClick={() => onStartLevel(level)}
                    className="w-full px-6 py-2 bg-cyan-600 text-white font-bold rounded-full shadow-md hover:bg-cyan-500 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300"
                  >
                    Chơi
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelectScreen;