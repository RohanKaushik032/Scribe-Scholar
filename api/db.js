import { createClient } from '@supabase/supabase-js';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isSupabase = !!(process.env.SUPABASE_URL && process.env.SUPABASE_KEY);

// Supabase client instance (if configured)
let supabase = null;
if (isSupabase) {
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
  console.log('Database initialized: SUPABASE (Production Mode)');
} else {
  console.log('Database initialized: SQLITE (Local Development Mode)');
}

// SQLite connection caching
let sqliteDb = null;
async function getSqliteDb() {
  if (!sqliteDb) {
    const { open } = await import('sqlite');
    const sqlite3 = await import('sqlite3');
    
    sqliteDb = await open({
      filename: path.join(__dirname, 'database.sqlite'),
      driver: sqlite3.default.Database
    });
  }
  return sqliteDb;
}

// Initialize tables (mainly for local SQLite; Supabase should be created via SQL Editor)
export async function initDB() {
  if (isSupabase) {
    // Attempt auto-seeding on Supabase if admin is missing (safely catch if table/columns don't exist yet)
    try {
      const { data: adminExists } = await supabase
        .from('users')
        .select('id')
        .or('username.eq.admin,email.eq.admin@scribeandscholar.edu')
        .limit(1);

      if (!adminExists || adminExists.length === 0) {
        await supabase.from('users').insert([
          { id: 'admin-seed', username: 'admin', email: 'admin@scribeandscholar.edu', password: 'admin123', status: 'approved' },
          { id: 'teacher-seed', username: 'teacher', email: 'teacher@scribeandscholar.edu', password: 'teacher123', status: 'approved' }
        ]);
        console.log('Supabase seeded with admin/teacher accounts.');
      }
    } catch (err) {
      console.warn('Supabase autoseeding skipped (tables may not be created yet). Error:', err.message);
    }
    return;
  }

  // SQLite initialization
  const db = await getSqliteDb();
  
  // 1. Users Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 2. Bookmarks Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      tip_id TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, tip_id),
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  // 3. Quiz Results Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS quiz_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  // Seed default admin/teacher if not exist
  const admin = await db.get("SELECT id FROM users WHERE username = 'admin' OR email = 'admin@scribeandscholar.edu'");
  if (!admin) {
    await db.run(
      "INSERT INTO users (id, username, email, password, status) VALUES (?, ?, ?, ?, ?)",
      ['admin-seed', 'admin', 'admin@scribeandscholar.edu', 'admin123', 'approved']
    );
    await db.run(
      "INSERT INTO users (id, username, email, password, status) VALUES (?, ?, ?, ?, ?)",
      ['teacher-seed', 'teacher', 'teacher@scribeandscholar.edu', 'teacher123', 'approved']
    );
    console.log('Local SQLite seeded with admin and teacher accounts.');
  }
}

// ----------------------------------------------------
// DATABASE API ABSTRACT IMPLEMENTATIONS
// ----------------------------------------------------

export async function getUserByUsernameOrEmail(identifier) {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .or(`username.eq.${identifier},email.eq.${identifier.toLowerCase()}`)
      .maybeSingle();
    if (error) throw error;
    return data;
  } else {
    const db = await getSqliteDb();
    return await db.get(
      "SELECT * FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)",
      [identifier, identifier]
    );
  }
}

export async function createUser({ id, username, email, password, status = 'pending' }) {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('users')
      .insert([{ id, username, email: email.toLowerCase(), password, status }])
      .select()
      .single();
    if (error) throw error;
    return data;
  } else {
    const db = await getSqliteDb();
    await db.run(
      "INSERT INTO users (id, username, email, password, status) VALUES (?, ?, ?, ?, ?)",
      [id, username, email.toLowerCase(), password, status]
    );
    return { id, username, email, password, status };
  }
}

export async function updateUserStatus(userId, status) {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('users')
      .update({ status })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  } else {
    const db = await getSqliteDb();
    await db.run("UPDATE users SET status = ? WHERE id = ?", [status, userId]);
    return { id: userId, status };
  }
}

export async function getAllUsers() {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  } else {
    const db = await getSqliteDb();
    return await db.all("SELECT * FROM users ORDER BY created_at DESC");
  }
}

export async function getUserBookmarks(userId) {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('tip_id')
      .eq('user_id', userId);
    if (error) throw error;
    return data.map(b => b.tip_id);
  } else {
    const db = await getSqliteDb();
    const rows = await db.all("SELECT tip_id FROM bookmarks WHERE user_id = ?", [userId]);
    return rows.map(r => r.tip_id);
  }
}

export async function addBookmark(userId, tipId) {
  if (isSupabase) {
    const { error } = await supabase
      .from('bookmarks')
      .insert([{ user_id: userId, tip_id: tipId }]);
    if (error) {
      if (error.code === '23505') return; // ignore unique violations
      throw error;
    }
  } else {
    const db = await getSqliteDb();
    try {
      await db.run("INSERT INTO bookmarks (user_id, tip_id) VALUES (?, ?)", [userId, tipId]);
    } catch (err) {
      if (err.message.includes('UNIQUE constraint failed')) return;
      throw err;
    }
  }
}

export async function deleteBookmark(userId, tipId) {
  if (isSupabase) {
    const { error } = await supabase
      .from('bookmarks')
      .delete()
      .eq('user_id', userId)
      .eq('tip_id', tipId);
    if (error) throw error;
  } else {
    const db = await getSqliteDb();
    await db.run("DELETE FROM bookmarks WHERE user_id = ? AND tip_id = ?", [userId, tipId]);
  }
}

export async function getQuizResults(userId) {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('quiz_results')
      .select('*')
      .eq('user_id', userId)
      .order('timestamp', { ascending: true });
    if (error) throw error;
    return data;
  } else {
    const db = await getSqliteDb();
    return await db.all("SELECT * FROM quiz_results WHERE user_id = ? ORDER BY timestamp ASC", [userId]);
  }
}

export async function addQuizResult(userId, score, totalQuestions) {
  if (isSupabase) {
    const { data, error } = await supabase
      .from('quiz_results')
      .insert([{ user_id: userId, score, total_questions: totalQuestions }])
      .select()
      .single();
    if (error) throw error;
    return data;
  } else {
    const db = await getSqliteDb();
    const result = await db.run(
      "INSERT INTO quiz_results (user_id, score, total_questions) VALUES (?, ?, ?)",
      [userId, score, totalQuestions]
    );
    return { id: result.lastID, user_id: userId, score, total_questions: totalQuestions };
  }
}
