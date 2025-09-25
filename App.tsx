import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, LeaderboardEntry } from './types';
import { TOTAL_LEVELS, backgroundImages, schoolLogo, PASS_THRESHOLD, QUESTIONS_PER_PART } from './constants';
import { generateQuestionsForLevelPart } from './services/questionGenerator';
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
  const [currentPart, setCurrentPart] = useState(1);
  const [unlockedLevels, setUnlockedLevels] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [levelScores, setLevelScores] = useState<{ [level: number]: { [part: number]: number } }>({});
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
    const newTotalScore = Object.values(levelScores).reduce((total, levelData) => {
        const part1Score = levelData?.[1] || 0;
        const part2Score = levelData?.[2] || 0;
        return total + part1Score + part2Score;
    }, 0);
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

  const startLevelPart = useCallback((level: number, part: number) => {
    setCurrentLevel(level);
    setCurrentPart(part);
    setQuestions(generateQuestionsForLevelPart(level, part, QUESTIONS_PER_PART));
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    let currentScore = score;
    if (isCorrect) {
      currentScore = score + 1;
      setScore(currentScore);
    }
    
    setTimeout(() => {
      if (currentQuestionIndex < QUESTIONS_PER_PART - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        const finalScore = currentScore;
        
        setLevelScores(prevScores => {
            const newLevelScores = {...prevScores};
            if (!newLevelScores[currentLevel]) {
                newLevelScores[currentLevel] = {};
            }
            newLevelScores[currentLevel][currentPart] = Math.max(newLevelScores[currentLevel][currentPart] || 0, finalScore);
            return newLevelScores;
        });
        
        setGameState(GameState.LevelComplete);

        if (currentPart === 2 && finalScore >= PASS_THRESHOLD && currentLevel === unlockedLevels && unlockedLevels < TOTAL_LEVELS) {
            setUnlockedLevels(prev => prev + 1);
        }
      }
    }, 1500);
  }, [currentQuestionIndex, score, currentLevel, currentPart, unlockedLevels]);
  
  const handleAdvanceFromLevelComplete = useCallback(() => {
    if (currentPart === 1) {
      startLevelPart(currentLevel, 2);
    } else { // part === 2
      if (currentLevel < TOTAL_LEVELS) {
        goToLevelSelect();
      } else {
        leaderboardService.addScore(playerName, totalScore);
        setLeaderboard(leaderboardService.getLeaderboard());
        setGameState(GameState.GameComplete);
      }
    }
  }, [currentLevel, currentPart, startLevelPart, goToLevelSelect, playerName, totalScore]);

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
        return <LevelSelectScreen unlockedLevels={unlockedLevels} levelScores={levelScores} onStartLevelPart={startLevelPart} />;
      case GameState.Playing:
        return (
          <GameScreen
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS_PER_PART}
            score={score}
            level={currentLevel}
            part={currentPart}
          />
        );
      case GameState.LevelComplete:
        return <LevelCompleteScreen score={score} level={currentLevel} part={currentPart} onAdvance={handleAdvanceFromLevelComplete} onGoToMenu={goToLevelSelect} />;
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