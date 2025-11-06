export type UserRole = 'ranger' | 'police';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  idNumber: string;
}

export type AnimalStatus = 'Safe' | 'Endangered' | 'Injured';
export type AnimalSpecies = 'Tiger' | 'Elephant' | 'Deer' | 'Leopard' | 'Bear';

export interface Animal {
  id: string;
  name: string;
  species: AnimalSpecies;
  age: number;
  status: AnimalStatus;
  imageUrl: string;
  description: string;
  behavior: string;
  foodPattern: string;
  location: {
    latitude: number;
    longitude: number;
    area: string;
  };
  lastSeen: string;
}

export interface SafetyMeasure {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'general' | 'ranger' | 'encounter' | 'emergency';
}

export interface PDFResource {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  category: string;
  size: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  type: 'office' | 'rescue' | 'police';
}
