const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Load the PRD data
let prdData;
try {
    const prdPath = path.join(__dirname, 'prd.json');
    const prdFileContent = fs.readFileSync(prdPath, 'utf8');
    prdData = JSON.parse(prdFileContent);
} catch (error) {
    console.error('Error loading or parsing prd.json:', error.message);
    process.exit(1);
}

// Middleware to handle JSON responses
app.use(express.json());

// --- API Endpoints ---

// Root endpoint
app.get('/', (req, res) => {
    res.send('PRD API is running. Use endpoints like /api/requirements to get data.');
});

// Get all functional requirements
app.get('/api/requirements', (req, res) => {
    res.json(prdData.functionalSpecifications);
});

// Get a specific functional requirement by ID
app.get('/api/requirements/:id', (req, res) => {
    const requirement = prdData.functionalSpecifications.find(r => r.id === req.params.id);
    if (requirement) {
        res.json(requirement);
    } else {
        res.status(404).json({ message: 'Requirement not found' });
    }
});

// Get all user stories
app.get('/api/user-stories', (req, res) => {
    res.json(prdData.userStories);
});

// Get a specific user story by ID
app.get('/api/user-stories/:id', (req, res) => {
    const story = prdData.userStories.find(s => s.id === req.params.id);
    if (story) {
        res.json(story);
    } else {
        res.status(404).json({ message: 'User story not found' });
    }
});

// Get the database schema
app.get('/api/database', (req, res) => {
    res.json(prdData.databaseSchema);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
