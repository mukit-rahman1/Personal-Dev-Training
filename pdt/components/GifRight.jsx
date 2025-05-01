'use client';
import { useEffect, useRef } from 'react';

export default function RandomTenorGif() {
  // List of Tenor post IDs
  const gifPostIds = [
    '16998086966413424941',
    '19894559',
    '25697842',
    '19048350',
    '13154416',
    '16991334',
    '26082472',
    '22050980',
    '12070559541298152149',
    '26036173',
    '20413728',
    '15529479969602318639',
    '25849887',
    '15937550'
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    const postId = gifPostIds[Math.floor(Math.random() * gifPostIds.length)];
    containerRef.current.innerHTML = '';

    // Embed div
    const embedDiv = document.createElement('div');
    embedDiv.className = 'tenor-gif-embed';
    embedDiv.setAttribute('data-postid', postId);
    embedDiv.setAttribute('data-share-method', 'host');
    embedDiv.setAttribute('data-aspect-ratio', '1.77857');
    embedDiv.setAttribute('data-width', '100%');
    containerRef.current.appendChild(embedDiv);

    // Remove old script if it exists
    const oldScript = document.getElementById('tenor-script');
    if (oldScript) {
      oldScript.remove();
    }

    // Append new script
    const script = document.createElement('script');
    script.src = 'https://tenor.com/embed.js';
    script.async = true;
    script.id = 'tenor-script';
    script.onload = () => {
      if (window.__TenorEmbedHandler) {
        window.__TenorEmbedHandler.render();
      }
    };

    document.body.appendChild(script);
  }, []);

  return <div ref={containerRef} />;
}
