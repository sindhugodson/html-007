export const SDGS = [
  { id: 1, name: "No Poverty", color: "#E5243B", icon: "poverty" },
  { id: 2, name: "Zero Hunger", color: "#DDA63A", icon: "hunger" },
  { id: 3, name: "Good Health and Well-being", color: "#4C9F38", icon: "health" },
  { id: 4, name: "Quality Education", color: "#C5192D", icon: "education" },
  { id: 5, name: "Gender Equality", color: "#FF3A21", icon: "gender" },
  { id: 6, name: "Clean Water and Sanitation", color: "#26BDE2", icon: "water" },
  { id: 7, name: "Affordable and Clean Energy", color: "#FCC30B", icon: "energy" },
  { id: 8, name: "Decent Work and Economic Growth", color: "#A21942", icon: "work" },
  { id: 9, name: "Industry, Innovation and Infrastructure", color: "#FD6925", icon: "industry" },
  { id: 10, name: "Reduced Inequality", color: "#DD1367", icon: "inequality" },
  { id: 11, name: "Sustainable Cities and Communities", color: "#FD9D24", icon: "cities" },
  { id: 12, name: "Responsible Consumption and Production", color: "#BF8B2E", icon: "consumption" },
  { id: 13, name: "Climate Action", color: "#3F7E44", icon: "climate" },
  { id: 14, name: "Life Below Water", color: "#0A97D9", icon: "life-below-water" },
  { id: 15, name: "Life on Land", color: "#56C02B", icon: "life-on-land" },
  { id: 16, name: "Peace, Justice and Strong Institutions", color: "#00689D", icon: "peace" },
  { id: 17, name: "Partnerships for the Goals", color: "#19486A", icon: "partnerships" },
];

export type UserRole = "admin" | "ngo" | "company" | "public";

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  organization?: string;
  bio?: string;
  photoURL?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  ownerName: string;
  organization: string;
  sdgGoals: number[]; // Array of SDG IDs
  status: "active" | "completed" | "on-hold";
  visibility: "public" | "private";
  kpis: KPI[];
  supporters: string[]; // Array of user UIDs
  createdAt: string;
  updatedAt: string;
}

export interface KPI {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string;
}

export interface ProgressUpdate {
  id: string;
  projectId: string;
  kpiId: string;
  value: number;
  comment: string;
  updatedBy: string;
  updatedByName: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  timestamp: string;
}
