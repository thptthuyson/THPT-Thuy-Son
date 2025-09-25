import React from 'react';

interface GameCompleteScreenProps {
  onRestart: () => void;
  onShowLeaderboard: () => void;
}

const TrophyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M17.25 5.5h-1.5a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5zM2.75 5.5h1.5a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5zM10 2a3 3 0 00-3 3v1h6V5a3 3 0 00-3-3zM8.5 7v-.5A1.5 1.5 0 0110 5a1.5 1.5 0 011.5 1.5V7H13a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h1.5zM10 9a1 1 0 00-1 1v4a1 1 0 102 0v-4a1 1 0 00-1-1z" />
    </svg>
);

const GameCompleteScreen: React.FC<GameCompleteScreenProps> = ({ onRestart, onShowLeaderboard }) => {
  return (
    <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
      <TrophyIcon />
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mt-4">
        XUẤT SẮC!
      </h1>
      <p className="text-lg text-slate-300 mt-2 mb-8 max-w-md">
        Bạn đã chinh phục tất cả các thử thách và điểm số của bạn đã được ghi lại.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
            onClick={onShowLeaderboard}
            className="px-6 py-3 bg-slate-600 text-white font-bold rounded-full shadow-lg hover:bg-slate-500 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-slate-400"
        >
            Xem Bảng Xếp Hạng
        </button>
        <button
            onClick={onRestart}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300"
        >
            Chơi Lại
        </button>
      </div>
    </div>
  );
};

export default GameCompleteScreen;