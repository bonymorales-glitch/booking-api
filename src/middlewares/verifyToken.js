import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ message: 'No token provided' });
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, env.SECRET_KEY);
    req.user = decoded.user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') return res.status(401).json({ message: 'Token Expiro'}); 
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export default verifyToken;