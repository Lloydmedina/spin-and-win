import { useState } from 'react'
import type { Participant, SpinConfig } from '../../types'

interface ParticipantManagerProps {
  participants: Participant[]
  setParticipants: (participants: Participant[]) => void
  spinConfig: SpinConfig
  setSpinConfig: (config: SpinConfig) => void
}

const ParticipantManager = ({ 
  participants, 
  setParticipants, 
  spinConfig, 
  setSpinConfig 
}: ParticipantManagerProps) => {
  const [newName, setNewName] = useState('')
  const [bulkText, setBulkText] = useState('')

  const addParticipant = () => {
    if (newName.trim()) {
      const participant: Participant = {
        id: Date.now().toString(),
        name: newName.trim()
      }
      setParticipants([...participants, participant])
      setNewName('')
    }
  }

  const addBulkParticipants = () => {
    const names = bulkText
      .split(/[\n,]/)
      .map(name => name.trim())
      .filter(name => name.length > 0)
    
    const newParticipants: Participant[] = names.map(name => ({
      id: `${Date.now()}-${Math.random()}`,
      name
    }))
    
    setParticipants([...participants, ...newParticipants])
    setBulkText('')
  }

  const removeParticipant = (id: string) => {
    setParticipants(participants.filter(p => p.id !== id))
  }

  const addSampleParticipants = () => {
    const sampleNames = [
      'Alice Johnson', 'Bob Smith', 'Charlie Brown', 'Diana Prince', 
      'Edward King', 'Fiona Green', 'George Wilson', 'Hannah Davis',
      'Ian Miller', 'Julia Adams'
    ]
    
    const newParticipants: Participant[] = sampleNames.map(name => ({
      id: `${Date.now()}-${Math.random()}`,
      name
    }))
    
    setParticipants([...participants, ...newParticipants])
  }

  const clearAll = () => {
    setParticipants([])
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const text = e.target?.result as string
        const names = text
          .split(/[\n,]/)
          .map(name => name.trim())
          .filter(name => name.length > 0)
        
        const newParticipants: Participant[] = names.map(name => ({
          id: `${Date.now()}-${Math.random()}`,
          name
        }))
        
        setParticipants([...participants, ...newParticipants])
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Participants</h2>
      
      {/* Add Single Participant */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Add Participant
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
            placeholder="Enter name..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={addParticipant}
            className="btn-primary"
          >
            Add
          </button>
        </div>
      </div>

      {/* Bulk Add */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Bulk Add (one per line or comma-separated)
        </label>
        <textarea
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          placeholder="John Doe&#10;Jane Smith&#10;Bob Johnson"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
        <div className="flex gap-2">
          <button 
            onClick={addBulkParticipants}
            className="btn-secondary"
            disabled={!bulkText.trim()}
          >
            Add All
          </button>
          <button 
            onClick={addSampleParticipants}
            className="text-sm bg-gray-500 text-white px-3 py-2 rounded hover:bg-gray-600"
            disabled={participants.length > 0}
          >
            Add Samples
          </button>
        </div>
      </div>

      {/* File Upload */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload File (CSV/TXT)
        </label>
        <input
          type="file"
          accept=".csv,.txt"
          onChange={handleFileUpload}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>

      {/* Spin Configuration */}
      <div className="mb-4 p-3 bg-gray-50 rounded-md">
        <h3 className="font-medium text-gray-700 mb-2">Spin Settings</h3>
        <div className="space-y-2">
          <div>
            <label className="block text-sm text-gray-600">Winners per spin</label>
            <input
              type="number"
              min="1"
              max={Math.max(1, participants.length)}
              value={spinConfig.numberOfWinners}
              onChange={(e) => setSpinConfig({
                ...spinConfig,
                numberOfWinners: parseInt(e.target.value) || 1
              })}
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
            />
          </div>
          <label className="flex items-center text-sm text-gray-600">
            <input
              type="checkbox"
              checked={spinConfig.removeWinnersFromPool}
              onChange={(e) => setSpinConfig({
                ...spinConfig,
                removeWinnersFromPool: e.target.checked
              })}
              className="mr-2"
            />
            Remove winners from pool
          </label>
        </div>
      </div>

      {/* Participant List */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-medium text-gray-700">
            Current Participants ({participants.length})
          </h3>
          {participants.length > 0 && (
            <button 
              onClick={clearAll}
              className="text-red-600 text-sm hover:text-red-800"
            >
              Clear All
            </button>
          )}
        </div>
        
        <div className="max-h-60 overflow-y-auto space-y-1">
          {participants.length === 0 ? (
            <p className="text-gray-500 text-sm italic">No participants yet</p>
          ) : (
            participants.map((participant) => (
              <div 
                key={participant.id}
                className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded text-sm"
              >
                <span>{participant.name}</span>
                <button
                  onClick={() => removeParticipant(participant.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ParticipantManager