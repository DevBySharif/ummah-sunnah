import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';

const sampleProducts = [
  {
    name: 'Attar-e-Roshan (আত্তার-এ-রোশন)',
    slug: 'attar-e-roshan',
    description: 'A fragrant attar with warm rose, saffron, and oud notes for everyday elegance.',
    price: 850,
    category: 'Attar',
    stock: 25,
    images: ['https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    tags: ['attar', 'rose', 'oud'],
  },
  {
    name: 'Miswak Classic (মিসওয়াক ক্লাসিক)',
    slug: 'miswak-classic',
    description: 'Natural miswak sticks for gentle oral care and Sunnah-approved cleanliness.',
    price: 120,
    category: 'Miswak',
    stock: 80,
    images: ['https://images.unsplash.com/photo-1588672746747-0c3c10fb9c7f?auto=format&fit=crop&w=1200&q=80'],
    tags: ['miswak', 'oral care', 'sunnah'],
  },
  {
    name: 'Hijab Bloom (হিজাব ব্লুম)',
    slug: 'hijab-bloom',
    description: 'Lightweight hijab in soft fabric with gentle drape and rich color tones.',
    price: 620,
    category: 'Hijab',
    stock: 40,
    images: ['https://images.unsplash.com/photo-1520974728115-717a22e27162?auto=format&fit=crop&w=1200&q=80'],
    tags: ['hijab', 'fashion', 'modest wear'],
  },
  {
    name: 'Quran Majid (কুরআন মাজিদ)',
    slug: 'quran-majid',
    description: 'Beautiful Bengali-English Quran with tajweed rules and clear Arabic script.',
    price: 1150,
    category: 'Books',
    stock: 15,
    images: ['https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    tags: ['quran', 'book', 'study'],
  },
  {
    name: 'Attar-e-Qasr (আত্তার-এ-কাসর)',
    slug: 'attar-e-qasr',
    description: 'Balanced attar with jasmine, citrus, and musk for daily fragrance.',
    price: 930,
    category: 'Attar',
    stock: 18,
    images: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80'],
    tags: ['attar', 'jasmine', 'musk'],
  },
  {
    name: 'Premium Miswak Set (প্রিমিয়াম মিসওয়াক সেট)',
    slug: 'premium-miswak-set',
    description: 'A premium bundle of fresh miswak sticks with a travel-friendly carrying case.',
    price: 320,
    category: 'Miswak',
    stock: 55,
    images: ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'],
    tags: ['miswak', 'bundle', 'travel'],
  },
  {
    name: 'Everyday Hijab Set (এভরিডে হিজাব সেট)',
    slug: 'everyday-hijab-set',
    description: 'Set of comfortable hijabs perfect for daily wear in breathable fabric.',
    price: 1450,
    category: 'Hijab',
    stock: 32,
    images: ['https://images.unsplash.com/photo-1543589077-3b5e9d584337?auto=format&fit=crop&w=1200&q=80'],
    tags: ['hijab', 'everyday', 'set'],
  },
  {
    name: 'Sunnah Lifestyle Guide (সুন্নাহ লাইফস্টাইল গাইড)',
    slug: 'sunnah-lifestyle-guide',
    description: 'A practical Bengali guide to Islamic lifestyle, rituals, and daily habits.',
    price: 450,
    category: 'Books',
    stock: 22,
    images: ['https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=1200&q=80'],
    tags: ['book', 'lifestyle', 'sunnah'],
  },
  {
    name: 'Attar-e-Mubarak (আত্তার-এ-মুবারক)',
    slug: 'attar-e-mubarak',
    description: 'A sacred blend of saffron, sandalwood, and amber for special occasions.',
    price: 1640,
    category: 'Attar',
    stock: 14,
    images: ['https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=1200&q=80'],
    featured: true,
    tags: ['attar', 'saffron', 'amber'],
  },
  {
    name: 'Hijab Care Essentials (হিজাব কেয়ার এসেনশিয়াল)',
    slug: 'hijab-care-essentials',
    description: 'Care set for hijab maintenance with gentle detergent and storage pouch.',
    price: 370,
    category: 'Hijab',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80'],
    tags: ['hijab', 'care', 'accessory'],
  },
];

async function seed() {
  try {
    connectDB();

    mongoose.connection.once('open', async () => {
      console.log('MongoDB connection established for seeding.');

      const slugs = sampleProducts.map((product) => product.slug);
      await Product.deleteMany({ slug: { $in: slugs } });
      const created = await Product.insertMany(sampleProducts);

      console.log(`Seeded ${created.length} products successfully.`);
      process.exit(0);
    });

    mongoose.connection.on('error', (error) => {
      console.error('MongoDB connection error:', error);
      process.exit(1);
    });
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
