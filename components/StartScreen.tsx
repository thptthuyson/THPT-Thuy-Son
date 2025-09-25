import React from 'react';
import { schoolLogo } from '../constants';

interface StartScreenProps {
  onNewGame: () => void;
  onShowLeaderboard: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onNewGame, onShowLeaderboard }) => {
  return (
    <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
       <img src={schoolLogo} alt="Thuy Son High School Logo" className="h-28 w-28 mb-4" />
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500 mt-4">
        ChemQuest
      </h1>
      <p className="text-lg text-slate-300 mt-2 mb-8 max-w-md">
        Chào mừng đến với Thử Thách Nguyên Tố! Hãy chinh phục 5 vòng thi để trở thành một chuyên gia hóa học.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onNewGame}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300"
        >
          Chơi Mới
        </button>
        <button
          onClick={onShowLeaderboard}
          className="px-8 py-3 bg-slate-600 text-white font-bold rounded-full shadow-lg hover:bg-slate-500 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-slate-400"
        >
          Bảng Xếp Hạng
        </button>
      </div>
    </div>
  );
};

export default StartScreen;