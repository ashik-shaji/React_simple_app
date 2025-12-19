import { useState } from 'react';

interface Props {
    onBack: () => void;
}

export function NumberPrediction({ onBack }: Props) {
    const [stage, setStage] = useState<'input' | 'thinking' | 'reveal'>('input');
    const [userNumber, setUserNumber] = useState('');
    const [prediction, setPrediction] = useState('');

    const makePrediction = () => {
        if (!userNumber || isNaN(Number(userNumber))) return;

        const num = parseInt(userNumber);

        // The "magic" prediction formula
        // (n * 2 + 10) / 2 - n = 5 always
        // But we'll pretend we're predicting something about their number

        setStage('thinking');

        setTimeout(() => {
            // Create a mystical prediction


            // Special 9 trick
            let product = num * 9;
            while (product > 9) {
                product = product.toString().split('').reduce((a, b) => a + parseInt(b), 0);
            }

            setPrediction(`Multiply ${num} × 9 = ${num * 9}. Add those digits together... keep going until you get a single digit... you get ${product}! \n\n(The answer is ALWAYS 9!) 🔮`);
            setStage('reveal');
        }, 2000);
    };

    const resetTrick = () => {
        setStage('input');
        setUserNumber('');
        setPrediction('');
    };

    return (
        <div className="trick-container">
            <button className="back-button" onClick={onBack}>← Back to Tricks</button>

            <div className="trick-header">
                <h1 className="trick-title">🔢 Number Prediction</h1>
            </div>

            <div className="trick-content">
                {stage === 'input' && (
                    <>
                        <p className="instructions">Enter any number from 1 to 99</p>
                        <p className="instructions">I will reveal its mystical secret!</p>

                        <input
                            type="number"
                            className="magic-input"
                            value={userNumber}
                            onChange={(e) => setUserNumber(e.target.value)}
                            placeholder="Enter a number..."
                            min="1"
                            max="99"
                            style={{ margin: '30px 0' }}
                        />

                        <button
                            className="magic-button"
                            onClick={makePrediction}
                            disabled={!userNumber || isNaN(Number(userNumber)) || Number(userNumber) < 1 || Number(userNumber) > 99}
                        >
                            Reveal the Magic! ✨
                        </button>
                    </>
                )}

                {stage === 'thinking' && (
                    <>
                        <p className="instructions">Consulting the mystical numbers...</p>
                        <div style={{ fontSize: '4rem', margin: '30px 0', animation: 'sparkle 0.5s ease-in-out infinite' }}>
                            🔮🔢🔮
                        </div>
                        <p className="instructions">Processing cosmic calculations...</p>
                    </>
                )}

                {stage === 'reveal' && (
                    <>
                        <p className="reveal-text">✨ The Prediction ✨</p>
                        <div style={{
                            background: 'rgba(139, 92, 246, 0.2)',
                            borderRadius: 20,
                            padding: 30,
                            margin: '30px 0',
                            maxWidth: 500,
                            textAlign: 'center'
                        }}>
                            <p style={{
                                color: '#a78bfa',
                                fontSize: '1.3rem',
                                lineHeight: 1.8,
                                whiteSpace: 'pre-line'
                            }}>
                                {prediction}
                            </p>
                        </div>
                        <button className="magic-button" onClick={resetTrick}>
                            Try Another Number 🔢
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
