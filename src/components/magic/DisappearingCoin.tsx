import { useState } from 'react';

interface Props {
    onBack: () => void;
}

export function DisappearingCoin({ onBack }: Props) {
    const [isVisible, setIsVisible] = useState(true);
    const [handPosition, setHandPosition] = useState<'open' | 'closed' | 'magic'>('open');

    const performTrick = () => {
        // Close hand
        setHandPosition('closed');

        setTimeout(() => {
            // Magic gesture
            setHandPosition('magic');

            setTimeout(() => {
                // Coin disappears
                setIsVisible(false);

                setTimeout(() => {
                    setHandPosition('open');
                }, 500);
            }, 1000);
        }, 1000);
    };

    const bringBack = () => {
        setHandPosition('magic');

        setTimeout(() => {
            setIsVisible(true);
            setHandPosition('open');
        }, 1000);
    };

    const resetTrick = () => {
        setIsVisible(true);
        setHandPosition('open');
    };

    return (
        <div className="trick-container">
            <button className="back-button" onClick={onBack}>← Back to Tricks</button>

            <div className="trick-header">
                <h1 className="trick-title">🪙 Disappearing Coin</h1>
            </div>

            <div className="trick-content">
                <p className="instructions">
                    {isVisible
                        ? 'Watch the coin carefully...'
                        : 'The coin has vanished into thin air!'}
                </p>

                <div style={{ margin: '40px 0', textAlign: 'center' }}>
                    {/* Hand gesture indicator */}
                    <div style={{ fontSize: '3rem', marginBottom: 20 }}>
                        {handPosition === 'open' && '🖐️'}
                        {handPosition === 'closed' && '✊'}
                        {handPosition === 'magic' && '🤏✨'}
                    </div>

                    {/* Coin */}
                    <div className={`coin ${isVisible ? 'visible' : 'hidden'}`}>
                        💰
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 15, flexWrap: 'wrap', justifyContent: 'center' }}>
                    {isVisible ? (
                        <button className="magic-button" onClick={performTrick}>
                            Make it Disappear! 🪄
                        </button>
                    ) : (
                        <>
                            <button className="magic-button" onClick={bringBack}>
                                Bring it Back! ✨
                            </button>
                            <button
                                className="magic-button"
                                onClick={resetTrick}
                                style={{ background: 'rgba(139, 92, 246, 0.3)' }}
                            >
                                Reset
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
