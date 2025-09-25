
import React from 'react';
import { TOTAL_QUESTIONS, PASS_THRESHOLD, TOTAL_LEVELS } from '../constants';
import Confetti from './Confetti';

interface LevelCompleteScreenProps {
  score: number;
  level: number;
  onNextLevel: () => void;
  onGoToMenu: () => void;
}

const LevelCompleteScreen: React.FC<LevelCompleteScreenProps> = ({ score, level, onNextLevel, onGoToMenu }) => {
  const passed = score >= PASS_THRESHOLD;

  return (
    <div className="relative overflow-hidden p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
      {passed && <Confetti />}

      <h2 className="text-3xl font-bold text-slate-200">Hoàn thành Vòng {level}!</h2>
      
      <div className={`my-4 rounded-full w-48 h-48 flex flex-col items-center justify-center border-4 shadow-lg 
        ${passed ? 'border-green-500 shadow-green-500/30' : 'border-red-500 shadow-red-500/30'}`}>
        <span className="text-5xl font-bold text-white">{score}</span>
        <span className="text-slate-400">trên</span>
        <span className="text-xl font-semibold text-slate-300">{TOTAL_QUESTIONS}</span>
      </div>

      <p className={`text-2xl font-bold mb-6 ${passed ? 'text-green-400' : 'text-red-400'}`}>
        {passed ? 'Chúc mừng! Bạn đã vượt qua.' : 'Rất tiếc! Cần cố gắng thêm.'}
      </p>
      
      <p className="text-slate-300 mb-8">
        {passed 
          ? `Bạn đã mở khóa vòng tiếp theo!` 
          : `Bạn cần đạt ít nhất ${PASS_THRESHOLD}/${TOTAL_QUESTIONS} điểm để qua vòng. Hãy thử lại nhé!`}
      </p>

      <div className="relative z-20 flex space-x-4">
        <button
            onClick={onGoToMenu}
            className="px-6 py-3 bg-slate-600 text-white font-bold rounded-full shadow-lg hover:bg-slate-500 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-slate-400"
        >
            Về Menu
        </button>
        {passed && (
            <button
                onClick={onNextLevel}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
                {level === TOTAL_LEVELS ? 'Hoàn thành' : 'Vòng Tiếp Theo'}
            </button>
        )}
      </div>
    </div>
  );
};

export default LevelCompleteScreen;