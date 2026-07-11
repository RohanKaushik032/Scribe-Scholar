import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { 
  initDB, 
  getUserByUsernameOrEmail, 
  createUser, 
  updateUserStatus, 
  getAllUsers, 
  getUserBookmarks, 
  addBookmark, 
  deleteBookmark, 
  getQuizResults, 
  addQuizResult 
} from './db.js';

dotenv.config();

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || 'ma_english_secret_key_2026_super_secure';

app.use(cors());
app.use(express.json());

// Initialize Database on load
initDB().catch(err => {
  console.error('Database initialization failed:', err);
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

// --- AUTHENTICATION ROUTES ---

// Register Route (New users default to 'pending' status)
app.post('/api/auth/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Please fill in all fields (username, email, password).' });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid, legitimate email address (e.g. name@domain.com).' });
  }

  try {
    // Check if user exists
    const userExists = await getUserByUsernameOrEmail(username) || await getUserByUsernameOrEmail(email);
    if (userExists) {
      return res.status(400).json({ message: 'Username or Email is already registered.' });
    }

    // Default status is 'pending' for all new self-registrants
    const id = Date.now().toString();
    const newUser = await createUser({
      id,
      username,
      email,
      password, // Plain text as requested
      status: 'pending'
    });

    res.status(201).json({
      message: 'Your credentials are currently undergoing validation. Please come back after some time.',
      status: 'pending',
      user: { id: newUser.id, username: newUser.username, email: newUser.email }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

// Login Route (Validates user status: 'pending', 'approved', 'blocked')
app.post('/api/auth/login', async (req, res) => {
  const { emailOrUsername, password } = req.body;

  if (!emailOrUsername || !password) {
    return res.status(400).json({ message: 'Please provide email/username and password.' });
  }

  try {
    const user = await getUserByUsernameOrEmail(emailOrUsername);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // Direct password match (as requested by user)
    const isMatch = (password === user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // Check Approval Status
    const status = user.status || 'pending';
    if (status === 'pending') {
      return res.status(403).json({ 
        message: 'Your account credentials are currently undergoing validation. Please come back after some time.' 
      });
    }

    if (status === 'blocked') {
      return res.status(403).json({ 
        message: 'The entered credentials are not valid and are not accepted by Instagram.' 
      });
    }

    // Create JWT Token
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Login successful!',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// Get User Profile & Activities
app.get('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const user = await getUserByUsernameOrEmail(req.user.username);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const userBookmarks = await getUserBookmarks(user.id);
    const userQuizzes = await getQuizResults(user.id);

    res.json({
      username: user.username,
      email: user.email,
      createdAt: user.created_at || user.createdAt,
      bookmarks: userBookmarks,
      quizzes: userQuizzes
    });
  } catch (error) {
    console.error('Fetch profile error:', error);
    res.status(500).json({ message: 'Server error fetching profile.' });
  }
});

// Toggle Bookmark
app.post('/api/user/bookmark', authenticateToken, async (req, res) => {
  const { tipId } = req.body;

  if (!tipId) {
    return res.status(400).json({ message: 'Tip ID is required.' });
  }

  try {
    const user = await getUserByUsernameOrEmail(req.user.username);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    const bookmarks = await getUserBookmarks(user.id);
    const isBookmarked = bookmarks.includes(tipId);

    if (isBookmarked) {
      await deleteBookmark(user.id, tipId);
      res.json({ bookmarked: false, message: 'Bookmark removed.' });
    } else {
      await addBookmark(user.id, tipId);
      res.json({ bookmarked: true, message: 'Bookmark added.' });
    }
  } catch (error) {
    console.error('Toggle bookmark error:', error);
    res.status(500).json({ message: 'Server error updating bookmark.' });
  }
});

// Submit Quiz Score
app.post('/api/user/quiz', authenticateToken, async (req, res) => {
  const { score, totalQuestions } = req.body;

  if (score === undefined || totalQuestions === undefined) {
    return res.status(400).json({ message: 'Score and total questions are required.' });
  }

  try {
    const user = await getUserByUsernameOrEmail(req.user.username);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    const record = await addQuizResult(user.id, score, totalQuestions);
    res.status(201).json({ message: 'Quiz score saved successfully.', record });
  } catch (error) {
    console.error('Save quiz score error:', error);
    res.status(500).json({ message: 'Server error saving quiz score.' });
  }
});

// --- ADMIN / TEACHER PROTECTION ROUTES ---

const checkAdminOrTeacher = (req, res, next) => {
  const requestingUser = req.user;
  const isAdmin = 
    requestingUser && 
    (requestingUser.username.toLowerCase() === 'admin' || requestingUser.username.toLowerCase() === 'teacher');
  
  if (!isAdmin) {
    return res.status(403).json({ message: 'Access denied. Restricted to teachers and administrators.' });
  }
  next();
};

// Get Roster for Admin/Teacher
app.get('/api/admin/students', authenticateToken, checkAdminOrTeacher, async (req, res) => {
  try {
    const users = await getAllUsers();
    
    const roster = await Promise.all(users.map(async (user) => {
      const userBookmarksCount = (await getUserBookmarks(user.id)).length;
      const userQuizzes = (await getQuizResults(user.id)).map(q => ({
        score: q.score,
        totalQuestions: q.total_questions || q.totalQuestions,
        timestamp: q.timestamp
      }));
        
      return {
        id: user.id,
        username: user.username,
        email: user.email,
        password: user.password,
        status: user.status || 'pending',
        createdAt: user.created_at || user.createdAt,
        bookmarksCount: userBookmarksCount,
        quizzes: userQuizzes
      };
    }));
    
    res.json(roster);
  } catch (error) {
    console.error('Fetch student roster error:', error);
    res.status(500).json({ message: 'Server error fetching student roster.' });
  }
});

// Approve user endpoint
app.put('/api/admin/students/:id/approve', authenticateToken, checkAdminOrTeacher, async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await updateUserStatus(id, 'approved');
    res.json({ message: 'User approved successfully.', user: updated });
  } catch (error) {
    console.error('Approve user error:', error);
    res.status(500).json({ message: 'Server error approving user.' });
  }
});

// Block user endpoint
app.put('/api/admin/students/:id/block', authenticateToken, checkAdminOrTeacher, async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await updateUserStatus(id, 'blocked');
    res.json({ message: 'User blocked successfully.', user: updated });
  } catch (error) {
    console.error('Block user error:', error);
    res.status(500).json({ message: 'Server error blocking user.' });
  }
});

// Start Server locally
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;
