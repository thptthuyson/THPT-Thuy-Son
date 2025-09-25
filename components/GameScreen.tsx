import React, { useState, useEffect } from 'react';
import { Question, AnswerState, QuestionType, MultipleChoiceQuestion, TrueFalseQuestion, DragAndDropQuestion } from '../types';
import { TIME_PER_QUESTION } from '../constants';
import ElectronConfigurationVisualizer from './ElectronConfigurationVisualizer';

interface GameScreenProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  level: number;
}

const ProgressBar: React.FC<{ duration: number; key: number }> = ({ duration, key }) => (
  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
    <div
      key={key}
      className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full progress-bar-animate"
      style={{ animationDuration: `${duration}s` }}
    ></div>
  </div>
);

const GameScreen: React.FC<GameScreenProps> = ({ question, onAnswer, questionNumber, totalQuestions, score, level }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | boolean | null>(null);

  useEffect(() => {
      setSelectedAnswer(null);
  }, [question]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (selectedAnswer === null) {
        setSelectedAnswer("TIME_UP");
        onAnswer(false);
      }
    }, TIME_PER_QUESTION * 1000);

    return () => clearTimeout(timer);
  }, [question, onAnswer, selectedAnswer]);


  const renderQuestion = () => {
    switch (question.type) {
        case QuestionType.MultipleChoice:
            return <MultipleChoiceView question={question as MultipleChoiceQuestion} onSelect={handleSelectAnswer} selectedAnswer={selectedAnswer as string | null} />;
        case QuestionType.TrueFalse:
            return <TrueFalseView question={question as TrueFalseQuestion} onSelect={handleSelectAnswer} selectedAnswer={selectedAnswer as boolean | null} />;
        case QuestionType.DragAndDrop:
            return <DragAndDropView question={question as DragAndDropQuestion} onSelect={handleSelectAnswer} selectedAnswer={selectedAnswer as string | null} />;
        default:
            return <p>Lỗi: Loại câu hỏi không xác định.</p>;
    }
  }

  const handleSelectAnswer = (answer: string | boolean) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);

    let isCorrect = false;
    if (question.type === QuestionType.MultipleChoice) {
        isCorrect = answer === (question as MultipleChoiceQuestion).correctAnswer;
    } else if (question.type === QuestionType.TrueFalse) {
        isCorrect = answer === (question as TrueFalseQuestion).correctAnswer;
    } else if (question.type === QuestionType.DragAndDrop) {
        isCorrect = answer === (question as DragAndDropQuestion).correctAnswer;
    }
    onAnswer(isCorrect);
  };
  
  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm font-semibold text-slate-400">Vòng {level} - Câu hỏi {questionNumber}/{totalQuestions}</div>
        <div className="text-lg font-bold text-cyan-400">Điểm: {score}</div>
      </div>
      
      <ProgressBar key={questionNumber} duration={TIME_PER_QUESTION} />
      
      <div key={questionNumber}>
        {renderQuestion()}
      </div>
    </div>
  );
};


// Sub-component for Multiple Choice questions
const MultipleChoiceView: React.FC<{question: MultipleChoiceQuestion, onSelect: (answer: string) => void, selectedAnswer: string | null}> = ({ question, onSelect, selectedAnswer }) => {
    const getButtonState = (option: string): AnswerState => {
        if (selectedAnswer === null) return AnswerState.Neutral;
        if (option === question.correctAnswer) return AnswerState.Correct;
        if (option === selectedAnswer) return AnswerState.Incorrect;
        return AnswerState.Neutral;
    };

    const getButtonClasses = (state: AnswerState): string => {
        const baseClasses = "w-full text-left p-4 rounded-lg border-2 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base";
        switch (state) {
            case AnswerState.Correct: return `${baseClasses} bg-green-500/20 border-green-500 text-white scale-105 shadow-lg shadow-green-500/20`;
            case AnswerState.Incorrect: return `${baseClasses} bg-red-500/20 border-red-500 text-slate-300`;
            default: return `${baseClasses} bg-slate-700/50 border-slate-600 hover:bg-slate-600/70 hover:border-cyan-400`;
        }
    };

    const isLevel3Correct = question.level === 3 && selectedAnswer !== null && selectedAnswer === question.correctAnswer;
    
    return (
        <>
            <div className="my-8 text-center min-h-[120px] flex flex-col justify-center animate-fade-in-down">
                <p className="text-xl text-slate-200">{question.text}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, index) => (
                    <button 
                        key={index} 
                        onClick={() => onSelect(option)} 
                        disabled={selectedAnswer !== null} 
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
const TrueFalseView: React.FC<{question: TrueFalseQuestion, onSelect: (answer: boolean) => void, selectedAnswer: boolean | null}> = ({ question, onSelect, selectedAnswer }) => {
    const getButtonState = (option: boolean): AnswerState => {
        if (selectedAnswer === null) return AnswerState.Neutral;
        if (option === question.correctAnswer) return AnswerState.Correct;
        if (option === selectedAnswer) return AnswerState.Incorrect;
        return AnswerState.Neutral;
    };
    
    const getButtonClasses = (state: AnswerState): string => {
        const baseClasses = "w-full text-center p-6 rounded-lg border-2 transition-all duration-300 font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed";
        switch (state) {
            case AnswerState.Correct: return `${baseClasses} bg-green-500/20 border-green-500 text-white scale-105 shadow-lg shadow-green-500/20`;
            case AnswerState.Incorrect: return `${baseClasses} bg-red-500/20 border-red-500 text-slate-300`;
            default: return `${baseClasses} bg-slate-700/50 border-slate-600 hover:bg-slate-600/70 hover:border-cyan-400`;
        }
    };

    return (
        <>
            <div className="my-8 text-center min-h-[120px] flex flex-col justify-center animate-fade-in-down">
                <p className="text-slate-400 text-sm mb-2">Đúng hay Sai?</p>
                <p className="text-xl text-slate-200">{question.statement}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button 
                    onClick={() => onSelect(true)} 
                    disabled={selectedAnswer !== null} 
                    className={`${getButtonClasses(getButtonState(true))} opacity-0 animate-fade-in-up`}
                    style={{ animationDelay: '200ms' }}
                >
                    Đúng
                </button>
                <button 
                    onClick={() => onSelect(false)} 
                    disabled={selectedAnswer !== null} 
                    className={`${getButtonClasses(getButtonState(false))} opacity-0 animate-fade-in-up`}
                    style={{ animationDelay: '300ms' }}
                >
                    Sai
                </button>
            </div>
        </>
    );
};

// Sub-component for Drag and Drop questions
const DragAndDropView: React.FC<{ question: DragAndDropQuestion, onSelect: (answer: string) => void, selectedAnswer: string | null }> = ({ question, onSelect, selectedAnswer }) => {
    const [dragOverTarget, setDragOverTarget] = useState<string | null>(null);

    const handleDragStart = (e: React.DragEvent) => {
        e.dataTransfer.setData('text/plain', 'element');
        e.currentTarget.classList.add('opacity-50');
    };

    const handleDragEnd = (e: React.DragEvent) => {
        e.currentTarget.classList.remove('opacity-50');
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        if (selectedAnswer === null) {
            setDragOverTarget(e.currentTarget.textContent);
        }
    };
    
    const handleDragLeave = () => {
        setDragOverTarget(null);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, droppedOnTarget: string) => {
        e.preventDefault();
        setDragOverTarget(null);
        if (selectedAnswer === null) {
            onSelect(droppedOnTarget);
        }
    };
    
    const getDropZoneState = (target: string): AnswerState => {
        if (selectedAnswer === null) return AnswerState.Neutral;
        if (target === question.correctAnswer) return AnswerState.Correct;
        if (target === selectedAnswer) return AnswerState.Incorrect;
        return AnswerState.Neutral;
    };

    const getDropZoneClasses = (target: string): string => {
        const state = getDropZoneState(target);
        const isDraggingOver = dragOverTarget === target && selectedAnswer === null;
        let baseClasses = "flex items-center justify-center p-6 md:p-8 rounded-lg border-2 transition-all duration-300 font-bold text-lg md:text-xl";
        
        if (isDraggingOver) {
             baseClasses += " border-cyan-400 bg-slate-600/50 scale-105";
        }

        switch (state) {
            case AnswerState.Correct: return `${baseClasses} bg-green-500/20 border-green-500 text-white`;
            case AnswerState.Incorrect: return `${baseClasses} bg-red-500/20 border-red-500 text-slate-300`;
            default: return `${baseClasses} bg-slate-700/50 border-slate-600`;
        }
    };
    
    return (
        <>
            <div className="my-6 text-center animate-fade-in-down">
                <p className="text-xl text-slate-200">{question.text}</p>
            </div>
            <div 
                id="draggable-element"
                draggable={selectedAnswer === null}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                className={`w-48 mx-auto my-6 p-4 flex flex-col items-center justify-center bg-slate-700 border-2 border-slate-500 rounded-lg shadow-lg text-white transition-opacity duration-300 ${selectedAnswer !== null ? 'opacity-30 cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'} opacity-0 animate-fade-in-up`}
                style={{ animationDelay: '200ms' }}
            >
                <span className="text-5xl font-bold">{question.element.symbol}</span>
                <span className="text-lg font-semibold">{question.element.name}</span>
                <span className="text-sm text-slate-400">Z = {question.element.atomicNumber}</span>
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

export default GameScreen;