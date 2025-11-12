import React, { useState, useEffect, useCallback } from 'react';
import styles from '../../styles/Components.module.css';

interface Card {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryCard: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);

  const cardValues = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

  const initializeGame = useCallback(() => {
    const initialCards: Card[] = [...cardValues, ...cardValues]
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(initialCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
  }, [cardValues]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const handleCardClick = (id: number) => {
    if (
      flippedCards.length === 2 ||
      flippedCards.includes(id) ||
      cards[id].isMatched
    ) {
      return;
    }

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [firstId, secondId] = newFlippedCards;
      if (cards[firstId].value === cards[secondId].value) {
        setMatchedPairs(matchedPairs + 1);
        setCards(cards.map(card =>
          card.id === firstId || card.id === secondId
            ? { ...card, isMatched: true }
            : card
        ));
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const isCardFlipped = (id: number): boolean => {
    return flippedCards.includes(id) || cards[id]?.isMatched;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Memory Game</h2>
        <div className={styles.stats}>
          <span>Moves: {moves}</span>
          <span>Matches: {matchedPairs}</span>
        </div>
        <button
          className={styles.resetButton}
          onClick={initializeGame}
        >
          Reset Game
        </button>
      </div>

      <div className={styles.memoryGrid}>
        {cards.map(card => (
          <div
            key={card.id}
            className={`${styles.memoryCard} ${isCardFlipped(card.id) ? styles.flipped : ''} ${card.isMatched ? styles.matched : ''}`}
            onClick={() => handleCardClick(card.id)}
          >
            <div className={styles.cardInner}>
              <div className={styles.cardFront}>?</div>
              <div className={styles.cardBack}>{card.value}</div>
            </div>
          </div>
        ))}
      </div>

      {matchedPairs === cardValues.length && (
        <div className={styles.victory}>
          <h3>Congratulations!</h3>
          <p>You won in {moves} moves!</p>
        </div>
      )}
    </div>
  );
};


export default MemoryCard; 