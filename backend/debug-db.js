const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blog_db';
console.log('Testing connection to:', uri);

mongoose.connect(uri)
    .then(() => {
        console.log('SUCCESS: Connected to MongoDB');
        console.log('State:', mongoose.connection.readyState);
        // Try a simple operation
        return mongoose.connection.db.admin().ping();
    })
    .then(() => {
        console.log('SUCCESS: Pinged Admin DB');
        process.exit(0);
    })
    .catch(err => {
        console.error('FAILURE: Could not connect', err);
        process.exit(1);
    });
