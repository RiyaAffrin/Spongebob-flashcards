import { useState } from 'react'

function Card({ card }) {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleClick = () => {
    setIsFlipped(!isFlipped)
  }

  return (
    <div className="card" onClick={handleClick}>
      <p>{isFlipped ? card.answer : card.question}</p>
      <span className="hint">{isFlipped ? "Click to see question" : "Click to reveal answer"}</span>
    </div>
  )
}

export default Card