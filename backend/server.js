require('dotenv').config();

const express = require('express');
const cors = require('cors');

const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5050;

// middleware
app.use(cors());
app.use(express.json());

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.sendStatus(401);
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    next();
  });
}

// test route
app.get('/', (req, res) => {
  res.send('Backend is running');
});

// route gen token
app.get('/api/token', (req, res) => {
  const user = { username: 'test' };

  const token = jwt.sign(user, process.env.JWT_SECRET, {
    expiresIn: '1h'
  });

  res.json({ token });
});

// itunes search route
app.get('/api/search', authenticateToken, async (req, res) => {
  try {
    const { term, media } = req.query;

    const url = `https://itunes.apple.com/search?term=${term}&media=${media}`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});