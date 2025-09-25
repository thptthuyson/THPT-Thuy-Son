import React from 'react';
import { backgroundImages } from '../constants';

interface SettingsModalProps {
  onClose: () => void;
  onSelect: (url: string) => void;
  currentBackground: string;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, onSelect, currentBackground }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-yellow-50/95 border border-yellow-200 rounded-2xl shadow-2xl w-full max-w-md m-4 p-6 transform transition-all duration-300 animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-orange-800">Chọn Hình Nền</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 transition-colors p-1 rounded-full hover:bg-yellow-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {backgroundImages.map((bg) => {
            const isSelected = currentBackground === bg.url;
            return (
              <button 
                key={bg.id} 
                onClick={() => onSelect(bg.url)}
                className={`relative rounded-lg overflow-hidden border-2 focus:outline-none focus:ring-4 focus:ring-orange-400/50 transition-all duration-300 transform hover:scale-105 group ${isSelected ? 'border-orange-500 shadow-lg shadow-orange-500/30' : 'border-slate-300 hover:border-slate-400'}`}
                aria-label={`Chọn hình nền ${bg.name}`}
              >
                <img src={bg.url} alt={bg.name} className="w-full h-24 object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-end p-2 transition-colors group-hover:bg-black/20">
                  <p className="text-white text-sm font-semibold">{bg.name}</p>
                </div>
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-orange-500 rounded-full p-1 shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;