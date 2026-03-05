require(''dotenv'').config();

const express = require(''express'');
const connectDB = require(''./config/db'');
const User = require(''./classes/User'');

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get(''/'', (req, res) => {
  res.send(''Login system is running'');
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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
