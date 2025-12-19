import React from 'react';
import type { Difficulty } from '../utils/sudokuGenerator';
import './GameHeader.css';

interface GameHeaderProps {
    difficulty: Difficulty | null;
    elapsedTime: number;
    hintsUsed: number;
    isPaused: boolean;
    isComplete: boolean;
    onNewGame: (difficulty: Difficulty) => void;
    onPause: () => void;
    onAutoNotes: () => void;
    onClearNotes: () => void;
    onSolve: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
    difficulty,
    elapsedTime,
    hintsUsed,
    isPaused,
    isComplete,
    onNewGame,
    onPause,
    onAutoNotes,
    onClearNotes,
    onSolve
}) => {
    // Format time with nested conditionals
    const formatTime = (seconds: number): string => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        let timeString = '';

        if (hours > 0) {
            if (hours < 10) {
                timeString += '0' + hours + ':';
            } else {
                timeString += hours + ':';
            }
        }

        if (minutes < 10) {
            timeString += '0' + minutes;
        } else {
            timeString += minutes;
        }

        timeString += ':';

        if (secs < 10) {
            timeString += '0' + secs;
        } else {
            timeString += secs;
        }

        return timeString;
    };

    // Get difficulty color based on level
    const getDifficultyColor = (diff: Difficulty): string => {
        if (diff === 'easy') {
            return '#4CAF50';
        } else if (diff === 'medium') {
            return '#2196F3';
        } else if (diff === 'hard') {
            return '#FF9800';
        } else {
            return '#E91E63';
        }
    };

    // Get difficulty label
    const getDifficultyLabel = (diff: Difficulty): string => {
        if (diff === 'easy') {
            return 'Easy';
        } else if (diff === 'medium') {
            return 'Medium';
        } else if (diff === 'hard') {
            return 'Hard';
        } else {
            return 'Expert';
        }
    };

    return (
        <div className="game-header">
            <div className="header-top">
                <h1 className="game-title">
                    <span className="title-icon">🧩</span>
                    Sudoku
                </h1>

                {difficulty && (
                    <div className="game-stats">
                        <div
                            className="stat difficulty"
                            style={{ '--difficulty-color': getDifficultyColor(difficulty) } as React.CSSProperties}
                        >
                            <span className="stat-label">Difficulty</span>
                            <span className="stat-value">{getDifficultyLabel(difficulty)}</span>
                        </div>

                        <div className="stat timer">
                            <span className="stat-label">Time</span>
                            <span className="stat-value">{formatTime(elapsedTime)}</span>
                        </div>

                        <div className="stat hints">
                            <span className="stat-label">Hints</span>
                            <span className="stat-value">{hintsUsed}</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="header-controls">
                <div className="difficulty-buttons">
                    <span className="control-label">New Game:</span>
                    <button
                        className="diff-btn easy"
                        onClick={() => onNewGame('easy')}
                    >
                        Easy
                    </button>
                    <button
                        className="diff-btn medium"
                        onClick={() => onNewGame('medium')}
                    >
                        Medium
                    </button>
                    <button
                        className="diff-btn hard"
                        onClick={() => onNewGame('hard')}
                    >
                        Hard
                    </button>
                    <button
                        className="diff-btn expert"
                        onClick={() => onNewGame('expert')}
                    >
                        Expert
                    </button>
                </div>

                {difficulty && (
                    <div className="game-controls">
                        <button
                            className={`control-btn ${isPaused ? 'paused' : ''}`}
                            onClick={onPause}
                            disabled={isComplete}
                        >
                            {isPaused ? '▶️ Resume' : '⏸️ Pause'}
                        </button>

                        <button
                            className="control-btn"
                            onClick={onAutoNotes}
                            disabled={isComplete || isPaused}
                        >
                            📝 Auto Notes
                        </button>

                        <button
                            className="control-btn"
                            onClick={onClearNotes}
                            disabled={isComplete || isPaused}
                        >
                            🗑️ Clear Notes
                        </button>

                        <button
                            className="control-btn solve"
                            onClick={onSolve}
                            disabled={isComplete || isPaused}
                        >
                            ✨ Solve
                        </button>
                    </div>
                )}
            </div>

            {isComplete && (
                <div className="completion-banner">
                    <span className="completion-icon">🎉</span>
                    <span className="completion-text">
                        Congratulations! Puzzle completed in {formatTime(elapsedTime)}
                        {hintsUsed > 0 && ` with ${hintsUsed} hint${hintsUsed > 1 ? 's' : ''}`}!
                    </span>
                </div>
            )}
        </div>
    );
};

export default GameHeader;
