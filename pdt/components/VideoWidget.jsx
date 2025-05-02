"use client";
import { useVideoPlayer } from "./VideoPlayerContext";

export default function VideoWidget() {
  const { videoId, setVideoId } = useVideoPlayer();
  if (!videoId) return null;
  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      width: 340,
      height: 200,
      background: '#fff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      borderRadius: 8,
      zIndex: 9999,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{display:'flex', justifyContent:'flex-end', background:'#fafafa', padding:'2px 6px'}}>
        <button onClick={() => setVideoId(null)} style={{border:'none', background:'none', fontSize:18, cursor:'pointer'}}>&times;</button>
      </div>
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{flex:1}}
      ></iframe>
    </div>
  );
}
