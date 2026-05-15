import 'dotenv/config';
import app from './src/app.js';
import { loadEnv } from './src/config/env.js';
import { connectDB } from './src/config/db.js';

loadEnv();
connectDB();

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Ummah Sunnah server running on http://localhost:${port}`);
});
