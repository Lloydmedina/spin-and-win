import { useState } from 'react'
import ParticipantManager from './components/ParticipantManager/ParticipantManager'
import Wheel from './components/Wheel/Wheel'
import WinnerDisplay from './components/WinnerDisplay/WinnerDisplay'
import WinnerModal from './components/Modal/WinnerModal'
import type { Participant, Winner, SpinConfig } from './types'

function App() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [winners, setWinners] = useState<Winner[]>([])
  const [currentSpinWinners, setCurrentSpinWinners] = useState<Winner[]>([])
  const [showModal, setShowModal] = useState(false)
  const [spinConfig, setSpinConfig] = useState<SpinConfig>({
    numberOfWinners: 1,
    removeWinnersFromPool: true,
    spinDuration: 3000
  })

  const handleSpinComplete = (newWinners: Winner[]) => {
    setWinners(prev => [...prev, ...newWinners])
    setCurrentSpinWinners(newWinners)
    setShowModal(true)
    
    if (spinConfig.removeWinnersFromPool) {
      setParticipants(prev => 
        prev.filter(p => !newWinners.some(w => w.participant.id === p.id))
      )
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setCurrentSpinWinners([])
  }

  const resetGame = () => {
    setWinners([])
    // Note: participants remain unless manually cleared
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="container mx-auto max-w-[1800px]">
        {/* Header */}
        <header className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎯 Spin the Wheel
          </h1>
          <p className="text-gray-600">
            Add participants and spin to pick winners!
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-4 items-start">
          {/* Left Column - Participant Management (20% on desktop) */}
          <div className="w-full lg:w-[20%] flex flex-col gap-4 order-2 lg:order-1">
            <ParticipantManager 
              participants={participants}
              setParticipants={setParticipants}
              spinConfig={spinConfig}
              setSpinConfig={setSpinConfig}
            />
          </div>

          {/* Center Column - Wheel (60% width on desktop) */}
          <div className="w-full lg:w-[60%] flex justify-center items-start order-1 lg:order-2">
            <Wheel 
              participants={participants}
              spinConfig={spinConfig}
              onSpinComplete={handleSpinComplete}
            />
          </div>

          {/* Right Column - Winners Display (20% on desktop) */}
          <div className="w-full lg:w-[20%] flex flex-col gap-4 order-3 lg:order-3">
            <WinnerDisplay 
              winners={winners}
              onReset={resetGame}
            />
          </div>
        </div>
      </div>

      {/* Winner Modal */}
      <WinnerModal 
        winners={currentSpinWinners}
        isOpen={showModal}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default App
