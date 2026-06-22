import { useState } from 'react'

function Card({ card, onResult, onMaster }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [guess, setGuess] = useState('')
  const [status, setStatus] = useState('idle') 


  // ignores case, extra spaces, and punctuation
  const normalize = (text) =>
    text
      .toLowerCase()
      .trim()
      .replace(/[.,/#!$%^&*;:{}=\-_`~()'"?]/g, '')
      .replace(/\s+/g, ' ')

  const handleSubmit = () => {
    if (guess.trim() === '') return // ignore empty guesses
    const isCorrect = normalize(guess) === normalize(card.answer)
    setStatus(isCorrect ? 'correct' : 'incorrect')
    setIsFlipped(true)       // reveals answer after guessing
    onResult(isCorrect)      // tell App to update streak
  }


  
  const handleFlip = () => setIsFlipped(!isFlipped)

  return (
    <div className="card-area">
      <div className={`card ${status}`} onClick={handleFlip}>
        <p>{isFlipped ? card.answer : card.question}</p>
        <span className="hint">
          {isFlipped ? 'Click to see question' : 'Click to reveal answer'}
        </span>
      </div>

      <div className="guess-area">
        <input
          className="guess-input"
          type="text"
          placeholder="Type your guess..."
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />
        <button className="submit-btn" onClick={handleSubmit}>Submit</button>
      </div>

      {status === 'correct' && (
        <p className="feedback correct-text">✅ Correct!</p>
      )}
      {status === 'incorrect' && (
        <p className="feedback incorrect-text">❌ Not quite — answer shown above.</p>
      )}

      <button className="master-btn" onClick={onMaster}>⭐ Mark as mastered</button>
    </div>
  )
}

export default Card