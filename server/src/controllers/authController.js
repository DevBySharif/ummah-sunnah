import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { initializeFirebaseAdmin } from '../config/firebase-admin.js';

export async function handleLogin(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    if (!process.env.FIREBASE_API_KEY) {
      return res.status(500).json({ message: 'Server misconfiguration: Firebase API key is missing.' });
    }

    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, returnSecureToken: true }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(400).json({
        message: data?.error?.message || 'Invalid email or password.',
      });
    }

    const { localId: uid, displayName, email: userEmail } = data;

    let user = await User.findOne({ firebaseUid: uid });
    if (!user) {
      user = await User.create({
        name: displayName || 'Customer',
        email: userEmail || email,
        firebaseUid: uid,
      });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });

    res.json({ user, token });
  } catch (error) {
    next(error);
  }
}

export async function handleRegister(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const authAdmin = initializeFirebaseAdmin();
    const userRecord = await authAdmin.auth().createUser({
      email,
      password,
      displayName: name,
    });

    let user = await User.findOne({ firebaseUid: userRecord.uid });
    if (!user) {
      user = await User.create({ name, email, firebaseUid: userRecord.uid });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });

    res.status(201).json({ user, token });
  } catch (error) {
    next(error);
  }
}
