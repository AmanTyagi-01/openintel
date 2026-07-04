import { useState, useEffect } from 'react';
import { formatUTCTime } from '../utils/helpers';

export default function StatusBar({ mapMode, setMapMode }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="status-bar">
      <span className="status-bar__label">GLOBAL SITUATION</span>
      <span className="status-bar__time">{formatUTCTime(time)}</span>
      <div className="status-bar__map-controls">
        <div className="status-bar__controls">
          <button
            className={`mode-btn ${mapMode === '2D' ? 'mode-btn--active' : ''}`}
            onClick={() => setMapMode('2D')}
          >2D</button>
          <button
            className={`mode-btn ${mapMode === '3D' ? 'mode-btn--active' : ''}`}
            onClick={() => setMapMode('3D')}
          >3D</button>
        </div>
        <button className="fullscreen-btn" title="Fullscreen">⛶</button>
      </div>
    </div>
  );
}
