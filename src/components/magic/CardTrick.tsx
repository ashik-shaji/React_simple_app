import { useState } from 'react';

interface Props {
    onBack: () => void;
}

const cards = [
    { suit: '♠', value: 'A', color: 'black' },
    { suit: '♥', value: 'K', color: 'red' },
    { suit: '♦', value: 'Q', color: 'red' },
    { suit: '♣', value: 'J', color: 'black' },
    { suit: '♠', value: '10', color: 'black' },
    { suit: '♥', value: '9', color: 'red' },
    { suit: '♦', value: '8', color: 'red' },
    { suit: '♣', value: '7', color: 'black' },
    { suit: '♠', value: '6', color: 'black' },
];

export function CardTrick({ onBack }: Props) {
    const [stage, setStage] = useState<'pick' | 'shuffle' | 'reveal'>('pick');
    const [selectedCard, setSelectedCard] = useState<typeof cards[0] | null>(null);
    const [shuffledCards, setShuffledCards] = useState(cards);

    const handleCardSelect = (card: typeof cards[0]) => {
        setSelectedCard(card);
        setStage('shuffle');

        // Shuffle animation
        setTimeout(() => {
            const shuffled = [...cards].sort(() => Math.random() - 0.5);
            setShuffledCards(shuffled);
            setTimeout(() => setStage('reveal'), 1500);
        }, 500);
    };

    const resetTrick = () => {
        setStage('pick');
        setSelectedCard(null);
        setShuffledCards(cards);
    };

    return (
        <div className="trick-container">
            <button className="back-button" onClick={onBack}>← Back to Tricks</button>

            <div className="trick-header">
                <h1 className="trick-title">🃏 Pick a Card</h1>
            </div>

            <div className="trick-content">
                {stage === 'pick' && (
                    <>
                        <p className="instructions">Select any card and watch the magic happen!</p>
                        <div className="cards-container">
                            {cards.map((card, idx) => (
                                <div
                                    key={idx}
                                    className={`playing-card ${card.color}`}
                                    onClick={() => handleCardSelect(card)}
                                >
                                    <span>{card.value}{card.suit}</span>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {stage === 'shuffle' && (
                    <>
                        <p className="instructions">Shuffling the deck... 🎴</p>
                        <div className="cards-container" style={{ filter: 'blur(5px)', transition: 'all 0.5s' }}>
                            {shuffledCards.map((card, idx) => (
                                <div key={idx} className={`playing-card ${card.color}`}>
                                    <span>?</span>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {stage === 'reveal' && selectedCard && (
                    <>
                        <p className="reveal-text">✨ Your card is... ✨</p>
                        <div style={{ marginTop: 30 }}>
                            <div
                                className={`playing-card ${selectedCard.color} selected`}
                                style={{ width: 120, height: 180, fontSize: '3rem' }}
                            >
                                <span>{selectedCard.value}{selectedCard.suit}</span>
                            </div>
                        </div>
                        <p className="instructions" style={{ marginTop: 30 }}>
                            The {selectedCard.value} of {selectedCard.suit === '♠' ? 'Spades' : selectedCard.suit === '♥' ? 'Hearts' : selectedCard.suit === '♦' ? 'Diamonds' : 'Clubs'}!
                        </p>
                        <button className="magic-button" onClick={resetTrick} style={{ marginTop: 20 }}>
                            Try Again ✨
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
