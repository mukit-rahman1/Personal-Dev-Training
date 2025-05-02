"use client";
import React, { createContext, useContext, useState } from "react";

const VideoPlayerContext = createContext();

export function useVideoPlayer() {
  return useContext(VideoPlayerContext);
}

export function VideoPlayerProvider({ children }) {
  const [videoId, setVideoId] = useState(null);
  return (
    <VideoPlayerContext.Provider value={{ videoId, setVideoId }}>
      {children}
    </VideoPlayerContext.Provider>
  );
}
