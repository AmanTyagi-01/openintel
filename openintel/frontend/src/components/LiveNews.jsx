import { useState } from 'react';
import { newsChannels } from '../data/newsChannels';

export default function LiveNews() {
  const [activeChannel, setActiveChannel] = useState(newsChannels[0].id);
  const [muted, setMuted] = useState(true);

  const channel = newsChannels.find((c) => c.id === activeChannel);
  const embedUrl = channel
    ? `${channel.embedUrl}${channel.embedUrl.includes('?') ? '&' : '?'}mute=${muted ? 1 : 0}`
    : '';

  return (
    <div className="live-news">
      <div className="live-news__header">
        <div className="live-news__title">
          <span className="live-news__live-dot" />
          LIVE NEWS
          <span className="live-news__count">● {newsChannels.length}</span>
        </div>
        <div className="live-news__controls">
          <button
            className="live-news__control-btn"
            onClick={() => setMuted(!muted)}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? '🔇' : '🔊'}
          </button>
          <button className="live-news__control-btn" title="Fullscreen">⛶</button>
        </div>
      </div>

      <div className="live-news__channels">
        {newsChannels.map((ch) => (
          <button
            key={ch.id}
            className={`channel-btn ${activeChannel === ch.id ? 'channel-btn--active' : ''}`}
            onClick={() => setActiveChannel(ch.id)}
          >
            {ch.name}
          </button>
        ))}
      </div>

      <div className="live-news__player">
        {embedUrl ? (
          <iframe
            key={`${activeChannel}-${muted}`}
            src={embedUrl}
            title={`Live News - ${channel?.name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="live-news__placeholder">
            <span className="live-news__placeholder-icon">📺</span>
            <span>Select a channel</span>
          </div>
        )}
      </div>
    </div>
  );
}
