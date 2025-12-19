import { useState } from 'react';

interface Props {
    onBack: () => void;
}

export function MindReader({ onBack }: Props) {
    const [stage, setStage] = useState<'intro' | 'think' | 'calculate' | 'reveal'>('intro');
    const [countdown, setCountdown] = useState(5);

    const startTrick = () => {
        setStage('think');
    };

    const continueToCalculate = () => {
        setStage('calculate');
    };

    const revealAnswer = () => {
        setStage('reveal');

        // Countdown effect
        let count = 5;
        const timer = setInterval(() => {
            count--;
            setCountdown(count);
            if (count === 0) {
                clearInterval(timer);
            }
        }, 1000);
    };

    const resetTrick = () => {
        setStage('intro');
        setCountdown(5);
    };

    return (
        <div className="trick-container">
            <button className="back-button" onClick={onBack}>← Back to Tricks</button>

            <div className="trick-header">
                <h1 className="trick-title">🧠 Mind Reader</h1>
            </div>

            <div className="trick-content">
                {stage === 'intro' && (
                    <>
                        <p className="instructions">I can read your mind through mathematics!</p>
                        <p className="instructions">Ready to be amazed?</p>
                        <button className="magic-button" onClick={startTrick}>
                            Begin the Magic 🔮
                        </button>
                    </>
                )}

                {stage === 'think' && (
                    <>
                        <div style={{ textAlign: 'center', maxWidth: 500 }}>
                            <p className="instructions">📌 Step 1: Think of any number between 1 and 10</p>
                            <p className="instructions">📌 Step 2: Multiply it by 2</p>
                            <p className="instructions">📌 Step 3: Add 8 to the result</p>
                            <p className="instructions">📌 Step 4: Divide by 2</p>
                            <p className="instructions">📌 Step 5: Subtract your original number</p>
                            <p className="instructions" style={{ marginTop: 30 }}>Got your final number?</p>
                        </div>
                        <button className="magic-button" onClick={continueToCalculate} style={{ marginTop: 20 }}>
                            I have my number! 🎯
                        </button>
                    </>
                )}

                {stage === 'calculate' && (
                    <>
                        <p className="instructions">Let me concentrate on your thoughts...</p>
                        <div style={{ fontSize: '4rem', margin: '30px 0' }}>🔮</div>
                        <p className="instructions">I'm sensing something...</p>
                        <button className="magic-button" onClick={revealAnswer} style={{ marginTop: 20 }}>
                            Reveal My Thought! ✨
                        </button>
                    </>
                )}

                {stage === 'reveal' && (
                    <>
                        {countdown > 0 ? (
                            <>
                                <p className="instructions">Reading your mind in...</p>
                                <div style={{ fontSize: '5rem', color: '#f59e0b', fontWeight: 700 }}>
                                    {countdown}
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="reveal-text">✨ Your number is... ✨</p>
                                <div style={{
                                    fontSize: '8rem',
                                    fontWeight: 800,
                                    color: '#f59e0b',
                                    textShadow: '0 0 30px rgba(245, 158, 11, 0.5)',
                                    margin: '20px 0'
                                }}>
                                    4
                                </div>
                                <p className="instructions">
                                    No matter what number you started with, the answer is always 4! 🎩✨
                                </p>
                                <button className="magic-button" onClick={resetTrick} style={{ marginTop: 20 }}>
                                    Try Again 🧠
                                </button>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
