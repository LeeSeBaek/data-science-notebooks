import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON bodies

app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// Placeholder API endpoint
app.post('/api/generate-content', (req, res) => {
  const { topic, style } = req.body;
  console.log('Received request:', { topic, style });

  // Placeholder response
  res.json({
    status: "success",
    message: "Request received, processing started.",
    data: {
      script: `This is a placeholder script about ${topic} in a ${style} style.`,
      audioUrl: "https://example.com/placeholder.mp3",
      audioDuration: 30
    }
  });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
