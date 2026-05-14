import NewsletterSubscription from '../models/NewsletterSubscription.js';

export async function subscribeNewsletter(req, res, next) {
  try {
    const email = req.body.email;
    if (!email) return res.status(400).json({ message: 'Email is required.' });

    const existing = await NewsletterSubscription.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'This email is already subscribed.' });
    }

    const subscription = await NewsletterSubscription.create({ email });
    res.status(201).json({ data: subscription, message: `Subscribed ${email} to the newsletter.` });
  } catch (error) {
    next(error);
  }
}
