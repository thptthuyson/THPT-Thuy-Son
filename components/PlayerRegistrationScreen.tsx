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
      <h1 className="text-3xl font-bold text-orange-800 mb-4">Ghi Danh</h1>
      <p className="text-slate-700 mb-8 max-w-sm">
        Hãy nhập tên của bạn để bắt đầu cuộc chinh phục và lưu điểm vào bảng xếp hạng!
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên của bạn"
          maxLength={20}
          className="w-full px-4 py-3 bg-white/50 border-2 border-orange-300 rounded-lg text-slate-800 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
          aria-label="Player Name"
          required
        />
        <button
          type="submit"
          className="mt-6 w-full px-8 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/50 hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!name.trim()}
        >
          Tiếp Tục
        </button>
      </form>
    </div>
  );
};

export default PlayerRegistrationScreen;