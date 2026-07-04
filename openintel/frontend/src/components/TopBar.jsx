import { useState } from 'react';
import { getThreatLevel } from '../utils/helpers';

const THREAT_PERCENT = 62;

export default function TopBar() {
  const threat = getThreatLevel(THREAT_PERCENT);

  return (
    <header className="top-bar">
      <div className="top-bar__left">
        <div className="top-bar__logo">
          <div className="top-bar__logo-icon">OI</div>
          <span className="top-bar__brand">OPENINTEL</span>
          <span className="top-bar__version">v1.0.0</span>
        </div>
        <div className="top-bar__nav-icons">
          <button className="top-bar__nav-icon active" title="Monitor">🌍</button>
          <button className="top-bar__nav-icon" title="Tech">💻</button>
          <button className="top-bar__nav-icon" title="Finance">📈</button>
          <button className="top-bar__nav-icon" title="Commodity">⛏️</button>
        </div>
      </div>

      <div className="top-bar__center">
        <a className="top-bar__github" href="#" target="_blank" rel="noopener noreferrer">
          ⭐ 47k
        </a>

        <div
          className="threat-indicator"
          style={{ borderColor: threat.color, background: threat.bg }}
        >
          <span className="threat-indicator__label">THREAT</span>
          <span className="threat-indicator__level" style={{ color: threat.color }}>
            {threat.label}
          </span>
          <div className="threat-indicator__bar">
            <div
              className="threat-indicator__fill"
              style={{ width: `${THREAT_PERCENT}%`, background: threat.color }}
            />
          </div>
          <span style={{ color: threat.color, fontSize: 12, fontWeight: 700 }}>
            {THREAT_PERCENT}%
          </span>
        </div>

        <div className="findings-badge">
          <span className="findings-badge__icon">◎</span>
          <span>25</span>
        </div>
      </div>

      <div className="top-bar__right">
        <select className="region-select" defaultValue="global">
          <option value="global">Global</option>
          <option value="europe">Europe</option>
          <option value="middle-east">Middle East</option>
          <option value="asia-pacific">Asia-Pacific</option>
          <option value="africa">Africa</option>
          <option value="americas">Americas</option>
        </select>
        <button className="search-btn">
          🔍 Search <span className="search-btn__shortcut">⌘K</span>
        </button>
      </div>
    </header>
  );
}
