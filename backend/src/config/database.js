const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    // Hardcoded fallback for 100% certainty during local dev if env fails
    const URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blog_db';

    // Loop until connected to prevent server from starting without DB
    while (true) {
        try {
            console.log(`Attempting to connect to MongoDB at: ${URI}`);
            await mongoose.connect(URI, {
                serverSelectionTimeoutMS: 5000
            });
            console.log('MongoDB Connected Successfully');

            mongoose.connection.on('error', err => {
                console.error('MongoDB runtime connection error:', err);
            });

            mongoose.connection.on('disconnected', () => {
                console.warn('MongoDB disconnected');
            });

            // Exit loop on successful connection
            break;

        } catch (err) {
            console.error('MongoDB Connection Error:', err.message);
            console.log('Retrying in 5 seconds...');
            // Wait 5 seconds before retrying
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }
};

module.exports = connectDB;
