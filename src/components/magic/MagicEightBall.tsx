import { useState } from 'react';

interface Props {
    onBack: () => void;
}

const answers = [
    "It is certain",
    "Without a doubt",
    "Yes definitely",
    "You may rely on it",
    "Most likely",
    "Outlook good",
    "Yes",
    "Signs point to yes",
    "Reply hazy, try again",
    "Ask again later",
    "Better not tell you now",
    "Cannot predict now",
    "Concentrate and ask again",
    "Don't count on it",
    "My reply is no",
    "My sources say no",
    "Outlook not so good",
    "Very doubtful"
];

export function MagicEightBall({ onBack }: Props) {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('Ask me anything...');
    const [isShaking, setIsShaking] = useState(false);
    const [hasAnswer, setHasAnswer] = useState(false);

    const askQuestion = () => {
        if (!question.trim()) return;

        setIsShaking(true);
        setHasAnswer(false);
        setAnswer('...');

        setTimeout(() => {
            const randomAnswer = answers[Math.floor(Math.random() * answers.length)];
            setAnswer(randomAnswer);
            setIsShaking(false);
            setHasAnswer(true);
        }, 2000);
    };

    const reset = () => {
        setQuestion('');
        setAnswer('Ask me anything...');
        setHasAnswer(false);
    };

    return (
        <div className="trick-container">
            <button className="back-button" onClick={onBack}>← Back to Tricks</button>

            <div className="trick-header">
                <h1 className="trick-title">🎱 Magic 8 Ball</h1>
            </div>

            <div className="trick-content">
                <p className="instructions">Ask a yes/no question and shake the magic ball!</p>

                <input
                    type="text"
                    className="magic-input"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Type your question..."
                    style={{ marginBottom: 30, minWidth: 350 }}
                    onKeyPress={(e) => e.key === 'Enter' && askQuestion()}
                />

                <div
                    className={`eight-ball ${isShaking ? 'shaking' : ''}`}
                    onClick={askQuestion}
                    style={{ cursor: 'pointer', marginBottom: 30 }}
                >
                    <div className="answer-window">
                        <span className="answer-text">
                            {isShaking ? '🔮' : answer}
                        </span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 15 }}>
                    <button
                        className="magic-button"
                        onClick={askQuestion}
                        disabled={!question.trim() || isShaking}
                    >
                        {isShaking ? 'Consulting...' : 'Shake the Ball! 🎱'}
                    </button>

                    {hasAnswer && (
                        <button
                            className="magic-button"
                            onClick={reset}
                            style={{ background: 'rgba(139, 92, 246, 0.3)' }}
                        >
                            Ask Another ✨
                        </button>
                    )}
                </div>

                {hasAnswer && (
                    <p style={{
                        marginTop: 30,
                        color: '#a78bfa',
                        fontStyle: 'italic',
                        textAlign: 'center'
                    }}>
                        "{question}"
                    </p>
                )}
            </div>
        </div>
    );
}
