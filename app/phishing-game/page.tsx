"use client"
import { useEffect, useRef, useState } from "react"

const clues = [
  {
    id: 'sender',
    text: 'support@paypal1-alerts.com',
    display: <span className="clue-phrase" data-id="sender" title="Suspicious sender domain (misspelled PayPal)">support@<b>paypal1</b>-alerts.com</span>,
    isPhishing: true,
    checklist: 'Suspicious sender domain',
  },
  {
    id: 'subject',
    text: 'Urgent: Account Access Suspended',
    display: <span className="clue-phrase" data-id="subject" title="Urgency and threat of suspension"><b>Urgent</b>: Account Access <b>Suspended</b></span>,
    isPhishing: true,
    checklist: 'Urgent subject line',
  },
  {
    id: 'greeting',
    text: 'Dear Customer,',
    display: <span className="clue-phrase" data-id="greeting" title="Generic greeting (not personalized)">Dear Customer,</span>,
    isPhishing: true,
    checklist: 'Generic greeting',
  },
  {
    id: 'link',
    text: 'https://paypall-alerts.com/verify',
    display: <span className="clue-phrase" data-id="link" title="Fake/suspicious link" style={{color:'#00fff7',textDecoration:'underline',fontWeight:700,filter:'drop-shadow(0 0 4px #00fff7)'}}>https://paypall-alerts.com/verify</span>,
    isPhishing: true,
    checklist: 'Suspicious link',
  },
  {
    id: 'deadline',
    text: '24 hours will result in permanent suspension.',
    display: <span className="clue-phrase" data-id="deadline" title="Time pressure and threat"><b className="highlight">24 hours</b> will result in <b>permanent suspension</b>.</span>,
    isPhishing: true,
    checklist: 'Time pressure/threat',
  },
]
const REQUIRED_COUNT = clues.length

function formatTime(sec: number) {
  const min = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${min}:${s}`
}

function getRank(timer: number) {
  if (timer <= 20) return { label: 'Gold', className: 'gold' }
  if (timer <= 40) return { label: 'Silver', className: 'silver' }
  return { label: 'Bronze', className: 'bronze' }
}

export default function PhishingGame() {
  const [found, setFound] = useState<string[]>([])
  const [incorrect, setIncorrect] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [timer, setTimer] = useState(0)
  const [active, setActive] = useState(false) // default to false
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null)
  const [gameStarted, setGameStarted] = useState(false)
  const confettiRef = useRef<HTMLDivElement>(null)

  // Timer logic
  useEffect(() => {
    if (!active || !gameStarted) return
    const id = setInterval(() => setTimer(t => t + 1), 1000)
    setIntervalId(id)
    return () => clearInterval(id)
  }, [active, gameStarted])

  // Stop timer on win
  useEffect(() => {
    if (found.length === REQUIRED_COUNT && gameStarted) {
      setActive(false)
      if (intervalId) clearInterval(intervalId)
      setTimeout(() => setModalOpen(true), 600)
      setTimeout(() => launchConfetti(), 900)
    }
  }, [found, gameStarted])

  function handleClueClick(id: string, isPhishing: boolean) {
    if (!active || !gameStarted || found.includes(id)) return
    if (isPhishing) {
      setFound(prev => [...prev, id])
    } else {
      setIncorrect(id)
      setTimeout(() => setIncorrect(null), 700)
    }
  }

  function resetGame() {
    setFound([])
    setIncorrect(null)
    setModalOpen(false)
    setTimer(0)
    setActive(false)
    setGameStarted(false)
    if (confettiRef.current) confettiRef.current.innerHTML = ''
  }

  function launchConfetti() {
    if (!confettiRef.current) return
    confettiRef.current.innerHTML = ''
    const colors = [
      '#00fff7', '#39ff14', '#b2fefa', '#e0f7fa', '#fff', '#ff1744', '#00e6ff',
    ]
    for (let i = 0; i < 36; i++) {
      const el = document.createElement('div')
      el.className = 'confetti-piece'
      el.style.background = colors[Math.floor(Math.random() * colors.length)]
      el.style.left = Math.random() * 95 + '%'
      el.style.top = Math.random() * 10 + '%'
      el.style.transform = `rotate(${Math.random() * 360}deg)`
      el.style.animationDelay = Math.random() * 0.7 + 's'
      confettiRef.current.appendChild(el)
    }
  }

  const rank = getRank(timer)

  return (
    <div className="relative">
      {/* Overlay with blur and start button */}
      {!gameStarted && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
          <button
            className="px-8 py-4 bg-green-500 text-black text-2xl font-bold rounded-lg shadow-lg hover:bg-green-400 transition"
            onClick={() => { setGameStarted(true); setActive(true); }}
          >
            Start Game
          </button>
        </div>
      )}
      {/* Game content, blurred if not started */}
      <div className={gameStarted ? '' : 'filter blur-sm pointer-events-none select-none'}>
        <div className="phishing-game-container">
          {/* Left Panel: Terminal Email */}
          <div className="left-panel terminal-card">
            <div className="email-header-bar">
              <span className="circle red"></span>
              <span className="circle yellow"></span>
              <span className="circle green"></span>
              <span className="email-title"><i className="fa-solid fa-envelope"></i> Inbox</span>
            </div>
            <div className="fake-email-body">
              <div className="email-from-row">
                <span className="email-label">From:</span> <span
                  className={`clue-phrase${found.includes('sender') ? ' found' : ''}${incorrect === 'sender' ? ' incorrect' : ''}`}
                  tabIndex={0}
                  onClick={() => handleClueClick('sender', clues[0].isPhishing)}
                >
                  {clues[0].display}
                </span>
              </div>
              <div className="email-subject-row">
                <span className="email-label">Subject:</span> <span
                  className={`clue-phrase${found.includes('subject') ? ' found' : ''}${incorrect === 'subject' ? ' incorrect' : ''}`}
                  tabIndex={0}
                  onClick={() => handleClueClick('subject', clues[1].isPhishing)}
                >
                  {clues[1].display}
                </span>
              </div>
              <div className="email-body-row">
                <span
                  className={`clue-phrase${found.includes('greeting') ? ' found' : ''}${incorrect === 'greeting' ? ' incorrect' : ''}`}
                  tabIndex={0}
                  onClick={() => handleClueClick('greeting', clues[2].isPhishing)}
                >
                  {clues[2].display}
                </span>
                <br /><br />
                We have noticed suspicious activity in your PayPal account. For your protection, your account has been temporarily suspended.<br /><br />
                Please verify your account immediately by clicking the link below:<br />
                <span
                  className={`clue-phrase${found.includes('link') ? ' found' : ''}${incorrect === 'link' ? ' incorrect' : ''}`}
                  tabIndex={0}
                  onClick={() => handleClueClick('link', clues[3].isPhishing)}
                >
                  {clues[3].display}
                </span>
                <br /><br />
                <span
                  className={`clue-phrase${found.includes('deadline') ? ' found' : ''}${incorrect === 'deadline' ? ' incorrect' : ''}`}
                  tabIndex={0}
                  onClick={() => handleClueClick('deadline', clues[4].isPhishing)}
                >
                  {clues[4].display}
                </span>
                <br /><br />Sincerely,<br />PayPal Security Team
              </div>
            </div>
          </div>
          {/* Right Panel: Clue Board */}
          <div className="right-panel clue-board">
            <div className="clue-header">
              <span className="icon">🕵️‍♂️</span> <span className="clue-title">Spot the Phishing Clues</span>
            </div>
            <div className="rank-timer">
              <span className={`rank-badge ${rank.className}`}>{rank.label}</span>
              <span className="timer">{formatTime(timer)}</span>
            </div>
            <div className="progress-section">
              <div className="progress-label"><span>{found.length}</span> / <span>{REQUIRED_COUNT}</span> clues found</div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: `${(found.length / REQUIRED_COUNT) * 100}%` }} />
              </div>
            </div>
            <ul className="clue-checklist">
              {clues.map(clue => (
                <li key={clue.id} className={found.includes(clue.id) ? "found" : ""}>
                  {found.includes(clue.id)
                    ? <i className="fa-solid fa-check"></i>
                    : null}
                  {clue.checklist}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Confetti */}
        <div ref={confettiRef} className="confetti-container" />
        {/* Modal for win */}
        {modalOpen && (
          <div className="modal active">
            <div className="modal-content">
              <div className="confetti" ref={confettiRef}></div>
              <h2><span className="icon">🎉</span> Great job!</h2>
              <p>
                You found all the phishing traps in this email in <b>{formatTime(timer)}</b>.<br />Stay vigilant, cyber detective! 🕵️‍♂️<br />
                <span>+{100 + Math.max(0, 60 - timer)} XP</span>
              </p>
              <button className="neon-btn" onClick={resetGame}>
                Play Again
              </button>
            </div>
          </div>
        )}
      </div>
      {/* CSS styles ported from phishing-game.css */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <style jsx global>{`
        body {
          background: #0f2027;
          color: #e0f7fa;
          font-family: 'Fira Mono', 'Consolas', monospace;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
        .phishing-game-container {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 3fr 2fr;
          gap: 2.5rem;
          max-width: 1100px;
          margin: 3rem auto;
          background: rgba(30,40,60,0.85);
          border-radius: 2rem;
          box-shadow: 0 8px 32px 0 rgba(31,38,135,0.37);
          border: 1.5px solid rgba(0,255,255,0.18);
          padding: 2.5rem;
          backdrop-filter: blur(12px);
        }
        @media (max-width: 900px) {
          .phishing-game-container {
            grid-template-columns: 1fr;
            padding: 1.2rem;
            gap: 1.2rem;
          }
          .right-panel {
            position: sticky;
            top: 0;
            z-index: 2;
          }
        }
        .terminal-card {
          background: rgba(20,30,40,0.95);
          border-radius: 1.5rem;
          box-shadow: 0 4px 24px 0 rgba(0,255,255,0.10);
          border: 1.5px solid rgba(0,255,255,0.10);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .email-header-bar {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(0,255,255,0.10);
          border-bottom: 1.5px solid rgba(0,255,255,0.10);
          padding: 0.7rem 1rem;
        }
        .circle {
          width: 12px; height: 12px; border-radius: 50%; display: inline-block;
          margin-right: 0.3rem;
        }
        .circle.red { background: #ff1744; }
        .circle.yellow { background: #ffea00; }
        .circle.green { background: #39ff14; }
        .email-title {
          color: #00fff7;
          font-weight: 700;
          margin-left: 1rem;
          font-size: 1.1rem;
          letter-spacing: 0.03em;
        }
        .fake-email-body {
          padding: 2rem 1.5rem 1.5rem 1.5rem;
          color: #e0f7fa;
          font-size: 1.08rem;
          line-height: 1.7;
          min-height: 320px;
          max-height: 60vh;
          overflow-y: auto;
        }
        @media (max-width: 600px) {
          .fake-email-body {
            padding: 1rem 0.5rem;
            font-size: 1rem;
            min-height: 200px;
            max-height: 50vh;
          }
        }
        .right-panel.clue-board {
          background: rgba(20,30,40,0.95);
          border-radius: 1.5rem;
          box-shadow: 0 4px 24px 0 rgba(0,255,255,0.10);
          border: 1.5px solid rgba(0,255,255,0.10);
          padding: 2rem 1.5rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          min-width: 0;
          position: relative;
          overflow: hidden;
          justify-content: flex-start;
        }
        .clue-header {
          font-size: 1.3rem;
          color: #00fff7;
          font-weight: 700;
          margin-bottom: 0.7rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .rank-timer {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          margin-bottom: 1rem;
        }
        .rank-badge {
          background: linear-gradient(90deg, #b08d57 0%, #ffd700 100%);
          color: #222;
          font-weight: 700;
          border-radius: 0.7em;
          padding: 0.3em 1em;
          font-size: 1.05em;
          box-shadow: 0 0 8px #ffd700;
          letter-spacing: 0.03em;
        }
        .rank-badge.silver {
          background: linear-gradient(90deg, #bfc1c2 0%, #e0e0e0 100%);
          box-shadow: 0 0 8px #bfc1c2;
        }
        .rank-badge.gold {
          background: linear-gradient(90deg, #ffd700 0%, #fff700 100%);
          box-shadow: 0 0 12px #ffd700;
        }
        .timer {
          color: #00fff7;
          font-family: inherit;
          font-size: 1.1em;
          font-weight: 700;
          letter-spacing: 0.04em;
        }
        .progress-section {
          margin-bottom: 1.2rem;
        }
        .progress-label {
          color: #00fff7;
          font-size: 0.98rem;
          margin-bottom: 0.4rem;
          opacity: 0.8;
        }
        .progress-bar-bg {
          width: 100%;
          height: 12px;
          background: rgba(0,255,255,0.10);
          border-radius: 8px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #00fff7 0%, #39ff14 100%);
          border-radius: 8px;
          transition: width 0.3s;
        }
        .clue-checklist {
          list-style: none;
          padding: 0;
          margin: 0 0 1.2rem 0;
        }
        .clue-checklist li {
          color: #b2fefa;
          font-size: 1.05rem;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.7em;
          transition: color 0.2s;
        }
        .clue-checklist li.found {
          color: #39ff14;
          text-shadow: 0 0 8px #39ff14;
        }
        .clue-checklist li .fa-check {
          color: #39ff14;
          margin-right: 0.3em;
        }
        .clue-checklist li .fa-xmark {
          color: #ff1744;
          margin-right: 0.3em;
        }
        .clue-tip {
          color: #b2fefa;
          font-size: 0.98rem;
          opacity: 0.7;
        }
        .clue-phrase {
          cursor: pointer;
          border-radius: 0.5em;
          transition: box-shadow 0.2s, outline 0.2s, background 0.2s, transform 0.2s;
          outline: 2px solid transparent;
          position: relative;
        }
        .clue-phrase:hover {
          outline: 2px solid #00fff7;
          box-shadow: 0 0 0 2px #00fff7, 0 0 8px 2px #39ff14;
          background: rgba(0,255,255,0.08);
        }
        .clue-phrase.found {
          outline: 2px solid #39ff14 !important;
          box-shadow: 0 0 0 2px #39ff14, 0 0 12px 2px #00fff7;
          background: rgba(57,255,20,0.10);
          animation: clue-bounce 0.4s;
        }
        .clue-phrase.incorrect {
          outline: 2px solid #ff1744 !important;
          box-shadow: 0 0 0 2px #ff1744, 0 0 8px 2px #ff1744;
          background: rgba(255,23,68,0.10);
          animation: shake 0.5s;
        }
        @keyframes clue-bounce {
          0% { transform: scale(0.9); }
          60% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        @keyframes shake {
          0% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
          100% { transform: translateX(0); }
        }
        .highlight {
          color: #ffea00;
          font-weight: 700;
        }
        .modal {
          position: fixed;
          z-index: 9999;
          left: 0; top: 0; right: 0; bottom: 0;
          background: rgba(10, 20, 30, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.7s;
        }
        .modal-content {
          background: rgba(30, 40, 60, 0.95);
          border-radius: 2rem;
          padding: 2.5rem 2.5rem 2rem 2.5rem;
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
          border: 2px solid #00fff7;
          text-align: center;
          position: relative;
          min-width: 320px;
          max-width: 90vw;
          overflow: hidden;
        }
        .modal-content h2 {
          color: #39ff14;
          font-size: 2.2rem;
          margin-bottom: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.7rem;
        }
        .modal-content p {
          color: #e0f7fa;
          font-size: 1.15rem;
          margin-bottom: 1.5rem;
        }
        .neon-btn {
          background: linear-gradient(90deg, #00fff7 0%, #39ff14 100%);
          color: #0f2027;
          font-weight: 700;
          font-size: 1.1rem;
          border: none;
          border-radius: 0.8rem;
          padding: 0.7rem 2rem;
          box-shadow: 0 0 16px 2px #00fff7, 0 2px 12px 0 #39ff14;
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.2s, background 0.2s;
          outline: none;
          margin-top: 0.5rem;
          text-shadow: 0 0 8px #00fff7;
        }
        .neon-btn:hover {
          background: linear-gradient(90deg, #39ff14 0%, #00fff7 100%);
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 0 32px 4px #00fff7, 0 2px 16px 0 #39ff14;
        }
        .confetti {
          position: absolute;
          left: 0; top: 0; width: 100%; height: 100%;
          pointer-events: none;
          z-index: 10;
        }
        .confetti-piece {
          position: absolute;
          width: 12px; height: 12px;
          border-radius: 3px;
          opacity: 0.85;
          animation: confetti-fall 1.7s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes confetti-fall {
          0% { transform: translateY(-40px) rotate(0deg); opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(320px) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
} 