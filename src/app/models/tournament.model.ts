export interface Tournament {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  location: string;
  teamsLimit: number;
  clubPhone: string; // Jis club ne create kiya uski identification ke liye
}