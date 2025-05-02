'use client';
import React, { useState } from 'react'

export default function page() {
  const [code, setCode] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setResponse('Trying my best your read your beautifully elegant flawless code...');

    const res = await fetch('/api/codeReview', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    setResponse(data.feedback);
    setLoading(false);
  }


  return (
    <div className='p-6 max-w-4xl mx-auto'>
      <h1 className='text-4xl font-bold mb-4 text-center'>Code Review</h1>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter your code here..."
        className='w-full h-64 p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
      />
      <button
        onClick={handleSubmit}
        className='mt-4 px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600'
      >
        Submit
      </button>
      {loading && <p className='mt-4 text-center'>Loading...</p>}
      {response && <p className='mt-4 text-center'>{response}</p>}
    </div>
  )
}

