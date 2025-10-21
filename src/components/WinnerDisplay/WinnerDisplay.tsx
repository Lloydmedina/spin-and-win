import { motion } from 'framer-motion'
import type { Winner } from '../../types'

interface WinnerDisplayProps {
  winners: Winner[]
  onReset: () => void
}

const WinnerDisplay = ({ winners, onReset }: WinnerDisplayProps) => {
  // Group winners by spin session
  const groupedBySession = winners.reduce((acc, winner) => {
    const sessionId = winner.spinSessionId
    if (!acc[sessionId]) {
      acc[sessionId] = []
    }
    acc[sessionId].push(winner)
    return acc
  }, {} as Record<string, Winner[]>)
  
  // Get sessions in reverse order (newest first)
  const sessions = Object.keys(groupedBySession).reverse()
  
  const downloadResults = () => {
    const csvContent = [
      ['Spin Session', 'Winner Name', 'Position', 'Timestamp'],
      ...winners.map((winner) => [
        winner.spinSessionId,
        winner.participant.name,
        `${winner.spinNumber}`,
        winner.timestamp.toLocaleString()
      ])
    ].map(row => row.join(',')).join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `spin-winners-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className='card'>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Winners</h2>
        {winners.length > 0 && (
          <div className="flex gap-2">
            <button
              onClick={downloadResults}
              className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              Download CSV
            </button>
            <button
              onClick={onReset}
              className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Reset
            </button>
          </div>
        )}
      </div>

      {winners.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-6xl mb-4">🎉</div>
          <p className="text-gray-500">Winners will appear here after spinning!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Winners Grouped by Spin Session */}
          <div className="max-h-96 overflow-y-auto space-y-3">
            {sessions.map((sessionId, sessionIndex) => {
              const sessionWinners = groupedBySession[sessionId]
              const sessionTime = sessionWinners[0].timestamp
              
              return (
                <motion.div
                  key={sessionId}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: sessionIndex * 0.1 }}
                  className={`p-3 rounded-lg border-2 ${
                    sessionIndex === 0 
                      ? 'bg-yellow-50 border-yellow-300 shadow-lg' 
                      : 'bg-green-50 border-green-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-bold ${sessionIndex === 0 ? 'text-yellow-800' : 'text-green-800'}`}>
                      � Spin #{sessions.length - sessionIndex}
                    </h4>
                    <span className="text-xs text-gray-600">
                      {sessionTime.toLocaleTimeString()}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    {sessionWinners.map((winner) => (
                      <div 
                        key={`${winner.participant.id}-${winner.timestamp.getTime()}`}
                        className="flex items-center gap-2 text-sm"
                      >
                        <span className="font-medium text-gray-700">
                          {winner.spinNumber > 1 ? `${winner.spinNumber}.` : '🏆'}
                        </span>
                        <span className={sessionIndex === 0 ? 'font-bold text-yellow-900' : 'text-green-900'}>
                          {winner.participant.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Statistics */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Statistics</h3>
            <div className="text-sm text-blue-700 space-y-1">
              <p>Total Spins: {sessions.length}</p>
              <p>Total Winners: {winners.length}</p>
              <p>Unique Winners: {new Set(winners.map(w => w.participant.id)).size}</p>
              {winners.length > 0 && (
                <p>Last Spin: {winners[winners.length - 1].timestamp.toLocaleString()}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WinnerDisplay