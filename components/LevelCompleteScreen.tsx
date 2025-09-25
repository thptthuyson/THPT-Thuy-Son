import React from 'react';
import { QUESTIONS_PER_PART, PASS_THRESHOLD, TOTAL_LEVELS } from '../constants';
import Confetti from './Confetti';

interface LevelCompleteScreenProps {
  score: number;
  level: number;
  part: number;
  onAdvance: () => void;
  onGoToMenu: () => void;
}

const LevelCompleteScreen: React.FC<LevelCompleteScreenProps> = ({ score, level, part, onAdvance, onGoToMenu }) => {
  const passed = score >= PASS_THRESHOLD;

  const getAdvanceButtonText = () => {
    if (part === 1) {
      return 'Chơi Phần 2';
    }
    if (level === TOTAL_LEVELS) {
      return 'Hoàn thành';
    }
    return 'Về Menu Cửa Thi';
  };
  
  const getSuccessMessage = () => {
      if (part === 1) return `Bạn đã mở khóa Phần 2!`;
      if (level < TOTAL_LEVELS) return `Bạn đã mở khóa cửa tiếp theo!`;
      return `Bạn đã hoàn thành tất cả các cửa thi!`;
  }

  return (
    <div className="relative overflow-hidden p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
      {passed && <Confetti />}

      <h2 className="text-3xl font-bold text-slate-800">Hoàn thành Cửa {level} - Phần {part}!</h2>
      
      <div className={`my-4 rounded-full w-48 h-48 flex flex-col items-center justify-center border-4 shadow-lg 
        ${passed ? 'border-green-500 bg-green-50 shadow-green-500/30' : 'border-red-500 bg-red-50 shadow-red-500/30'}`}>
        <span className="text-5xl font-bold text-slate-800">{score}</span>
        <span className="text-slate-500">trên</span>
        <span className="text-xl font-semibold text-slate-700">{QUESTIONS_PER_PART}</span>
      </div>

      <p className={`text-2xl font-bold mb-6 ${passed ? 'text-green-600' : 'text-red-600'}`}>
        {passed ? 'Chúc mừng! Bạn đã vượt qua.' : 'Rất tiếc! Cần cố gắng thêm.'}
      </p>
      
      <p className="text-slate-600 mb-8">
        {passed 
          ? getSuccessMessage()
          : `Bạn cần đạt ít nhất ${PASS_THRESHOLD}/${QUESTIONS_PER_PART} điểm để qua phần này. Hãy thử lại nhé!`}
      </p>

      <div className="relative z-20 flex space-x-4">
        <button
            onClick={onGoToMenu}
            className="px-6 py-3 bg-transparent border-2 border-orange-500 text-orange-600 font-bold rounded-full shadow-sm hover:bg-orange-500 hover:text-white transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
            Về Menu
        </button>
        {passed && (
            <button
                onClick={onAdvance}
                className="px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/50 hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
                {getAdvanceButtonText()}
            </button>
        )}
      </div>
    </div>
  );
};

export default LevelCompleteScreen;