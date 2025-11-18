import React from 'react';
import { ToneOption } from '../types';

interface ToneButtonProps {
  option: ToneOption;
  isSelected: boolean;
  onClick: () => void;
  disabled: boolean;
}

export const ToneButton: React.FC<ToneButtonProps> = ({ option, isSelected, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 w-full h-full
        ${isSelected 
          ? `bg-${option.color}-50 border-${option.color}-500 text-${option.color}-700 shadow-md transform scale-[1.02]` 
          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      <div className={`mb-2 ${isSelected ? `text-${option.color}-600` : 'text-slate-400'}`}>
        {option.icon}
      </div>
      <span className="font-semibold text-sm">{option.label}</span>
      <span className="text-xs text-center mt-1 opacity-70 hidden sm:block">
        {option.description}
      </span>
      
      {isSelected && (
        <div className={`absolute top-2 right-2 w-2 h-2 rounded-full bg-${option.color}-500`}></div>
      )}
    </button>
  );
};