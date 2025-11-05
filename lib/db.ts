import fs from 'fs';
import path from 'path';
import type { Database } from './types';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export function getDatabase(): Database {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return {
      users: [],
      projects: [],
      progressEntries: [],
      targets: [],
      habits: [],
      leaderboards: []
    };
  }
}

export function saveDatabase(db: Database): void {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving database:', error);
  }
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
