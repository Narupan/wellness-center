export interface RunActivity {
  id: string;
  title: string;
  date: string;
  distance: number; // km
  duration: number; // minutes
  pace: string; // min/km
  calories: number;
  heartRate: number;
  type: 'Recovery' | 'Tempo' | 'Threshold' | 'Endurance' | 'Intervals';
  route?: string;
}

export interface TrainingPlanDay {
  date: Date;
  title: string;
  distance: number;
  type: string;
  targetPace: string;
  duration: number;
  completed: boolean;
  missed?: boolean;
}

export interface RunningSpot {
  name: string;
  location: string;
  description: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  surface: 'Asphalt' | 'Trail' | 'Track';
  popularity: number; // 1-10
  bestTime: string;
}
