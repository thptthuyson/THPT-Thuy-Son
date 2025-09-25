import React from 'react';

interface StartScreenProps {
  onNewGame: () => void;
  onShowLeaderboard: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onNewGame, onShowLeaderboard }) => {
  return (
    <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
      <h1 className="text-5xl md:text-6xl font-bold text-orange-800 mt-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)'}}>
        ChemQuest
      </h1>
      <p className="text-lg text-slate-700 mt-2 mb-8 max-w-md">
        Chào mừng đến với Thử Thách Nguyên Tố! Hãy chinh phục 5 vòng thi để trở thành một chuyên gia hóa học.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onNewGame}
          className="px-8 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/50 hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          Chơi Mới
        </button>
        <button
          onClick={onShowLeaderboard}
          className="px-8 py-3 bg-transparent border-2 border-orange-500 text-orange-600 font-bold rounded-full shadow-sm hover:bg-orange-500 hover:text-white transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          Bảng Xếp Hạng
        </button>
      </div>
    </div>
  );
};

export default StartScreen;