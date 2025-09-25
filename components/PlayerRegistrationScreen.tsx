import React, { useState } from 'react';

interface PlayerRegistrationScreenProps {
  onRegister: (name: string) => void;
}

const PlayerRegistrationScreen: React.FC<PlayerRegistrationScreenProps> = ({ onRegister }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onRegister(name.trim());
    }
  };

  return (
    <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
      <h1 className="text-3xl font-bold text-cyan-400 mb-4">Ghi Danh</h1>
      <p className="text-slate-300 mb-8 max-w-sm">
        Hãy nhập tên của bạn để bắt đầu cuộc chinh phục và lưu điểm vào bảng xếp hạng!
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên của bạn"
          maxLength={20}
          className="w-full px-4 py-3 bg-slate-700 border-2 border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
          aria-label="Player Name"
          required
        />
        <button
          type="submit"
          className="mt-6 w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white font-bold rounded-full shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!name.trim()}
        >
          Tiếp Tục
        </button>
      </form>
    </div>
  );
};

export default PlayerRegistrationScreen;