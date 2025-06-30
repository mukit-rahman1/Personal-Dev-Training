"use client";

import React, { useState } from "react";

export default function MusicPage() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch(`/api/spotify/search?query=${encodeURIComponent(search)}`);
      const data = await response.json();

      if (data.tracks && data.tracks.length > 0) {
        setResults(data.tracks);
      } else {
        setError("No results found.");
      }
    } catch (err) {
      setError("Error fetching from Spotify API.", err.message);
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 24 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>
        Spotify Music Search
      </h1>
      <form onSubmit={handleSearch} style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a song or artist"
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

      <div>
        {results.map((track) => (
          <div
            key={track.id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 12,
              cursor: "pointer",
            }}
            onClick={() =>
              window.open(`https://open.spotify.com/track/${track.id}`, "_blank")
            }
          >
            <img
              src={track.album.images[2]?.url}
              alt={track.name}
              style={{ width: 50, height: 50, objectFit: "cover", marginRight: 12 }}
            />
            <div>
              <div style={{ fontWeight: 600 }}>{track.name}</div>
              <div style={{ fontSize: 12, color: "#555" }}>
                {track.artists.map((a) => a.name).join(", ")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
