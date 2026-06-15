import { useState } from 'react'
import Header from './components/Header'
import Card from './components/Card'
import './App.css'

const cards = [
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
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    let randomIndex
    do {
      randomIndex = Math.floor(Math.random() * cards.length)
    } while (randomIndex === currentIndex)
    setCurrentIndex(randomIndex)
  }

  return (
    <div className="app">
      <Header
         title="SpongeBob Trivia! 🧽"
          description="Are ya ready kids?"
        totalCards={cards.length}
      />
      <Card card={cards[currentIndex]} />
      <button className="next-btn" onClick={handleNext}>Next Card</button>
    </div>
  )
}

export default App