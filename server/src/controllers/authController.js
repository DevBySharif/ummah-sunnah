import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { initializeFirebaseAdmin } from '../config/firebase-admin.js';

export async function handleLogin(req, res, next) {
  try {
    const authAdmin = initializeFirebaseAdmin();
    const idToken = req.headers.authorization?.split('Bearer ')[1];
    if (!idToken) {
      return res.status(401).json({ message: 'Missing authorization token.' });
    }

    const decodedToken = await authAdmin.auth().verifyIdToken(idToken);
    const { uid, name, email } = decodedToken;

    let user = await User.findOne({ firebaseUid: uid });
    if (!user) {
      user = await User.create({ name: name || 'Customer', email, firebaseUid: uid });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });

    res.json({ user, token });
  } catch (error) {
    next(error);
  }
}
