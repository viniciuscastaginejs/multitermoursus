import { useCallback, useState } from "react"
import { useNavigate } from "react-router"
import Board from "../components/Board"
import Modal from "../components/Modal"
import Button from "../components/generic/Button"
import { useGuessInput } from "../hooks/useGuessInput"
import { evaluateGuess, generateRandomWord, guessExists } from "../lib/wordle"
import { sounds } from "../lib/sound"
import type { GuessResult } from "../../../server/src/game/types"

const MAX_GUESSES = 6

export default function Offline() {
  const navigate = useNavigate()

  const [word, setWord] = useState(generateRandomWord)
  const [guesses, setGuesses] = useState<GuessResult[]>([])
  const [guessError, setGuessError] = useState("")
  const [errorShake, setErrorShake] = useState(false)

  const won = guesses.at(-1)?.every(letter => letter.result === "correct") ?? false
  const finished = won || guesses.length >= MAX_GUESSES

  const submitGuess = useCallback((guess: string) => {
    const upperGuess = guess.toUpperCase()

    if (upperGuess.length !== 5) {
      setGuessError("A palavra deve ter 5 letras")
      setErrorShake(true)
      sounds.error()
      setTimeout(() => setErrorShake(false), 500)
      return
    }

    if (!guessExists(upperGuess)) {
      setGuessError("A palavra não pode ser aceita")
      setErrorShake(true)
      sounds.error()
      setTimeout(() => setErrorShake(false), 500)
      return
    }

    const result = evaluateGuess(upperGuess, word)
    setGuesses(prev => [...prev, result])
    setGuessError("")
    resetInput()

    const justWon = result.every(letter => letter.result === "correct")
    justWon ? sounds.win() : sounds.submit()
  }, [word])

  const {currentGuess, cursorIndex, setCursorIndex, resetInput} = useGuessInput({
    enabled: !finished,
    onSubmit: submitGuess,
  })

  const playAgain = () => {
    setWord(generateRandomWord())
    setGuesses([])
    setGuessError("")
    resetInput()
  }

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center gap-6">
      <div className={`flex flex-col items-center ${errorShake ? "animate-shake" : ""}`}>
        <Board
          currentGuess={currentGuess}
          playerGuesses={guesses}
          maxGuesses={MAX_GUESSES}
          cursorIndex={cursorIndex}
          setCursorIndex={setCursorIndex}
          size="lg"
          guessError={guessError}
        />
      </div>

      <Button variant="secondary" size="sm" onClick={() => navigate("/")}>Voltar</Button>

      <Modal isOpen={finished} expandable>
        <div className="w-full h-full flex flex-col gap-4">
          <h2 className={`text-2xl font-bold text-center ${won ? "text-correct" : "text-danger"}`}>
            {won ? "VOCÊ ACERTOU!" : "QUASE LÁ"}
          </h2>
          <p className="text-center">
            {won
              ? <>A palavra era <span className="font-bold">{word}</span>, em {guesses.length} tentativa{guesses.length > 1 ? "s" : ""}.</>
              : <>Não foi dessa vez. A palavra era <span className="font-bold">{word}</span>.</>
            }
          </p>
          <Button onClick={playAgain}>Jogar Novamente</Button>
        </div>
      </Modal>
    </div>
  )
}
