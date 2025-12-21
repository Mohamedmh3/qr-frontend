// User Types
export interface User {
  id: string; // MongoDB ObjectId as string (24 chars)
  name: string;
  email: string;
  role?: string;
  qr_id: string;
  qr_image_url: string;
  is_active?: boolean;
  date_joined?: string;
  last_login?: string | null;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  password_confirm: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface AuthResponse {
  user: User;
  tokens: {
    access: string;
    refresh: string;
  };
  message: string;
}

// Team Types
export interface Team {
  team_id: string; // Format: "TEAM-XXXXXX"
  team_name: string;
  user: string; // User ID as string
  user_name?: string;
  total_games?: number;
  created_at: string;
  updated_at?: string;
  is_active?: boolean;
}

// Game Types
export interface Game {
  game_id: string; // Format: "GAME-XXXXXX"
  game_name: string;
  game_description?: string;
  max_points: number;
  min_points?: number;
  is_active?: boolean;
  total_plays?: number;
  created_at?: string;
  updated_at?: string;
}

// Result Types
export interface Result {
  result_id: string; // Format: "RESULT-XXXXXX"
  user: string; // User ID
  user_name?: string;
  team: string; // Team ID: "TEAM-XXXXXX"
  team_name?: string;
  game: string; // Game ID: "GAME-XXXXXX"
  game_name?: string;
  points_scored: number;
  played_at: string; // Changed from completed_at
  notes?: string;
  verified_by_admin?: boolean;
  admin_user?: string | null;
  admin_name?: string | null;
}

export interface TeamWithResults extends Team {
  results: Result[];
  total_points?: number;
  games_completed?: number;
  is_complete?: boolean;
  has_passed?: boolean;
}

// API Response Types
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}
