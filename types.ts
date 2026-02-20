
export enum AreaID {
  University = 'university',
  Internship = 'internship',
  Projects = 'projects',
  Skills = 'skills',
  Future = 'future'
}

export enum Season {
  Sunny = 'sunny',
  Rainy = 'rainy',
  Winter = 'winter'
}

export interface Achievement {
  title: string;
  date: string;
  description: string;
}

export interface MapAreaContent {
  id: AreaID;
  title: string;
  subtitle: string;
  description: string;
  details: any; // Context specific data
  icon: string;
}

export interface MapState {
  selectedArea: AreaID | null;
  hoveredArea: AreaID | null;
  zoom: number;
  offset: { x: number; y: number };
}
