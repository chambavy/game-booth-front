export interface Booth {
  id: number;
  boothName: string;
  pricePerHour: number;
  specialFeatures?: string;
  isRunning: boolean;
  remainingSeconds?: number;
  totalSeconds?: number; 
}
