import mongoose from 'mongoose';

import {dbConfig} from "../config/env.config.js";

const dbURI = dbConfig.MONGO_URI;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(dbURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);

  }
};

export default connectDB;