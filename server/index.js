
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const authRouter = require('./routes/authRouter');
const taskRoutes = require('./routes/taskRoutes');
const authMiddleware = require('./middleware/auth');

// Global JSON Middleware
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API is running...');
});

// Auth Routes
app.use('/api/auth',authMiddleware, authRouter);

// Task Routes
app.use('/api/tasks', taskRoutes);

// Unknown Routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Global Error Handling
app.use((err, req, res, next) => {
    if (err.name === 'ValidationError' ||
        err.name === 'CastError') {
        return res.status(400).json({
            message: err.message
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON data'
        });
    }

    console.error(err.stack);

    res.status(500).json({
        message: 'Internal Server Error'
    });
});

const PORT = process.env.PORT || 5001;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

if (require.main === module) {
    startServer();
}

module.exports = app;
