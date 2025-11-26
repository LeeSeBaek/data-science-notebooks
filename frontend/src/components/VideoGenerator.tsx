import React, { useState } from 'react';

const VideoGenerator: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateVideo = async () => {
    setIsLoading(true);
    setError(null);
    setResponse(null);

    const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';

    try {
      const res = await fetch(`${apiBaseUrl}/api/generate-content`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: "AI",
          style: "educational"
        }),
      });

      if (!res.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-lg bg-white">
      <h2 className="text-xl font-bold mb-4">Video Generator</h2>
      <div className="flex flex-col items-center">
        <button
          onClick={handleGenerateVideo}
          disabled={isLoading}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
        >
          {isLoading ? 'Generating...' : 'Start Video Generation'}
        </button>

        {response && (
          <div className="mt-4 p-4 bg-green-100 rounded-lg w-full text-left">
            <h3 className="font-bold">Success!</h3>
            <pre className="mt-2 whitespace-pre-wrap">{JSON.stringify(response, null, 2)}</pre>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-100 rounded-lg w-full text-left">
            <h3 className="font-bold">Error</h3>
            <p>{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoGenerator;
