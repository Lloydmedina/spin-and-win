export interface Participant {
  id: string;
  name: string;
}

export interface Winner {
  participant: Participant;
  timestamp: Date;
  spinNumber: number;
  spinSessionId: string; // Add session ID to group winners by spin
}

export interface SpinResult {
  winners: Winner[];
  remainingParticipants: Participant[];
}

export interface WheelSegment {
  participant: Participant;
  startAngle: number;
  endAngle: number;
  color: string;
}

export interface SpinConfig {
  numberOfWinners: number;
  removeWinnersFromPool: boolean;
  spinDuration: number;
}