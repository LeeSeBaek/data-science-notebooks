import React from 'react';
import VideoGenerator from './components/VideoGenerator';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">AI Content Platform</h1>
      </header>
      <main className="flex-grow p-4 flex justify-center items-center">
        <div className="w-full max-w-2xl">
          <VideoGenerator />
        </div>
      </main>
      <footer className="bg-gray-800 text-white p-4 text-center">
        <p>&copy; 2025 AI Content Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
