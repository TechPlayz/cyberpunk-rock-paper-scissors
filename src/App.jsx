import { useState } from 'react'
import './App.css'

const choices = [
  { name: 'Rock', emoji: '✊' },
  { name: 'Paper', emoji: '🖐️' },
  { name: 'Scissors', emoji: '✌️' },
]

const aiTrashTalk = {
  playerWin: [
    'You got lucky in the neon storm.',
    'System integrity compromised, human detected.',
    'Nice strike. The city heard that one.',
    'Your reflexes are sharp, synth-fighter.',
  ],
  aiWin: [
    'Your code is trash.',
    'Too slow, street rat.',
    'I have a dozen backups, you have one hand.',
    'The grid favors me.',
  ],
  draw: [
    'We are in sync. Resetting fight pattern.',
    'Hands mirrored. Try again.',
    'Unstable output. Repeat sequence.',
    'The neon drift holds us both.',
  ],
}

function App() {
  const [playerHealth, setPlayerHealth] = useState(100)
  const [aiHealth, setAiHealth] = useState(100)
  const [message, setMessage] = useState('Lock in your move. Stay sharp.')
  const [aiMessage, setAiMessage] = useState('AI booting... ready to spar.')
  const [resultType, setResultType] = useState('ready')
  const [playerCombo, setPlayerCombo] = useState(0)
  const [aiCombo, setAiCombo] = useState(0)
  const [lastMove, setLastMove] = useState({ player: '', ai: '' })
  const [roundNumber, setRoundNumber] = useState(1)
  const [flashResult, setFlashResult] = useState(false)

  const gameOver = playerHealth <= 0 || aiHealth <= 0
  const winner = playerHealth <= 0 ? 'AI Overlord' : aiHealth <= 0 ? 'Neon Rebel' : null

  const randomItem = (list) => list[Math.floor(Math.random() * list.length)]

  const computeOutcome = (playerChoice, aiChoice) => {
    if (playerChoice === aiChoice) return 'draw'
    if (
      (playerChoice === 'Rock' && aiChoice === 'Scissors') ||
      (playerChoice === 'Paper' && aiChoice === 'Rock') ||
      (playerChoice === 'Scissors' && aiChoice === 'Paper')
    ) {
      return 'player'
    }
    return 'ai'
  }

  const getTrashTalk = (outcome) => {
    if (outcome === 'player') return randomItem(aiTrashTalk.playerWin)
    if (outcome === 'ai') return randomItem(aiTrashTalk.aiWin)
    return randomItem(aiTrashTalk.draw)
  }

  const resetMatch = () => {
    setPlayerHealth(100)
    setAiHealth(100)
    setMessage('Lock in your move. Stay sharp.')
    setAiMessage('AI reboot complete. Enter combat mode.')
    setResultType('ready')
    setPlayerCombo(0)
    setAiCombo(0)
    setLastMove({ player: '', ai: '' })
    setRoundNumber(1)
    setFlashResult(false)
  }

  const playRound = (choice) => {
    if (gameOver) return

    const aiChoice = randomItem(choices).name
    const outcome = computeOutcome(choice, aiChoice)
    const critical = Math.random() < 0.22
    const baseDamage = 16
    const damage = critical ? baseDamage * 2 : baseDamage

    setLastMove({ player: choice, ai: aiChoice })
    setFlashResult(true)
    window.setTimeout(() => setFlashResult(false), 400)

    if (outcome === 'player') {
      setAiHealth((current) => Math.max(0, current - damage))
      setPlayerCombo((combo) => combo + 1)
      setAiCombo(0)
      setMessage(`${critical ? 'CRITICAL STRIKE! ' : ''}${choice} shreds ${aiChoice}.`)
      setAiMessage(getTrashTalk('player'))
      setResultType('player')
    } else if (outcome === 'ai') {
      setPlayerHealth((current) => Math.max(0, current - damage))
      setAiCombo((combo) => combo + 1)
      setPlayerCombo(0)
      setMessage(`${critical ? 'AI CRITICAL HIT! ' : ''}${aiChoice} beats ${choice}.`)
      setAiMessage(getTrashTalk('ai'))
      setResultType('ai')
    } else {
      setPlayerCombo(0)
      setAiCombo(0)
      setMessage(`${choice} locks with ${aiChoice}. The round is a draw.`)
      setAiMessage(getTrashTalk('draw'))
      setResultType('draw')
    }

    setRoundNumber((current) => current + 1)
  }

  const healthWidth = (value) => `${Math.max(0, value)}%`

  return (
    <div className="app-shell">
      <div className="overlay-layer"></div>
      <main className="arena">
        <header className="hero-panel">
          <div>
            <p className="eyebrow">CYBERPUNK ARENA</p>
            <h1>Rock Paper Scissors</h1>
            <p className="subtitle">
              Player vs AI in a neon duel of reflexes, combo streaks, and critical strikes.
            </p>
          </div>
          <button className="ghost-button" onClick={resetMatch}>
            Restart Match
          </button>
        </header>

        <section className="status-grid">
          <div className="status-card player-card">
            <div className="status-head">
              <span>NEON REBEL</span>
              <strong>{playerHealth}HP</strong>
            </div>
            <div className="health-bar">
              <span className="health-fill player-fill" style={{ width: healthWidth(playerHealth) }}></span>
            </div>
            <p className="combo-text">
              {playerCombo > 0 ? `Combo Streak x${playerCombo}` : 'Ready to strike'}
            </p>
          </div>

          <div className="result-card">
            <div className="result-header">
              <span>ROUND {roundNumber}</span>
              <span className="result-outcome">{winner ? 'MATCH OVER' : 'ENGAGED'}</span>
            </div>
            <div className={`result-text ${flashResult ? 'animate' : ''}`}>
              {winner ? `${winner} wins the duel.` : message}
            </div>
            <div className="move-row">
              <div className="move-chip">
                <span>PLAYER</span>
                <strong>{lastMove.player || '—'}</strong>
              </div>
              <div className="move-chip ai-chip">
                <span>AI</span>
                <strong>{lastMove.ai || '—'}</strong>
              </div>
            </div>
            <p className="ai-talk">AI: {aiMessage}</p>
          </div>

          <div className="status-card ai-card">
            <div className="status-head">
              <span>AI OVERLORD</span>
              <strong>{aiHealth}HP</strong>
            </div>
            <div className="health-bar">
              <span className="health-fill ai-fill" style={{ width: healthWidth(aiHealth) }}></span>
            </div>
            <p className="combo-text">
              {aiCombo > 0 ? `AI Rampage x${aiCombo}` : 'Scanning...'}
            </p>
          </div>
        </section>

        <section className="choice-panel">
          <p className="choice-label">Choose your strike</p>
          <div className="choice-row">
            {choices.map((option) => (
              <button key={option.name} className="choice-button" onClick={() => playRound(option.name)} disabled={gameOver}>
                <span className="choice-emoji">{option.emoji}</span>
                <span>{option.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="footer-panel">
          <div className="hint-card">
            <p className="hint-title">Tactical edge</p>
            <p>Critical hits appear randomly. Keep your streak alive and hit the AI before it adapts.</p>
          </div>
          <div className="tech-card">
            <p className="hint-title">System</p>
            <p>Dark neon visuals, hover glow, and smooth responsive layout built in React.</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
