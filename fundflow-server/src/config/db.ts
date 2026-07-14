import mongoose from 'mongoose';

// ডাটাবেজ কানেক্ট করার আলাদা মডিউলার ফাংশন
export const connectDB = async (): Promise<void> => {
  try {
    // .env ফাইল থেকে DATABASE_URL রিড করা হচ্ছে
    await mongoose.connect(process.env.DATABASE_URL as string);
    console.log('Database connect Successfully 🎉');
  } catch (error) {
    console.error('Database connection fail: ❌', error);
    process.exit(1); // কানেকশন ফেইল করলে পুরো প্রসেস বন্ধ করে দেওয়ার অফিশিয়াল নিয়ম
  }
};  