const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing in .env');
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${3000}`));
}

start().catch((err) => {
  console.error('Startup error:', err.message);
  process.exit(1);
});
