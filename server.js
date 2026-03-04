const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
})

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to my Express Server",
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    })
})

app.get("/about", (req, res) => {
    res.json({
        name: "My Express API",
        description: "Learning Express.js",
        nodeVersion: process.version,
        expressVersion: require("express/package.json").version
    })
})

app.get("/health", (req, res, next) => {
    next();
    res.json({
        status: "healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        memory: process.memoryUsage(),
    })
})

app.use((req, res) => {
    res.status(404).json({
        error: "Not Found",
        message: "The requested resource was not found",
        path: req.path
    })
})

app.listen(PORT, () => {
    console.log(`The server has started on port: ${PORT}`)
})