import React, { useState } from 'react';
import { TOTAL_LEVELS, QUESTIONS_PER_PART, PASS_THRESHOLD } from '../constants';
import { getLevelTitle } from '../services/questionGenerator';

interface LevelSelectScreenProps {
  unlockedLevels: number;
  levelScores: { [level: number]: { [part: number]: number } };
  onStartLevelPart: (level: number, part: number) => void;
}

const LockIcon: React.FC<{className?: string}> = ({className = "h-5 w-5"}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const ChevronIcon: React.FC<{ expanded: boolean }> = ({ expanded }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

const partDescriptions: { [level: number]: { [part: number]: string } } = {
    1: { 1: 'Trắc nghiệm kiến thức cơ bản', 2: 'Tương tác: Xây dựng nguyên tử' },
    2: { 1: 'Câu hỏi Đúng/Sai về đồng vị', 2: 'Tương tác: Điền thông tin' },
    3: { 1: 'Trắc nghiệm cấu hình electron', 2: 'Trắc nghiệm nâng cao' },
    4: { 1: 'Trắc nghiệm về nhóm nguyên tố', 2: 'Trắc nghiệm nâng cao' },
    5: { 1: 'Kéo-thả nguyên tố vào chu kỳ', 2: 'Thử thách sắp xếp nâng cao' },
};


const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({ unlockedLevels, levelScores, onStartLevelPart }) => {
  const [expandedLevel, setExpandedLevel] = useState<number | null>(unlockedLevels);

  const handleLevelClick = (level: number) => {
    if (level > unlockedLevels) return;
    setExpandedLevel(current => (current === level ? null : level));
  };
  
  return (
    <div className="p-6 md:p-8">
      <h1 className="text-3xl font-bold text-center text-orange-800 mb-2">Chọn Cửa Thi</h1>
      <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
      
      <div className="space-y-4">
        {Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1).map((level) => {
          const isLocked = level > unlockedLevels;
          const isExpanded = expandedLevel === level;

          const part1Score = levelScores[level]?.[1];
          const part2Score = levelScores[level]?.[2];
          const part1Passed = typeof part1Score === 'number' && part1Score >= PASS_THRESHOLD;

          return (
            <div
              key={level}
              className={`rounded-xl border-2 p-5 transition-all duration-300 shadow-md
                ${isLocked 
                  ? 'bg-slate-200/50 border-slate-300' 
                  : 'bg-white/60'
                }
                ${isExpanded ? 'border-yellow-500 shadow-yellow-500/20' : 'border-yellow-400/50'}
              `}
            >
              <div onClick={() => handleLevelClick(level)} className={`flex justify-between items-center ${!isLocked ? 'cursor-pointer' : ''}`}>
                <div>
                  <h2 className={`text-xl font-bold ${isLocked ? 'text-slate-500' : 'text-orange-700'}`}>{getLevelTitle(level).split(': ')[0]}</h2>
                  <p className={`text-sm ${isLocked ? 'text-slate-500' : 'text-slate-600'}`}>
                      {getLevelTitle(level).split(': ')[1]}
                  </p>
                </div>
                {isLocked ? <LockIcon className="h-8 w-8 text-slate-400" /> : <ChevronIcon expanded={isExpanded} />}
              </div>

              {isExpanded && !isLocked && (
                <div className="mt-4 pt-4 border-t border-yellow-300/80 space-y-4 animate-fade-in-down">
                    {/* Part 1 */}
                    <div className="flex justify-between items-center gap-4">
                        <div>
                            <p className="font-bold text-slate-800">Phần 1</p>
                            <p className="text-sm text-slate-600">{partDescriptions[level][1]}</p>
                             <p className="text-xs text-orange-600 mt-1">
                                {typeof part1Score === 'number' ? `Cao nhất: ${part1Score}/${QUESTIONS_PER_PART}` : 'Chưa chơi'}
                            </p>
                        </div>
                        <button 
                            onClick={(e) => { e.stopPropagation(); onStartLevelPart(level, 1); }}
                            className="flex-shrink-0 px-6 py-2 bg-orange-500 text-white font-bold rounded-full shadow-md hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
                        >
                            Chơi
                        </button>
                    </div>

                    {/* Part 2 */}
                    <div className="flex justify-between items-center gap-4">
                        <div>
                            <p className={`font-bold ${part1Passed ? 'text-slate-800' : 'text-slate-500'}`}>Phần 2</p>
                            <p className={`text-sm ${part1Passed ? 'text-slate-600' : 'text-slate-500'}`}>{partDescriptions[level][2]}</p>
                            <p className={`text-xs mt-1 ${part1Passed ? 'text-orange-600' : 'text-slate-500'}`}>
                                {typeof part2Score === 'number' ? `Cao nhất: ${part2Score}/${QUESTIONS_PER_PART}` : 'Chưa chơi'}
                            </p>
                        </div>
                        <button 
                            onClick={(e) => { e.stopPropagation(); onStartLevelPart(level, 2); }}
                            disabled={!part1Passed}
                            className="flex-shrink-0 px-6 py-2 font-bold rounded-full shadow-md transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 disabled:transform-none disabled:cursor-not-allowed disabled:opacity-50
                                ${part1Passed 
                                  ? 'bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-300' 
                                  : 'bg-slate-200 text-slate-400'
                                }
                            "
                        >
                            {part1Passed ? 'Chơi' : <LockIcon />}
                        </button>
                    </div>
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