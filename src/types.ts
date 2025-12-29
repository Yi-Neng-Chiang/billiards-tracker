export interface Player {
  id: string;
  name: string;
  cumulativeEarnings: number;
}

export interface GameConfig {
  winPrize: number;
  bonusBallPrize: number;
  knockInPrize: number;
  ballsPerTeam: number;
}

export interface GameScore {
  bonusBallsIn: number;
  opponentBallsKnockedIn: number;
  isMainWinner: boolean;
}

export interface TeamSelection {
  name: string;
  playerIds: string[];
}

export interface GameResult {
  timestamp: number;
  config: GameConfig;
  teamA: {
    players: string[];
    score: GameScore;
    earnings: number;
  };
  teamB: {
    players: string[];
    score: GameScore;
    earnings: number;
  };
}
export const __types_ok = true;
