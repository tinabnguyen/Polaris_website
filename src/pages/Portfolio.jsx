import React, { useState } from 'react';
import './styles/Portfolio.css';
import videos from '../data/videos.json';

export default function Portfolio() {
  const [errorThumbs, setErrorThumbs] = useState({});

  const handleError = (id) => {
    setErrorThumbs((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="portfolio-container">
      <h1 className="portfolio-title">portfolio</h1>
      <div className="video-grid">
        {videos.map((video) => {
          const fallback = errorThumbs[video.id];
          const thumbnail = fallback
            ? `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`
            : `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;

          return (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={thumbnail}
                alt="YouTube thumbnail"
                className="video-thumb"
                onError={() => handleError(video.id)}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
