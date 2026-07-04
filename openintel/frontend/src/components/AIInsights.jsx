import { useState } from 'react';
import { aiBriefs, strategicPostures } from '../data/newsChannels';

export default function AIInsights() {
  const [activeBrief, setActiveBrief] = useState(0);

  return (
    <div className="ai-insights">
      <div className="ai-insights__header">
        <div className="ai-insights__title">
          AI INSIGHTS
          <span style={{ fontSize: 14, cursor: 'help' }} title="AI-generated intelligence analysis">ⓘ</span>
        </div>
        <span className="ai-insights__live-badge">LIVE</span>
      </div>

      <div className="ai-insights__body">
        {/* World Brief Cards */}
        {aiBriefs.map((brief, i) => (
          <div key={brief.id} className="brief-card">
            <div className="brief-card__header">
              <span className="brief-card__title">
                🔷 {brief.title}
              </span>
              <span className="brief-card__time">{brief.timestamp}</span>
            </div>
            <p className="brief-card__content">{brief.content}</p>
            <div className="brief-card__focal">
              {brief.focalPoints.map((fp) => (
                <span key={fp} className="focal-tag">{fp}</span>
              ))}
            </div>
          </div>
        ))}

        {/* Strategic Posture */}
        <div className="posture-section">
          <div className="posture-section__header">
            🛡 AI STRATEGIC POSTURE
          </div>
          {strategicPostures.map((p) => (
            <div key={p.region} className="posture-item">
              <div className="posture-item__left">
                <span>{p.emoji}</span>
                <span className="posture-item__region">{p.region}</span>
              </div>
              <span className="posture-item__detail">{p.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
