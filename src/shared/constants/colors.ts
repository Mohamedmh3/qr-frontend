// Minecraft theme colors
export const COLORS = {
  // Primary colors
  white: '#FFFFFF',
  orange: '#FF8C00',
  orangeLight: '#FFA500',
  cyan: '#00CED1',
  cyanLight: '#00FFFF',
  blue: '#1E90FF',
  blueRoyal: '#4169E1',
  
  // Minecraft-specific colors
  grass: '#7CBD30',
  dirt: '#8B4513',
  stone: '#7F7F7F',
  obsidian: '#14141E',
  gold: '#FFD700',
  diamond: '#5DADE2',
  emerald: '#50C878',
  redstone: '#DC143C',
  
  // UI colors
  success: '#50C878',
  error: '#DC143C',
  warning: '#FFD700',
  
  // Background colors
  bgLight: '#F5F5F5',
  bgDark: '#2C2C2C',
  
  // Text colors
  textPrimary: '#1A1A1A',
  textSecondary: '#666666',
  textLight: '#FFFFFF',
} as const;

export type ColorKey = keyof typeof COLORS;
