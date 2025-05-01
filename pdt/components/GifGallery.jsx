'use client';
import { useEffect, useRef } from 'react';

export default function GifGallery() {
  const gifPostIds = [
    '13136578',
    '26450955',
    '23854320',
    '19004739',
    '9260103',
    '18313333',
    '15536286',
    '12024326790700079469',
    '25541312',
    '23245021',
    '19437633',
    '24879767',
    '7600398226612946951',
    '1852406690039569172',
    '14683490526399711155',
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
