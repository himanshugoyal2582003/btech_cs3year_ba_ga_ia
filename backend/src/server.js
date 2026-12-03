require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { startTelegramBot } = require('./bot/telegramBot');

const PORT = Number(process.env.PORT || 5000);

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Angaar Labs API running on http://localhost:${PORT}/api/v1`);
      startTelegramBot();
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
