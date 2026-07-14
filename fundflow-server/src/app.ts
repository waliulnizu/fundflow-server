import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

// ১. পরিবেশ ভেরিয়েবল সচল করা (রিকোয়ারমেন্ট অনুযায়ী সিকিউরিটির জন্য)
dotenv.config();

const app: Express = express();

// ২. মিডলওয়্যার যুক্ত করা (ফ্রন্টএন্ডের সাথে ডেটা আদান-প্রদান করার জন্য)
app.use(cors());
app.use(express.json()); // এটি ফ্রন্টএন্ড থেকে আসা ইউজারের ডাটা পড়তে সাহায্য করবে

// ৩. আপনার নেওয়া সেই টেস্ট রুট
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// ৪. পোর্টের মান এনভায়রনমেন্ট থেকে নেওয়া, না থাকলে ডিফল্ট ৫০০০
const port = process.env.PORT || 5000;


// সার্ভার স্টার্ট করার মূল ফাংশন
const startServer = async () => {
  // ১. প্রথমে ডাটাবেজ কানেক্ট করাচ্ছি আলাদা ফাইল থেকে এনে
  await connectDB();

  // ২. ডাটাবেজ সফল হলে সার্ভার লিসেন করবে
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
};

startServer();