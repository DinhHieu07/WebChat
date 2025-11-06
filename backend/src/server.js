require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db.js');
const { connectRedis } = require('./config/redis.js');

const cors = require('cors');
const cookieParser = require('cookie-parser');
const routes = require('./routes/route.js');

const app = express();

// CORS middleware với logic linh hoạt
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// Connect to MongoDB
connectDB();

app.use('/api', routes);

const PORT = process.env.PORT || 5000;

(async () => {
    try {
        await connectRedis();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
})();