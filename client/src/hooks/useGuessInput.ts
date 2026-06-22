import { useCallback, useEffect, useState } from "react"
import { sounds } from "../lib/sound"

export function useGuessInput({enabled, onSubmit}: {enabled: boolean; onSubmit: (guess: string) => void}) {
  const [currentGuess, setCurrentGuess] = useState("")
  const [cursorIndex, setCursorIndex] = useState(0)

  const resetInput = useCallback(() => {
    setCurrentGuess("")
    setCursorIndex(0)
  }, [])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!enabled) return

    switch (e.key) {
      case "ArrowLeft":
        return setCursorIndex((prev) => Math.max(0, prev - 1))

      case "ArrowRight":
        return setCursorIndex((prev) => Math.min(4, prev + 1))

      case "Backspace":
        return setCurrentGuess((prev) => {
          const arr = prev.padEnd(5, " ").split("")
          let idx = cursorIndex

          if (arr[idx] === " " && idx > 0) {
            idx--
            setCursorIndex(idx)
          }

          arr[idx] = " "
          return arr.join("").trimEnd()
        })

      case "Enter":
        return onSubmit(currentGuess)

      default:
        if (/^[a-zA-Z]$/.test(e.key)) {
          sounds.key()
          setCurrentGuess((prev) => {
            const arr = prev.padEnd(5, " ").split("")
            arr[cursorIndex] = e.key.toUpperCase()
            return arr.join("").trimEnd()
          })
          setCursorIndex((prev) => Math.min(4, prev + 1))
        }
    }
  }, [enabled, currentGuess, cursorIndex, onSubmit])

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleKeyDown])

  return {currentGuess, setCurrentGuess, cursorIndex, setCursorIndex, resetInput}
}
