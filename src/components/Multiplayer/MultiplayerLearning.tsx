import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import styles from '../../styles/Components.module.css';

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  isReady: boolean;
}

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface GameState {
  status: 'waiting' | 'starting' | 'in_progress' | 'completed';
  players: Player[];
  currentQuestion?: Question;
  timeLeft?: number;
  results?: {
    [playerId: string]: {
      score: number;
      correctAnswers: number;
      totalQuestions: number;
    };
  };
}

interface MultiplayerLearningProps {
  subject: string;
  difficulty: number;
  onGameComplete?: (results: any) => void;
}

const MultiplayerLearning: React.FC<MultiplayerLearningProps> = ({
  subject,
  difficulty,
  onGameComplete
}) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [localPlayer, setLocalPlayer] = useState<Player | null>(null);
  const [gameState, setGameState] = useState<GameState>({
    status: 'waiting',
    players: [],
  });
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  useEffect(() => {
    const newSocket = io('http://localhost:8080', {
      query: { subject, difficulty }
    });

    newSocket.on('gameState', setGameState);
    newSocket.on('playerJoined', (player: Player) => {
      setGameState(prev => ({
        ...prev,
        players: [...prev.players, player]
      }));
    });
    newSocket.on('gameComplete', (results) => {
      if (onGameComplete) onGameComplete(results);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [subject, difficulty, onGameComplete]);

  const createRoom = async () => {
    if (!socket || !playerName) return;

    const response = await fetch('http://localhost:8080/api/rooms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerName })
    });

    const data = await response.json();
    if (data.success) {
      setRoomCode(data.roomCode);
      setLocalPlayer({
        id: socket.id || `player-${Date.now()}`,
        name: playerName,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${playerName}`,
        score: 0,
        isReady: false
      });
      socket.emit('joinRoom', data.roomCode);
    }
  };

  const joinRoom = async () => {
    if (!socket || !playerName || !roomCode) return;

    const response = await fetch(`http://localhost:8080/api/rooms/${roomCode}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerName })
    });

    const data = await response.json();
    if (data.success) {
      setLocalPlayer({
        id: socket.id || `player-${Date.now()}`,
        name: playerName,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${playerName}`,
        score: 0,
        isReady: false
      });
      socket.emit('joinRoom', roomCode);
    }
  };

  const toggleReady = () => {
    if (!socket || !localPlayer) return;
    socket.emit('toggleReady');
    setLocalPlayer(prev => prev ? { ...prev, isReady: !prev.isReady } : null);
  };

  const submitAnswer = (answer: string) => {
    if (!socket || hasAnswered || !gameState.currentQuestion) return;
    socket.emit('submitAnswer', answer);
    setSelectedAnswer(answer);
    setHasAnswered(true);
  };

  const renderWaitingRoom = () => (
    <div className={styles.section}>
      <h2>Waiting Room</h2>
      <div className={styles.playerList}>
        {gameState.players.map(player => (
          <div key={player.id} className={styles.player}>
            <img src={player.avatar} alt={player.name} className={styles.avatar} />
            <span>{player.name}</span>
            <span className={player.isReady ? styles.ready : styles.notReady}>
              {player.isReady ? 'Ready' : 'Not Ready'}
            </span>
          </div>
        ))}
      </div>
      {localPlayer && (
        <button
          className={styles.button}
          onClick={toggleReady}
        >
          {localPlayer.isReady ? 'Not Ready' : 'Ready'}
        </button>
      )}
    </div>
  );

  const renderQuestion = () => {
    if (!gameState.currentQuestion) return null;

    return (
      <div className={styles.section}>
        <div className={styles.timer}>Time left: {gameState.timeLeft}s</div>
        <h3>{gameState.currentQuestion.question}</h3>
        <div className={styles.options}>
          {gameState.currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`${styles.option} ${selectedAnswer === option ? styles.selectedOption : ''}`}
              onClick={() => submitAnswer(option)}
              disabled={hasAnswered}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderResults = () => {
    if (!gameState.results) return null;

    return (
      <div className={styles.section}>
        <h2>Game Results</h2>
        <div className={styles.results}>
          {Object.entries(gameState.results)
            .sort(([, a], [, b]) => b.score - a.score)
            .map(([playerId, result]) => {
              const player = gameState.players.find(p => p.id === playerId);
              if (!player) return null;

              return (
                <div key={playerId} className={styles.resultRow}>
                  <img src={player.avatar} alt={player.name} className={styles.avatar} />
                  <span>{player.name}</span>
                  <span>Score: {result.score}</span>
                  <span>
                    {result.correctAnswers} / {result.totalQuestions} correct
                  </span>
                </div>
              );
            })}
        </div>
      </div>
    );
  };

  if (!localPlayer) {
    return (
      <div className={styles.container}>
        <div className={styles.joinSection}>
          <input
            type="text"
            placeholder="Enter your name"
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
            className={styles.input}
          />
          <div className={styles.buttons}>
            <button
              className={styles.button}
              onClick={createRoom}
              disabled={!playerName}
            >
              Create Room
            </button>
            <div className={styles.joinRoom}>
              <input
                type="text"
                placeholder="Room code"
                value={roomCode}
                onChange={e => setRoomCode(e.target.value)}
                className={styles.input}
              />
              <button
                className={styles.button}
                onClick={joinRoom}
                disabled={!playerName || !roomCode}
              >
                Join Room
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {gameState.status === 'waiting' && renderWaitingRoom()}
      {gameState.status === 'in_progress' && renderQuestion()}
      {gameState.status === 'completed' && renderResults()}
    </div>
  );
};


export default MultiplayerLearning; 