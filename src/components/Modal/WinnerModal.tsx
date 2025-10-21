import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Winner } from '../../types'

interface WinnerModalProps {
  winners: Winner[]
  isOpen: boolean
  onClose: () => void
}

const WinnerModal = ({ winners, isOpen, onClose }: WinnerModalProps) => {
  const [currentWinnerIndex, setCurrentWinnerIndex] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (isOpen && winners.length > 0) {
      setCurrentWinnerIndex(0)
      setShowConfetti(true)
    }
  }, [isOpen, winners])

  const handleNext = () => {
    if (currentWinnerIndex < winners.length - 1) {
      setCurrentWinnerIndex(currentWinnerIndex + 1)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1000)
    } else {
      onClose()
    }
  }

  const handleClose = () => {
    setCurrentWinnerIndex(0)
    onClose()
  }

  if (!isOpen || winners.length === 0) return null

  const currentWinner = winners[currentWinnerIndex]
  const isLastWinner = currentWinnerIndex === winners.length - 1

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: .5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-60 z-40 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 100 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl shadow-2xl p-8 max-w-2xl w-full border-4 border-yellow-400 relative overflow-hidden">
              
              {/* Confetti Effect */}
              {showConfetti && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(30)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ 
                        x: '50%', 
                        y: '50%', 
                        scale: 0,
                        rotate: 0 
                      }}
                      animate={{ 
                        x: `${Math.random() * 100}%`, 
                        y: `${Math.random() * 100}%`,
                        scale: [0, 1, 0.8],
                        rotate: Math.random() * 360
                      }}
                      transition={{ 
                        duration: 1,
                        delay: i * 0.02
                      }}
                      className="absolute w-3 h-3 rounded-full"
                      style={{ 
                        backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCF7F', '#C77DFF'][i % 5]
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
              >
                ×
              </button>

              {/* Content */}
              <div className="text-center relative z-10">
                {/* Trophy Animation */}
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  animate={{ 
                    rotate: [0, 10, -10, 10, 0],
                    scale: [1, 1.1, 1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 0.8,
                    repeat: 2
                  }}
                  className="text-8xl mb-4"
                >
                  🏆
                </motion.div>

                {/* Winner Announcement */}
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-bold text-gray-800 mb-2"
                >
                  {winners.length > 1 ? `Winner #${currentWinnerIndex + 1}` : 'Winner!'}
                </motion.h2>

                {/* Winner Name */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="bg-white rounded-2xl p-8 my-6 shadow-lg border-2 border-yellow-300"
                >
                  <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600">
                    {currentWinner.participant.name}
                  </p>
                </motion.div>

                {/* Celebration Text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-2xl text-gray-700 mb-6"
                >
                  🎉 Congratulations! 🎊
                </motion.p>

                {/* Progress Indicator */}
                {winners.length > 1 && (
                  <div className="flex justify-center gap-2 mb-6">
                    {winners.map((_, index) => (
                      <div
                        key={index}
                        className={`w-3 h-3 rounded-full transition-all ${
                          index === currentWinnerIndex
                            ? 'bg-yellow-500 scale-125'
                            : index < currentWinnerIndex
                            ? 'bg-green-500'
                            : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Action Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  onClick={handleNext}
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-10 py-4 rounded-xl text-xl font-bold hover:from-yellow-600 hover:to-orange-600 transform hover:scale-105 active:scale-95 transition-all shadow-lg"
                >
                  {isLastWinner ? '🎯 Close' : '➡️ Next Winner'}
                </motion.button>

                {/* Counter */}
                {winners.length > 1 && (
                  <p className="text-gray-600 mt-4 text-sm">
                    Showing {currentWinnerIndex + 1} of {winners.length} winners
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default WinnerModal