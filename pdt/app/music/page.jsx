"use client";
import React, { useState } from 'react';
import { useVideoPlayer } from '@/components/VideoPlayerContext';

const YOUTUBE_API_KEY = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

export default function MusicPage() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setVideoId } = useVideoPlayer();

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults([]);
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&q=${encodeURIComponent(search)}&key=${YOUTUBE_API_KEY}`
      );
      const data = await response.json();
      if (data.items) setResults(data.items);
      else setError('No results found.');
    } catch (err) {
      setError('Error fetching from YouTube API.');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>YouTube Music Search</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search for a song or artist"
          style={{ padding: 8, width: '70%', fontSize: 16 }}
        />
        <button type="submit" style={{ padding: 8, marginLeft: 8, fontSize: 16 }}>
          Search
        </button>
      </form>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div>
        {results.map(item => (
          <div key={item.id.videoId} style={{ display: 'flex', alignItems: 'center', marginBottom: 12, cursor: 'pointer' }} onClick={() => setVideoId(item.id.videoId)}>
            <img src={item.snippet.thumbnails.default.url} alt={item.snippet.title} style={{ marginRight: 12 }} />
            <div>
              <div style={{ fontWeight: 600 }}>{item.snippet.title}</div>
              <div style={{ fontSize: 12, color: '#555' }}>{item.snippet.channelTitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}