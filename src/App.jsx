import { useState } from 'react'
import Header from './components/Header'
import Card from './components/Card'
import './App.css'

const initialCards = [
  { question: "What is SpongeBob's last name?", answer: "SquarePants" },
  { question: "Where does SpongeBob live?", answer: "In a pineapple under the sea" },
  { question: "What is the name of the restaurant SpongeBob works at?", answer: "The Krusty Krab" },
  { question: "What is SpongeBob's pet snail's name?", answer: "Gary" },
  { question: "Who is SpongeBob's best friend?", answer: "Patrick Star" },
  { question: "What does SpongeBob want to be?", answer: "A fry cook" },
  { question: "What city does SpongeBob live in?", answer: "Bikini Bottom" },
  { question: "Who is SpongeBob's grumpy neighbor?", answer: "Squidward Tentacles" },
  { question: "What is the name of the secret Krabby Patty formula's rival restaurant?", answer: "The Chum Bucket" },
  { question: "Who owns the Chum Bucket?", answer: "Plankton" },
  { question: "What is Mr. Krabs' first name?", answer: "Eugene" },
  { question: "What does Gary say instead of talking?", answer: "Meow" },
]

function App() {
  const [deck, setDeck] = useState(initialCards)      // current cards 
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentStreak, setCurrentStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)

  const currentCard = deck[currentIndex]

  // called by Card when guess is submitted
  const handleResult = (isCorrect) => {
    if (isCorrect) {
      const newStreak = currentStreak + 1
      setCurrentStreak(newStreak)
      if (newStreak > longestStreak) setLongestStreak(newStreak)
    } else {
      setCurrentStreak(0)
    }
  }

  const handleNext = () => {
    if (currentIndex < deck.length - 1) setCurrentIndex(currentIndex + 1)
  }

  const handleBack = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1)
  }

  const handleShuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5)
    setDeck(shuffled)
    setCurrentIndex(0)
  }

  const handleMaster = () => {
    const newDeck = deck.filter((_, i) => i !== currentIndex)
    setDeck(newDeck)
    if (currentIndex >= newDeck.length) {
      setCurrentIndex(Math.max(0, newDeck.length - 1))
    }
  }

  // all cards mastered
  if (deck.length === 0) {
    return (
      <div className="app">
        <Header
          title="SpongeBob Trivia! 🧽"
          description="Are ya ready kids?"
          totalCards={initialCards.length}
          remaining={0}
        />
        <h2>🎉 You mastered every card!</h2>
      </div>
    )
  }

  return (
    <div className="app">
      <Header
        title="SpongeBob Trivia! 🧽"
        description="Are ya ready kids?"
        totalCards={initialCards.length}
        remaining={deck.length}
      />

      <div className="streaks">
        <span>🔥 Current streak: {currentStreak}</span>
        <span>🏆 Longest streak: {longestStreak}</span>
      </div>

      {/* key resets the flip/guess/feedback whenever the shown card changes */}
      <Card
        key={currentCard.question}
        card={currentCard}
        onResult={handleResult}
        onMaster={handleMaster}
      />

      <div className="nav">
        <button className="nav-btn" onClick={handleBack} disabled={currentIndex === 0}>
          ← Back
        </button>
        <span className="position">{currentIndex + 1} / {deck.length}</span>
        <button className="nav-btn" onClick={handleNext} disabled={currentIndex === deck.length - 1}>
          Next →
        </button>
      </div>

      <button className="shuffle-btn" onClick={handleShuffle}>🔀 Shuffle</button>
    </div>
  )
}

export default App