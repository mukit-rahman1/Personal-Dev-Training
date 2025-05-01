'use client';
import { useEffect, useMemo } from 'react';

export default function RandomTenorGif() {
  // List of Tenor post IDs
  const gifPostIds = [
    '16998086966413424941'
  ];

  // Randomly pick on mount
  const randomPostId = useMemo(() => {
    const index = Math.floor(Math.random() * gifPostIds.length);
    return gifPostIds[index];
  }, []);

  // Load Tenor script once
  useEffect(() => {
    const scriptId = 'tenor-embed';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.src = 'https://tenor.com/embed.js';
      script.async = true;
      script.id = scriptId;
      document.body.appendChild(script);
    }
  }, []);

  const embedHTML = `
    <div class="tenor-gif-embed"
         data-postid="${randomPostId}"
         data-share-method="host"
         data-aspect-ratio="1.77857"
         data-width="100%">
      <a href="https://tenor.com/view/${randomPostId}">Anime Meme GIF</a> from 
      <a href="https://tenor.com/search/anime-gifs">Anime GIFs</a>
    </div>
  `;

  return <div dangerouslySetInnerHTML={{ __html: embedHTML }} />;
}
