import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, LeaderboardEntry } from './types';
import { TOTAL_QUESTIONS, TOTAL_LEVELS, backgroundImages, schoolLogo } from './constants';
import { generateQuestionsForLevel } from './services/questionGenerator';
import * as leaderboardService from './services/leaderboardService';
import StartScreen from './components/StartScreen';
import PlayerRegistrationScreen from './components/PlayerRegistrationScreen';
import LevelSelectScreen from './components/LevelSelectScreen';
import GameScreen from './components/GameScreen';
import LevelCompleteScreen from './components/LevelCompleteScreen';
import GameCompleteScreen from './components/GameCompleteScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import SettingsModal from './components/SettingsModal';


const SettingsIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [unlockedLevels, setUnlockedLevels] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [levelScores, setLevelScores] = useState<{ [level: number]: number }>({});
  const [playerName, setPlayerName] = useState('');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [currentBackground, setCurrentBackground] = useState(backgroundImages[0].url);

  useEffect(() => {
    setLeaderboard(leaderboardService.getLeaderboard());
    
    const savedBg = localStorage.getItem('chemQuestBackground');
    if (savedBg) {
      setCurrentBackground(savedBg);
    }
    
    backgroundImages.forEach(bg => {
      const img = new Image();
      img.src = bg.url;
    });
  }, []);

  useEffect(() => {
    const newTotalScore = Object.values(levelScores).reduce((sum, currentScore) => sum + currentScore, 0);
    setTotalScore(newTotalScore);
  }, [levelScores]);
  
  const handleBackgroundChange = (url: string) => {
    setCurrentBackground(url);
    localStorage.setItem('chemQuestBackground', url);
  };

  const handleRegister = (name: string) => {
    setPlayerName(name);
    setGameState(GameState.LevelSelect);
  };

  const goToLevelSelect = useCallback(() => {
    setGameState(GameState.LevelSelect);
  }, []);
  
  const goToStart = useCallback(() => {
      setGameState(GameState.Start);
  }, []);

  const startNewGame = useCallback(() => {
    setGameState(GameState.Register);
  }, []);

  const showLeaderboard = useCallback(() => {
    setGameState(GameState.Leaderboard);
  }, []);

  const startLevel = useCallback((level: number) => {
    setCurrentLevel(level);
    setQuestions(generateQuestionsForLevel(level, TOTAL_QUESTIONS));
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        const finalScore = isCorrect ? score + 1 : score;
        
        setLevelScores(prevScores => ({
            ...prevScores,
            [currentLevel]: Math.max(prevScores[currentLevel] || 0, finalScore)
        }));
        
        setGameState(GameState.LevelComplete);

        if (finalScore >= 7 && currentLevel === unlockedLevels && unlockedLevels < TOTAL_LEVELS) {
            setUnlockedLevels(prev => prev + 1);
        }
      }
    }, 1500);
  }, [currentQuestionIndex, score, currentLevel, unlockedLevels]);
  
  const advanceToNextLevel = useCallback(() => {
      if (currentLevel < TOTAL_LEVELS) {
          startLevel(currentLevel + 1);
      } else {
          leaderboardService.addScore(playerName, totalScore);
          setLeaderboard(leaderboardService.getLeaderboard());
          setGameState(GameState.GameComplete);
      }
  }, [currentLevel, startLevel, playerName, totalScore]);

  const restartGame = useCallback(() => {
    setUnlockedLevels(1);
    setTotalScore(0);
    setLevelScores({});
    setPlayerName('');
    setGameState(GameState.Start);
  }, []);


  const renderContent = () => {
    switch (gameState) {
      case GameState.Register:
        return <PlayerRegistrationScreen onRegister={handleRegister} />;
      case GameState.LevelSelect:
        return <LevelSelectScreen unlockedLevels={unlockedLevels} levelScores={levelScores} onStartLevel={startLevel} />;
      case GameState.Playing:
        return (
          <GameScreen
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={TOTAL_QUESTIONS}
            score={score}
            level={currentLevel}
          />
        );
      case GameState.LevelComplete:
        const finalScore = score + (questions[currentQuestionIndex] && questions[currentQuestionIndex].correctAnswer ? 1 : 0);
        return <LevelCompleteScreen score={score} level={currentLevel} onNextLevel={advanceToNextLevel} onGoToMenu={goToLevelSelect} />;
      case GameState.GameComplete:
        return <GameCompleteScreen onRestart={restartGame} onShowLeaderboard={showLeaderboard} />;
       case GameState.Leaderboard:
        return <LeaderboardScreen leaderboard={leaderboard} onBack={goToStart} />;
      case GameState.Start:
      default:
        return <StartScreen onNewGame={startNewGame} onShowLeaderboard={showLeaderboard} />;
    }
  };

  return (
    <>
      <main className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-900 text-white font-sans transition-all duration-500" style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url('${currentBackground}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div className="w-full max-w-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden relative">
          
          {gameState !== GameState.Start && gameState !== GameState.Register && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10" aria-hidden="true">
              <img 
                src={schoolLogo} 
                alt="Thuy Son High School Logo Watermark" 
                className="w-2/3 max-w-xs h-auto opacity-5" 
              />
            </div>
          )}

          <button 
            onClick={() => setShowSettingsModal(true)} 
            className="absolute top-3 right-3 z-10 p-2 text-slate-400 hover:text-cyan-400 rounded-full hover:bg-slate-700/50 transition-all duration-300"
            aria-label="Cài đặt hình nền"
          >
            <SettingsIcon />
          </button>
          {renderContent()}
        </div>
      </main>
      {showSettingsModal && (
        <SettingsModal 
          onClose={() => setShowSettingsModal(false)}
          onSelect={handleBackgroundChange}
          currentBackground={currentBackground}
        />
      )}
    </>
  );
};

export default App;