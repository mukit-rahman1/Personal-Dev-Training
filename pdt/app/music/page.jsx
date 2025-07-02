"use client";

import React, { useState } from "react";

export default function MusicPage() {
  // Search by Mood
  const [searchMood, setSearchMood] = useState("");
  const [moodResults, setMoodResults] = useState([]);

  // Search by Similar Song
  const [searchSong, setSearchSong] = useState("");
  const [songResults, setSongResults] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleMoodSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMoodResults([]);

    try {
      const res = await fetch(
        `/api/spotify/moodRecommend?query=${encodeURIComponent(searchMood)}`
      );
      const data = await res.json();
      if (data.tracks) setMoodResults(data.tracks);
      else setError("No results found.");
    } catch {
      setError("Error fetching mood recommendations.");
    }

    setLoading(false);
  };

  const handleSongSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSongResults([]);

    try {
      const res = await fetch(
        `/api/spotify/search?query=${encodeURIComponent(searchSong)}`
      );
      const data = await res.json();
      if (data.tracks) setSongResults(data.tracks);
      else setError("No results found.");
    } catch {
      setError("Error searching songs.");
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 24 }}>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
        AI Music Recommender
      </h2>

      <h2 style={{ marginTop: 32 }}>Search by Mood</h2>
      <form onSubmit={handleMoodSearch} style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={searchMood}
          onChange={(e) => setSearchMood(e.target.value)}
          placeholder="e.g. chill lofi beats for studying"
          style={{ padding: 8, width: "70%", fontSize: 16 }}
        />
        <button
          type="submit"
          style={{ padding: 8, marginLeft: 8, fontSize: 16 }}
        >
          Search Mood
        </button>
      </form>


      <h2 style={{ marginTop: 32 }}>Search by Name</h2>
      <form onSubmit={handleSongSearch} style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={searchSong}
          onChange={(e) => setSearchSong(e.target.value)}
          placeholder="e.g. Blinding Lights"
          style={{ padding: 8, width: "70%", fontSize: 16 }}
        />
        <button
          type="submit"
          style={{ padding: 8, marginLeft: 8, fontSize: 16 }}
        >
          Search
        </button>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}

      {moodResults.length > 0 && (
        <div>
          <h3>Recommended for your Mood:</h3>
          {moodResults.map((track) => (
            <div
              key={track.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <img
                src={track.album.images[2]?.url}
                alt={track.name}
                style={{
                  width: 50,
                  height: 50,
                  objectFit: "cover",
                  marginRight: 12,
                }}
              />
              <div>
                <div style={{ fontWeight: 600 }}>{track.name}</div>
                <div style={{ fontSize: 12, color: "#555" }}>
                  {track.artists.map((a) => a.name).join(", ")}
                </div>
                <a
                  href={`https://open.spotify.com/track/${track.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12, color: "#1DB954" }}
                >
                  Open in Spotify
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- song results --- */}
      {songResults.length > 0 && (
        <div>
          <h3>Similar Songs:</h3>
          {songResults.map((track) => (
            <div
              key={track.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <img
                src={track.album.images[2]?.url}
                alt={track.name}
                style={{
                  width: 50,
                  height: 50,
                  objectFit: "cover",
                  marginRight: 12,
                }}
              />
              <div>
                <div style={{ fontWeight: 600 }}>{track.name}</div>
                <div style={{ fontSize: 12, color: "#555" }}>
                  {track.artists.map((a) => a.name).join(", ")}
                </div>
                <a
                  href={`https://open.spotify.com/track/${track.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 12, color: "#1DB954" }}
                >
                  Open in Spotify
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
