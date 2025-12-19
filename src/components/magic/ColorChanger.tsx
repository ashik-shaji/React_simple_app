import { useState, useEffect } from 'react';

interface Props {
    onBack: () => void;
}

const colors = [
    { name: 'Ruby Red', hex: '#dc2626' },
    { name: 'Sapphire Blue', hex: '#2563eb' },
    { name: 'Emerald Green', hex: '#16a34a' },
    { name: 'Amethyst Purple', hex: '#9333ea' },
    { name: 'Topaz Gold', hex: '#ca8a04' },
    { name: 'Onyx Black', hex: '#1f2937' },
];

export function ColorChanger({ onBack }: Props) {
    const [currentColor, setCurrentColor] = useState(colors[0]);
    const [isChanging, setIsChanging] = useState(false);
    const [autoMode, setAutoMode] = useState(false);

    useEffect(() => {
        if (!autoMode) return;

        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * colors.length);
            setCurrentColor(colors[randomIndex]);
        }, 1000);

        return () => clearInterval(interval);
    }, [autoMode]);

    const changeColor = () => {
        setIsChanging(true);

        // Rapid color changes before landing on final
        let changes = 0;
        const maxChanges = 10;

        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * colors.length);
            setCurrentColor(colors[randomIndex]);
            changes++;

            if (changes >= maxChanges) {
                clearInterval(interval);
                setIsChanging(false);
            }
        }, 100);
    };

    return (
        <div className="trick-container">
            <button className="back-button" onClick={onBack}>← Back to Tricks</button>

            <div className="trick-header">
                <h1 className="trick-title">🎨 Color Changer</h1>
            </div>

            <div className="trick-content">
                <p className="instructions">Watch the colors transform before your eyes!</p>

                <div
                    className="color-box"
                    style={{
                        backgroundColor: currentColor.hex,
                        margin: '40px auto',
                        transition: isChanging ? 'none' : 'all 0.5s ease'
                    }}
                />

                <p style={{
                    color: currentColor.hex,
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    textShadow: '0 0 20px currentColor',
                    margin: '20px 0'
                }}>
                    {currentColor.name}
                </p>

                <div style={{ display: 'flex', gap: 15, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 30 }}>
                    <button
                        className="magic-button"
                        onClick={changeColor}
                        disabled={isChanging || autoMode}
                    >
                        {isChanging ? 'Transforming...' : 'Transform! ✨'}
                    </button>

                    <button
                        className="magic-button"
                        onClick={() => setAutoMode(!autoMode)}
                        style={{
                            background: autoMode
                                ? 'linear-gradient(135deg, #dc2626, #ea580c)'
                                : 'rgba(139, 92, 246, 0.3)'
                        }}
                    >
                        {autoMode ? 'Stop Auto 🛑' : 'Auto Mode 🔄'}
                    </button>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                    {colors.map((color) => (
                        <button
                            key={color.name}
                            onClick={() => !autoMode && setCurrentColor(color)}
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                backgroundColor: color.hex,
                                border: currentColor.name === color.name ? '3px solid white' : 'none',
                                cursor: autoMode ? 'not-allowed' : 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
                            }}
                            title={color.name}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
