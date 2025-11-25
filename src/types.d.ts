// Global app types

export interface EventModel {
  name: string;
  phone: string;
  date: string;
  location: string;
  cost: string;
  description: string;
  backgroundUrl: string;
  modules: string[];
  // optional extras
  capacity?: number;
}
