import React, { useState, useEffect, useMemo } from 'react';
import { 
    Question, AnswerState, QuestionType, 
    MultipleChoiceQuestion, TrueFalseQuestion, DragAndDropQuestion, AtomicDragAndDropQuestion, FillInTheBlankQuestion 
} from '../types';
import { TIME_PER_QUESTION, QUESTIONS_PER_PART, TIME_PER_INTERACTIVE_QUESTION } from '../constants';
import ElectronConfigurationVisualizer from './ElectronConfigurationVisualizer';

interface GameScreenProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  level: number;
  part: number;
}

const ProgressBar: React.FC<{ duration: number; key: number }> = ({ duration, key }) => (
  <div className="h-2 bg-yellow-200/80 rounded-full overflow-hidden">
    <div
      key={key}
      className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full progress-bar-animate"
      style={{ animationDuration: `${duration}s` }}
    ></div>
  </div>
);

const GameScreen: React.FC<GameScreenProps> = ({ question, onAnswer, questionNumber, totalQuestions, score, level, part }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const questionDuration = question.type === QuestionType.AtomicDragAndDrop || question.type === QuestionType.DragAndDrop
    ? TIME_PER_INTERACTIVE_QUESTION
    : TIME_PER_QUESTION;


  useEffect(() => {
      setIsSubmitted(false);
  }, [question]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isSubmitted) {
        handleAnswer(false); 
      }
    }, questionDuration * 1000);

    return () => clearTimeout(timer);
  }, [question, onAnswer, isSubmitted, questionDuration]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isSubmitted) return;
    setIsSubmitted(true);
    onAnswer(isCorrect);
  };
  
  const renderQuestion = () => {
    switch (question.type) {
        case QuestionType.MultipleChoice:
            return <MultipleChoiceView question={question as MultipleChoiceQuestion} onAnswer={handleAnswer} isSubmitted={isSubmitted} />;
        case QuestionType.TrueFalse:
            return <TrueFalseView question={question as TrueFalseQuestion} onAnswer={handleAnswer} isSubmitted={isSubmitted} />;
        case QuestionType.DragAndDrop:
            return <DragAndDropView question={question as DragAndDropQuestion} onAnswer={handleAnswer} isSubmitted={isSubmitted} />;
        case QuestionType.AtomicDragAndDrop:
            return <AtomicDragAndDropView question={question as AtomicDragAndDropQuestion} onAnswer={handleAnswer} isSubmitted={isSubmitted} />;
        case QuestionType.FillInTheBlank:
            return <FillInTheBlankView question={question as FillInTheBlankQuestion} onAnswer={handleAnswer} isSubmitted={isSubmitted} />;
        default:
            return <p>Lỗi: Loại câu hỏi không xác định.</p>;
    }
  }
  
  return (
    <div className="p-6 md:p-8 bg-white rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm font-semibold text-slate-500">Cửa {level} (Phần {part}) - Câu hỏi {questionNumber}/{totalQuestions}</div>
        <div className="text-lg font-bold text-orange-600">Điểm: {score}</div>
      </div>
      
      <ProgressBar key={questionNumber} duration={questionDuration} />
      
      <div key={questionNumber}>
        {renderQuestion()}
      </div>
    </div>
  );
};

// Sub-component for Multiple Choice questions
const MultipleChoiceView: React.FC<{question: MultipleChoiceQuestion, onAnswer: (correct: boolean) => void, isSubmitted: boolean}> = ({ question, onAnswer, isSubmitted }) => {
    const [selected, setSelected] = useState<string | null>(null);

    const handleSelect = (option: string) => {
      if (isSubmitted) return;
      setSelected(option);
      onAnswer(option === question.correctAnswer);
    };

    const getButtonState = (option: string): AnswerState => {
        if (!isSubmitted) return AnswerState.Neutral;
        if (option === question.correctAnswer) return AnswerState.Correct;
        if (option === selected) return AnswerState.Incorrect;
        return AnswerState.Neutral;
    };

    const getButtonClasses = (state: AnswerState): string => {
        const baseClasses = "w-full text-left p-4 rounded-lg border-2 transition-all duration-300 font-medium disabled:opacity-80 disabled:cursor-not-allowed text-sm md:text-base";
        switch (state) {
            case AnswerState.Correct: return `${baseClasses} bg-green-100 border-green-500 text-green-800 scale-105 shadow-lg shadow-green-500/20`;
            case AnswerState.Incorrect: return `${baseClasses} bg-red-100 border-red-500 text-red-800`;
            default: return `${baseClasses} bg-white border-yellow-400 text-slate-700 hover:bg-yellow-50 hover:border-yellow-500`;
        }
    };

    const isLevel3Correct = question.level === 3 && isSubmitted && selected === question.correctAnswer;
    
    return (
        <>
            <div className="my-8 text-center min-h-[120px] flex flex-col justify-center animate-fade-in-down">
                <p className="text-xl text-slate-800">{question.text}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, index) => (
                    <button 
                        key={index} 
                        onClick={() => handleSelect(option)} 
                        disabled={isSubmitted} 
                        className={`${getButtonClasses(getButtonState(option))} opacity-0 animate-fade-in-up`}
                        style={{ animationDelay: `${200 + index * 100}ms` }}
                    >
                        {option}
                    </button>
                ))}
            </div>
            {isLevel3Correct && question.electronConfiguration && (
              <div className="mt-8 animate-fade-in-up">
                <ElectronConfigurationVisualizer configuration={question.electronConfiguration} />
              </div>
            )}
        </>
    );
};

// Sub-component for True/False questions
const TrueFalseView: React.FC<{question: TrueFalseQuestion, onAnswer: (correct: boolean) => void, isSubmitted: boolean}> = ({ question, onAnswer, isSubmitted }) => {
    const [selected, setSelected] = useState<boolean | null>(null);

    const handleSelect = (answer: boolean) => {
        if(isSubmitted) return;
        setSelected(answer);
        onAnswer(answer === question.correctAnswer);
    };

    const getButtonState = (option: boolean): AnswerState => {
        if (!isSubmitted) return AnswerState.Neutral;
        if (option === question.correctAnswer) return AnswerState.Correct;
        if (option === selected) return AnswerState.Incorrect;
        return AnswerState.Neutral;
    };
    
    const getButtonClasses = (state: AnswerState): string => {
        const baseClasses = "w-full text-center p-6 rounded-lg border-2 transition-all duration-300 font-bold text-xl disabled:opacity-80 disabled:cursor-not-allowed";
        switch (state) {
            case AnswerState.Correct: return `${baseClasses} bg-green-100 border-green-500 text-green-800 scale-105 shadow-lg shadow-green-500/20`;
            case AnswerState.Incorrect: return `${baseClasses} bg-red-100 border-red-500 text-red-800`;
            default: return `${baseClasses} bg-white border-yellow-400 text-slate-700 hover:bg-yellow-50 hover:border-yellow-500`;
        }
    };

    return (
        <>
            <div className="my-8 text-center min-h-[120px] flex flex-col justify-center animate-fade-in-down">
                <p className="text-slate-500 text-sm mb-2">Đúng hay Sai?</p>
                <p className="text-xl text-slate-800">{question.statement}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button 
                    onClick={() => handleSelect(true)} 
                    disabled={isSubmitted} 
                    className={`${getButtonClasses(getButtonState(true))} opacity-0 animate-fade-in-up`}
                    style={{ animationDelay: '200ms' }}
                >
                    Đúng
                </button>
                <button 
                    onClick={() => handleSelect(false)} 
                    disabled={isSubmitted} 
                    className={`${getButtonClasses(getButtonState(false))} opacity-0 animate-fade-in-up`}
                    style={{ animationDelay: '300ms' }}
                >
                    Sai
                </button>
            </div>
        </>
    );
};

// Sub-component for original Drag and Drop questions
const DragAndDropView: React.FC<{ question: DragAndDropQuestion, onAnswer: (correct: boolean) => void, isSubmitted: boolean }> = ({ question, onAnswer, isSubmitted }) => {
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [dragOverTarget, setDragOverTarget] = useState<string | null>(null);

    const handleSelectAnswer = (answer: string) => {
        if (isSubmitted) return;
        setSelectedAnswer(answer);
        onAnswer(answer === question.correctAnswer);
    };

    const handleDragStart = (e: React.DragEvent) => {
        if (isSubmitted) return;
        e.dataTransfer.setData('text/plain', 'element');
        e.currentTarget.classList.add('opacity-50');
    };

    const handleDragEnd = (e: React.DragEvent) => e.currentTarget.classList.remove('opacity-50');
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (!isSubmitted) setDragOverTarget(e.currentTarget.textContent);
    };
    const handleDragLeave = () => setDragOverTarget(null);
    const handleDrop = (e: React.DragEvent<HTMLDivElement>, droppedOnTarget: string) => {
        e.preventDefault();
        setDragOverTarget(null);
        if (!isSubmitted) handleSelectAnswer(droppedOnTarget);
    };
    
    const getDropZoneState = (target: string): AnswerState => {
        if (!isSubmitted) return AnswerState.Neutral;
        if (target === question.correctAnswer) return AnswerState.Correct;
        if (target === selectedAnswer) return AnswerState.Incorrect;
        return AnswerState.Neutral;
    };

    const getDropZoneClasses = (target: string): string => {
        const state = getDropZoneState(target);
        const isDraggingOver = dragOverTarget === target && !isSubmitted;
        let baseClasses = "flex items-center justify-center p-6 md:p-8 rounded-lg border-2 transition-all duration-300 font-bold text-lg md:text-xl";
        if (isDraggingOver) baseClasses += " border-orange-400 bg-yellow-100/50 scale-105";

        switch (state) {
            case AnswerState.Correct: return `${baseClasses} bg-green-100 border-green-500 text-green-800`;
            case AnswerState.Incorrect: return `${baseClasses} bg-red-100 border-red-500 text-red-800`;
            default: return `${baseClasses} bg-white/50 border-yellow-400`;
        }
    };
    
    return (
        <>
            <div className="my-6 text-center animate-fade-in-down">
                <p className="text-xl text-slate-800">{question.text}</p>
            </div>
            <div 
                id="draggable-element"
                draggable={!isSubmitted}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                className={`w-48 mx-auto my-6 p-4 flex flex-col items-center justify-center bg-white border-2 border-orange-400 rounded-lg shadow-md text-slate-800 transition-opacity duration-300 ${isSubmitted ? 'opacity-50 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'} opacity-0 animate-fade-in-up`}
                style={{ animationDelay: '200ms' }}
            >
                <span className="text-5xl font-bold">{question.element.symbol}</span>
                <span className="text-lg font-semibold">{question.element.name}</span>
                <span className="text-sm text-slate-500">Z = {question.element.atomicNumber}</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {question.dropTargets.map((target, index) => (
                    <div
                        key={target}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, target)}
                        className={`${getDropZoneClasses(target)} opacity-0 animate-fade-in-up`}
                        style={{ animationDelay: `${400 + index * 100}ms` }}
                    >
                        {target}
                    </div>
                ))}
            </div>
        </>
    );
};

// Helper to calculate electron distribution in shells (simplified Bohr model for Z <= 20)
const calculateElectronShells = (electronCount: number): number[] => {
    const shells: number[] = [];
    let remaining = electronCount;
    if (remaining > 0) {
        const shell1 = Math.min(2, remaining);
        shells.push(shell1);
        remaining -= shell1;
    }
    if (remaining > 0) {
        const shell2 = Math.min(8, remaining);
        shells.push(shell2);
        remaining -= shell2;
    }
    if (remaining > 0) {
        const shell3 = Math.min(8, remaining); 
        shells.push(shell3);
        remaining -= shell3;
    }
     if (remaining > 0) {
        const shell4 = Math.min(2, remaining); // For K, Ca
        shells.push(shell4);
    }
    return shells;
};

const AtomicDragAndDropView: React.FC<{ question: AtomicDragAndDropQuestion; onAnswer: (correct: boolean) => void; isSubmitted: boolean }> = ({ question, onAnswer, isSubmitted }) => {
    const [protons, setProtons] = useState(0);
    const [neutrons, setNeutrons] = useState(0);
    const [isOverDropZone, setIsOverDropZone] = useState(false);
    
    const electronShells = useMemo(() => calculateElectronShells(question.initialElectrons), [question.initialElectrons]);

    const handleSubmit = () => {
        if(isSubmitted) return;
        const isCorrect = protons === question.correctProtons && neutrons === question.correctNeutrons;
        onAnswer(isCorrect);
    };
    
    const handleReset = () => {
      if (isSubmitted) return;
      setProtons(0);
      setNeutrons(0);
    };

    const handleDragStart = (e: React.DragEvent, particle: 'proton' | 'neutron') => {
        if (isSubmitted) return;
        e.dataTransfer.setData('particleType', particle);
        e.currentTarget.classList.add('opacity-50', 'scale-125');
    };

    const handleDragEnd = (e: React.DragEvent) => {
      e.currentTarget.classList.remove('opacity-50', 'scale-125');
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsOverDropZone(false);
        if (isSubmitted) return;
        const particleType = e.dataTransfer.getData('particleType');
        if (particleType === 'proton') setProtons(p => p + 1);
        if (particleType === 'neutron') setNeutrons(n => n + 1);
    };

    const handleDoubleClick = (particle: 'proton' | 'neutron') => {
        if (isSubmitted) return;
        if (particle === 'proton') {
            setProtons(p => p + 1);
        } else if (particle === 'neutron') {
            setNeutrons(n => n + 1);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        if (!isSubmitted) setIsOverDropZone(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        setIsOverDropZone(false);
    };
    
    const state = isSubmitted ? (protons === question.correctProtons && neutrons === question.correctNeutrons ? AnswerState.Correct : AnswerState.Incorrect) : AnswerState.Neutral;
    
    return (
        <div className="flex flex-col items-center p-2 md:p-4 min-h-[450px]">
            <p className="text-lg md:text-xl text-slate-800 text-center mb-2 animate-fade-in-down">{question.text}</p>
            <p className="text-sm text-slate-500 text-center mb-4 animate-fade-in-down">Mẹo: Kéo thả hoặc click đúp vào các hạt để thêm vào hạt nhân.</p>
            
            <div className="flex flex-col md:flex-row justify-around w-full items-center gap-6">
                
                {/* Atom Model */}
                <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center animate-fade-in-up order-1 md:order-2">
                    {/* Electron Shells and Electrons */}
                    {electronShells.map((electronCount, shellIndex) => {
                        const shellSize = 120 + shellIndex * 70;
                        const radius = shellSize / 2 - 4;
                        return (
                            <React.Fragment key={shellIndex}>
                                <div 
                                    className="absolute inset-0 m-auto border-2 border-dashed border-slate-300 rounded-full"
                                    style={{ width: `${shellSize}px`, height: `${shellSize}px` }}
                                ></div>
                                {Array.from({ length: electronCount }).map((_, electronIndex) => {
                                    const angle = (2 * Math.PI / electronCount) * electronIndex - Math.PI / 2;
                                    const top = `calc(50% + ${radius * Math.sin(angle)}px - 4px)`;
                                    const left = `calc(50% + ${radius * Math.cos(angle)}px - 4px)`;
                                    return (
                                        <div key={electronIndex} className="absolute w-2 h-2 bg-yellow-500 rounded-full shadow-md" style={{ top, left }}></div>
                                    );
                                })}
                            </React.Fragment>
                        );
                    })}

                    {/* Nucleus Drop Zone */}
                    <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-300 z-10
                            ${state === AnswerState.Correct ? 'bg-green-100/80 border-green-500' : ''}
                            ${state === AnswerState.Incorrect ? 'bg-red-100/80 border-red-500' : ''}
                            ${state === AnswerState.Neutral ? 'bg-yellow-100/50 border-yellow-400' : ''}
                            ${isOverDropZone ? 'scale-110 bg-yellow-100/70 border-orange-400' : ''}
                        `}
                    >
                        <span className="font-bold text-lg text-red-600">p+: {protons}</span>
                        <span className="font-bold text-lg text-slate-600">n: {neutrons}</span>
                        {isSubmitted && (
                             <p className="text-xs text-slate-600 mt-1">Đáp án: {question.correctProtons}p+, {question.correctNeutrons}n</p>
                        )}
                    </div>
                </div>

                {/* Particle Source */}
                <div className="flex flex-row md:flex-col items-center gap-4 animate-fade-in-up order-2 md:order-1" style={{animationDelay: '200ms'}}>
                    <p className="hidden md:block font-bold text-slate-600 mb-2">Thêm Hạt</p>
                    <div 
                        draggable={!isSubmitted} 
                        onDragStart={(e) => handleDragStart(e, 'proton')}
                        onDragEnd={handleDragEnd}
                        onDoubleClick={() => handleDoubleClick('proton')}
                        className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-red-400 text-white font-bold text-xl transition-all duration-200 ${!isSubmitted ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed opacity-50'}`}
                    >
                        p+
                    </div>
                    <div 
                        draggable={!isSubmitted} 
                        onDragStart={(e) => handleDragStart(e, 'neutron')}
                        onDragEnd={handleDragEnd}
                        onDoubleClick={() => handleDoubleClick('neutron')}
                        className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-slate-400 text-white font-bold text-xl transition-all duration-200 ${!isSubmitted ? 'cursor-grab active:cursor-grabbing' : 'cursor-not-allowed opacity-50'}`}
                    >
                        n
                    </div>
                </div>
            </div>

            <div className="flex gap-4 mt-4 md:mt-0 order-3">
                <button
                    onClick={handleReset}
                    disabled={isSubmitted}
                    className="px-6 py-2 bg-transparent border-2 border-orange-500 text-orange-600 font-bold rounded-full shadow-sm hover:bg-orange-500 hover:text-white transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Đặt Lại
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitted}
                    className="px-6 py-2 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/50 hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Kiểm Tra
                </button>
            </div>
        </div>
    );
};


const FillInTheBlankView: React.FC<{ question: FillInTheBlankQuestion; onAnswer: (correct: boolean) => void; isSubmitted: boolean }> = ({ question, onAnswer, isSubmitted }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (isSubmitted || !inputValue.trim()) return;
        const isCorrect = inputValue.trim().toLowerCase() === question.correctAnswer.toLowerCase();
        onAnswer(isCorrect);
    };

    const state = isSubmitted ? (inputValue.trim().toLowerCase() === question.correctAnswer.toLowerCase() ? AnswerState.Correct : AnswerState.Incorrect) : AnswerState.Neutral;
    
    const inputClasses = `bg-transparent border-b-2 mx-2 text-center text-xl font-bold w-32 focus:outline-none transition-colors duration-300
        ${state === AnswerState.Correct ? 'text-green-600 border-green-500' : ''}
        ${state === AnswerState.Incorrect ? 'text-red-600 border-red-500' : ''}
        ${state === AnswerState.Neutral ? 'text-orange-600 border-orange-500 focus:border-orange-400' : ''}
    `;

    return (
        <div className="flex flex-col items-center p-4 min-h-[300px] justify-center">
            <form onSubmit={handleSubmit} className="text-xl md:text-2xl text-slate-800 text-center mb-6 animate-fade-in-down flex flex-wrap items-center justify-center">
                <span>{question.textParts[0]}</span>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled={isSubmitted}
                    className={inputClasses}
                    autoFocus
                />
                <span>{question.textParts[1]}</span>
            </form>
            {isSubmitted && state === AnswerState.Incorrect && (
                <p className="text-lg text-green-600 animate-fade-in-up">Đáp án đúng: {question.correctAnswer}</p>
            )}
            <button
                type="submit"
                onClick={() => handleSubmit()}
                disabled={isSubmitted || !inputValue.trim()}
                className="mt-8 px-8 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/50 hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in-up"
                style={{ animationDelay: '200ms' }}
            >
                Kiểm Tra
            </button>
        </div>
    );
};


export default GameScreen;