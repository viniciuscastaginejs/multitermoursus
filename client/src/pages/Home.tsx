import { useState } from "react"
import { Input } from "../components/generic/Input"
import { getPlayerId, socket } from "../socket"
import { useNavigate } from "react-router"
import { Radio } from "../components/generic/Radio"
import { getUsername } from "../main"
import type { GameConfig } from "../../../server/src/game/types"
import Button from "../components/generic/Button"
import Modal from "../components/Modal"
import Row from "../components/Row"
import { ToggleSwitch } from "../components/generic/ToggleSwitch"

export default function App() {
  const [gameConfig, setGameConfig] = useState<GameConfig>({maxPlayers: 2, maxGuesses: 6, mode: "guesses", private: true, password: null})
  const [username, setUsername] = useState(getUsername())

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [joinError, setJoinError] = useState("")

  const navigate = useNavigate()

  const createGame = () => {
    if (!username.trim()) return
    socket.emit("create_game", getPlayerId(), gameConfig, (gameId) => {
      navigate(`/game/${gameId}`)
    })
  }

  const redirectToRandomGame = () => {
    socket.emit("get_random_game", (gameId) => {
      if (!gameId) {
        setJoinError("Nenhum jogo disponível")
        setTimeout(() => setJoinError(""), 2000)
        return
      }
      navigate(`/game/${gameId}`)
    })
  }

  const handleGameConfigChange = (field: string, value: string | number | boolean) => {
    setGameConfig(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center gap-y-16">
      
      <div className="flex flex-col justify-center items-center -mt-24">
        <img
          src="https://res.cloudinary.com/dzoeidwur/image/upload/v1782147266/Logo_oficial-removebg-preview_1_l3jgen.png"
          alt="UrsusMan"
          className="h-20 w-auto mb-3 drop-shadow-[0_0_20px_rgba(59,130,246,0.45)]"
        />
        <div className="flex">
          <Row size="title" cursorIndex={-1} guess={[
            {letter: "U", result: "present"},
            {letter: "R", result: "wrong"},
            {letter: "S", result: "correct"},
            {letter: "U", result: "wrong"},
            {letter: "S", result: "present"},
          ]}/>
        </div>
        <div className="flex">
          <Row size="title" cursorIndex={-1} guess={[
            {letter: "T", result: "correct"},
            {letter: "E", result: "wrong"},
            {letter: "R", result: "wrong"},
            {letter: "M", result: "correct"},
            {letter: "O", result: "wrong"},
          ]}/>
        </div>
      <p className="max-w-md text-center text-lg tracking-widest mt-1 opacity-50">Crie ou entre numa sala e jogue TERMO com seus amigos em tempo real!</p>
      </div>

      <div className="w-72 flex flex-col items-center gap-4 relative">
        <Input
          value={username}
          onChange={(e) => {
            setUsername(e.target.value)
            localStorage.setItem("username", e.target.value)
          }}
          label="Nome de Usuário"
        />

        <div className="w-full flex gap-2">
          <Button variant="primary" size="md" fullWidth onClick={() => setShowCreateModal(true)} disabled={!username.trim()}>Criar Jogo</Button>
          <Button variant="primary" size="md" fullWidth onClick={redirectToRandomGame} disabled={!username.trim()}>Buscar Jogo</Button>
        </div>
        <Button variant="secondary" size="md" fullWidth onClick={() => navigate("/offline")}>Jogar Offline</Button>
          {joinError && (
            <p className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-xs text-danger">{joinError}</p>
          )}
      </div>

      <footer className="absolute bottom-4 w-full opacity-50 flex items-center justify-center gap-x-6">
        <a href="https://www.instagram.com/ursusmanoficial/" target="_blank" rel="noreferrer" aria-label="Instagram do Ursus" className="cursor-pointer hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
        <a href="https://www.tiktok.com/@ursusmanoficial" target="_blank" rel="noreferrer" aria-label="TikTok do Ursus" className="cursor-pointer hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
          </svg>
        </a>
        <a href="https://www.youtube.com/@ursusmanoficial" target="_blank" rel="noreferrer" aria-label="YouTube do Ursus" className="cursor-pointer hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
        </a>
      </footer>

      <Modal isOpen={showCreateModal} handleOutsideClick={() => setShowCreateModal(false)}>
        <div className="w-full h-full flex flex-col gap-4 items-center">

          <div className="w-full flex justify-between gap-4">
            <Input 
              type="number"
              min={1}
              max={99}
              value={gameConfig.maxPlayers}
              onChange={(e) => handleGameConfigChange("maxPlayers", parseFloat(e.target.value))}
              label="nº de Jogadores"
              className="text-center"
            />
            <Input 
              type="number"
              min={3}
              max={9}
              value={gameConfig.maxGuesses}
              onChange={(e) => handleGameConfigChange("maxGuesses", parseFloat(e.target.value))}
              label="Qtde de Tentativas"
              className="text-center"
            />
          </div>

          {gameConfig.maxPlayers >= 2 && <div className="w-full">
            <Radio 
              name="mode"
              label="Modo de Jogo"
              value={gameConfig.mode}
              onChange={(option) => handleGameConfigChange("mode", option)}
              options={[
                {label: "Tentativas", value: "guesses"},
                {label: "Tempo", value: "timed"},
              ]}
            />
            <p className="text-xs opacity-50 mt-1">{gameConfig.mode === "guesses" ? "O jogador com menor número de tentativas ganha" : "O jogador mais rápido ganha"}</p>
          </div>}

          {gameConfig.maxPlayers >= 2 && <div className="w-full flex items-center gap-x-4">
            <ToggleSwitch 
              checked={gameConfig.private}
              onChange={(e) => {
                handleGameConfigChange("private", e.target.checked)
                handleGameConfigChange("password", "")
              }}
              label="Privado?"
            />
            <Input 
              type="password"
              value={gameConfig.password || ""}
              onChange={(e) => handleGameConfigChange("password", e.target.value)}
              label="Senha"
              disabled={!gameConfig.private || gameConfig.maxPlayers <= 1}
            />
          </div>}

          <Button onClick={createGame} size="lg" fullWidth>Criar Jogo</Button>

        </div>
      </Modal>
    </div>
  )
}

