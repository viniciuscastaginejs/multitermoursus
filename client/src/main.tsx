import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './pages/Home.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Game from './pages/Game.tsx'
import Offline from './pages/Offline.tsx'
import AuroraBackground from './components/AuroraBackground.tsx'

export const getUsername = () => localStorage.getItem("username") || `Anonymous${Math.floor(Math.random() * 1000) + 1}`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuroraBackground />
    <BrowserRouter>
      <div className="relative z-10">
        <Routes>
          <Route index element={<App />}/>
          <Route path="/game/:gameId" element={<Game />}/>
          <Route path="/offline" element={<Offline />}/>
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>,
)
