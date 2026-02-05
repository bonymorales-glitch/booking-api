import fs from 'fs';
import path from 'path';
import app from './app.js';
import { connectDB } from './db/connect.js';

const uploadDir = path.join(process.cwd(), 'public', 'uploads');

const serverStart = async () => {
  try {
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    await connectDB();
    app.listen(app.get('port'), () => {
      console.log(`Servidor corriendo en: http://localhost:${app.get('port')}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
};

serverStart();