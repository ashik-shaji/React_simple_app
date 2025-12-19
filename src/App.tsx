import { useState } from 'react'
import './App.css'

// Magic Trick Components
import { CardTrick } from './components/magic/CardTrick'
import { MindReader } from './components/magic/MindReader'
import { DisappearingCoin } from './components/magic/DisappearingCoin'
import { NumberPrediction } from './components/magic/NumberPrediction'
import { ColorChanger } from './components/magic/ColorChanger'
import { MagicEightBall } from './components/magic/MagicEightBall'

type TrickType = 'home' | 'card' | 'mind' | 'coin' | 'number' | 'color' | 'eightball'

function App() {
  const [currentTrick, setCurrentTrick] = useState<TrickType>('home')

  const tricks = [
    { id: 'card' as TrickType, name: '🃏 Card Trick', desc: 'Pick a card, any card!' },
    { id: 'mind' as TrickType, name: '🧠 Mind Reader', desc: 'I can read your thoughts' },
    { id: 'coin' as TrickType, name: '🪙 Disappearing Coin', desc: 'Now you see it...' },
    { id: 'number' as TrickType, name: '🔢 Number Prediction', desc: 'I know your number' },
    { id: 'color' as TrickType, name: '🎨 Color Changer', desc: 'Magic color transformation' },
    { id: 'eightball' as TrickType, name: '🎱 Magic 8 Ball', desc: 'Ask the mystic orb' },
  ]

  const renderTrick = () => {
    switch (currentTrick) {
      case 'card': return <CardTrick onBack={() => setCurrentTrick('home')} />
      case 'mind': return <MindReader onBack={() => setCurrentTrick('home')} />
      case 'coin': return <DisappearingCoin onBack={() => setCurrentTrick('home')} />
      case 'number': return <NumberPrediction onBack={() => setCurrentTrick('home')} />
      case 'color': return <ColorChanger onBack={() => setCurrentTrick('home')} />
      case 'eightball': return <MagicEightBall onBack={() => setCurrentTrick('home')} />
      default: return null
    }
  }

  if (currentTrick !== 'home') {
    return <div className="app">{renderTrick()}</div>
  }

  return (
    <div className="app">
      <div className="magic-home">
        <div className="magic-header">
          <h1 className="magic-title">
            <span className="sparkle">✨</span>
            Magic Tricks
            <span className="sparkle">✨</span>
          </h1>
          <p className="magic-subtitle">Choose a trick and prepare to be amazed!</p>
        </div>

        <div className="tricks-grid">
          {tricks.map((trick) => (
            <button
              key={trick.id}
              className="trick-card"
              onClick={() => setCurrentTrick(trick.id)}
            >
              <span className="trick-icon">{trick.name.split(' ')[0]}</span>
              <h3 className="trick-name">{trick.name.slice(2)}</h3>
              <p className="trick-desc">{trick.desc}</p>
            </button>
          ))}
        </div>

        <div className="magic-footer">
          <p>🎩 Wave your mouse like a wand 🪄</p>
        </div>
      </div>
    </div>
  )
}

export default App
