require(''dotenv'').config();

const express = require(''express'');
const session = require(''express-session'');
const connectDB = require(''./config/db'');
const User = require(''./classes/User'');
const authMiddleware = require(''./middleware/auth'');

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET || ''fallback-secret-key'',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 30 }
  })
);

app.get(''/'', (req, res) => {
  res.send(''Login system is running'');
});

app.get(''/register'', (req, res) => {
  res.send(''Use POST /register with username and password in JSON body'');
});

app.post(''/register'', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).send(''Username and password are required'');
    }

    const user = new User(username, password);
    const message = await user.register();

    return res.status(201).send(message);
  } catch (error) {
    return res.status(400).send(error.message);
  }
});

app.post(''/login'', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).send(''Username and password are required'');
    }

    const user = new User(username, password);
    await user.login();

    req.session.user = username;
    return res.send(''Login successful'');
  } catch (error) {
    return res.status(401).send(error.message);
  }
});

app.get(''/dashboard'', authMiddleware, (req, res) => {
  res.send(`Welcome ${req.session.user}`);
});

app.get(''/logout'', (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).send(''Could not logout'');
    }

    return res.send(''Logout successful'');
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
