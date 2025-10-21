import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Participant, Winner, SpinConfig } from '../../types'

interface WheelProps {
  participants: Participant[]
  spinConfig: SpinConfig
  onSpinComplete: (winners: Winner[]) => void
}

const colors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
]

const Wheel = ({ participants, spinConfig, onSpinComplete }: WheelProps) => {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const wheelRef = useRef<HTMLDivElement>(null)

  const spin = () => {
    if (participants.length === 0 || isSpinning) return

    setIsSpinning(true)
    
    // Generate unique session ID for this spin
    const spinSessionId = `spin-${Date.now()}`
    
    // Calculate winners
    const winners: Winner[] = []
    const availableParticipants = [...participants]
    
    for (let i = 0; i < Math.min(spinConfig.numberOfWinners, availableParticipants.length); i++) {
      const randomIndex = Math.floor(Math.random() * availableParticipants.length)
      const winner = availableParticipants[randomIndex]
      
      winners.push({
        participant: winner,
        timestamp: new Date(),
        spinNumber: i + 1,
        spinSessionId: spinSessionId
      })
      
      if (spinConfig.removeWinnersFromPool) {
        availableParticipants.splice(randomIndex, 1)
      }
    }

    // Animate wheel
    const spins = 5 + Math.random() * 3 // 5-8 full rotations
    const finalRotation = rotation + (spins * 360)
    setRotation(finalRotation)

    // Complete spin after animation
    setTimeout(() => {
      setIsSpinning(false)
      onSpinComplete(winners)
    }, spinConfig.spinDuration)
  }

  const renderWheel = () => {
    const wheelSize = 600; // Fixed size for large wheel
    
    if (participants.length === 0) {
      return (
        <div 
          className="rounded-full border-8 border-gray-300 flex items-center justify-center bg-gray-100" 
          style={{ width: `${wheelSize}px`, height: `${wheelSize}px`, maxWidth: '90vw', maxHeight: '90vw' }}
        >
          <p className="text-gray-500 text-center text-xl px-4">
            Add participants<br />to start spinning!
          </p>
        </div>
      )
    }

    const segmentAngle = 360 / participants.length
    
    // Dynamic font size based on number of participants
    const getFontSize = () => {
      if (participants.length <= 6) return '24px'
      if (participants.length <= 10) return '20px'
      if (participants.length <= 15) return '18px'
      if (participants.length <= 20) return '16px'
      return '14px'
    }
    
    console.log('Rendering wheel with participants:', participants)
    
    return (
      <motion.div
        ref={wheelRef}
        className="relative rounded-full border-8 border-gray-800 shadow-2xl"
        style={{ 
          width: `${wheelSize}px`, 
          height: `${wheelSize}px`, 
          maxWidth: '90vw', 
          maxHeight: '90vw',
          overflow: 'hidden',
          backgroundColor: '#fff'
        }}
        animate={{ rotate: rotation }}
        transition={{ 
          duration: isSpinning ? spinConfig.spinDuration / 1000 : 0,
          ease: isSpinning ? "easeOut" : "linear"
        }}
      >
        {/* Render colored segments */}
        {participants.map((participant, index) => {
          const startAngle = index * segmentAngle
          const color = colors[index % colors.length]
          
          return (
            <div
              key={`segment-${participant.id}`}
              className="absolute w-full h-full"
              style={{
                transform: `rotate(${startAngle}deg)`,
                clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin((segmentAngle * Math.PI) / 180)}% ${50 - 50 * Math.cos((segmentAngle * Math.PI) / 180)}%)`,
                backgroundColor: color,
              }}
            />
          )
        })}
        
        {/* Render text labels on top (not clipped) */}
        {participants.map((participant, index) => {
          const startAngle = index * segmentAngle
          const midAngle = startAngle + (segmentAngle / 2)
          
          return (
            <div
              key={`text-${participant.id}`}
              className="absolute"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${midAngle}deg)`,
                transformOrigin: '0 0',
              }}
            >
              <span
                style={{
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: getFontSize(),
                  textShadow: '2px 2px 4px rgba(0,0,0,0.9)',
                  whiteSpace: 'nowrap',
                  paddingLeft: '200px', // Move text to outer edge
                  display: 'block',
                }}
              >
                {participant.name}
              </span>
            </div>
          )
        })}
        
        {/* Center circle */}
        <div className="absolute top-1/2 left-1/2 bg-gray-800 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg" style={{ width: '60px', height: '60px', zIndex: 20 }} />
      </motion.div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Wheel of Fortune</h2>
      
      {/* Pointer */}
      <div className="relative mb-6">
        <div className="absolute top-0 left-1/2 w-0 h-0 transform -translate-x-1/2 z-20"
             style={{
               borderLeft: '25px solid transparent',
               borderRight: '25px solid transparent',
               borderTop: '50px solid #ef4444',
               filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'
             }}>
        </div>
        
        {renderWheel()}
      </div>

      {/* Spin Controls */}
      <div className="text-center mt-6">
        <button
          onClick={spin}
          disabled={participants.length === 0 || isSpinning}
          className={`px-12 py-4 rounded-xl font-bold text-white text-xl transition-all shadow-lg ${
            participants.length === 0 || isSpinning
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 transform hover:scale-105 active:scale-95'
          }`}
        >
          {isSpinning ? '🎯 Spinning...' : '🎰 SPIN THE WHEEL!'}
        </button>
        
        {participants.length > 0 && (
          <p className="text-base text-gray-700 mt-3 font-medium">
            {spinConfig.numberOfWinners} winner{spinConfig.numberOfWinners > 1 ? 's' : ''} will be selected
          </p>
        )}
      </div>
    </div>
  )
}

export default Wheel