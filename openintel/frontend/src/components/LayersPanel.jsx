import { useState } from 'react';

const LAYERS = [
  { id: 'conflicts', name: 'Conflict Zones', icon: '✕', color: '#ff3c3c', category: 'Critical Events' },
  { id: 'hotspots', name: 'Intel Hotspots', icon: '◉', color: '#ff8c00', category: 'Critical Events' },
  { id: 'iranAttacks', name: 'Iran Attacks', icon: '🎯', color: '#ff1a5e', category: 'Critical Events' },
  { id: 'bases', name: 'Military Bases', icon: '🏛', color: '#3b82f6', category: 'Infrastructure' },
  { id: 'nuclear', name: 'Nuclear Sites', icon: '☢', color: '#a855f7', category: 'Infrastructure' },
  { id: 'cables', name: 'Undersea Cables', icon: '〰', color: '#06b6d4', category: 'Infrastructure' },
  { id: 'pipelines', name: 'Pipelines', icon: '⟿', color: '#84cc16', category: 'Infrastructure' },
  { id: 'irradiators', name: 'Gamma Irradiators', icon: '⚠', color: '#eab308', category: 'Monitoring' },
  { id: 'radiation', name: 'Radiation Watch', icon: '☢', color: '#f59e0b', category: 'Monitoring' },
  { id: 'spaceports', name: 'Spaceports', icon: '🚀', color: '#8b5cf6', category: 'Monitoring' },
  { id: 'climate', name: 'Climate Anomalies', icon: '🌡', color: '#f97316', category: 'Monitoring' },
  { id: 'internet', name: 'Internet Disruptions', icon: '📡', color: '#ec4899', category: 'Monitoring' },
  { id: 'sanctions', name: 'Sanctions', icon: '⛔', color: '#ef4444', category: 'Economic' },
  { id: 'waterways', name: 'Waterways', icon: '🌊', color: '#0ea5e9', category: 'Economic' },
];

const TIME_RANGES = ['1h', '6h', '24h', '48h', '7d', 'All'];

export default function LayersPanel({ activeLayers, toggleLayer, timeRange, setTimeRange }) {
  const [search, setSearch] = useState('');

  const filteredLayers = LAYERS.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [...new Set(filteredLayers.map((l) => l.category))];

  const allActive = LAYERS.every((l) => activeLayers.has(l.id));
  const toggleAll = () => {
    if (allActive) {
      LAYERS.forEach((l) => { if (activeLayers.has(l.id)) toggleLayer(l.id); });
    } else {
      LAYERS.forEach((l) => { if (!activeLayers.has(l.id)) toggleLayer(l.id); });
    }
  };

  return (
    <aside className="layers-panel">
      <div className="layers-panel__header">
        <span className="layers-panel__title">LAYERS</span>
        <button className="layers-panel__toggle-all" onClick={toggleAll}>
          {allActive ? 'None' : 'All'}
        </button>
      </div>

      <div className="time-range">
        {TIME_RANGES.map((t) => (
          <button
            key={t}
            className={`time-range__btn ${timeRange === t ? 'time-range__btn--active' : ''}`}
            onClick={() => setTimeRange(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <input
        className="layers-panel__search"
        type="text"
        placeholder="Search layers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="layers-panel__list">
        {categories.map((cat) => (
          <div key={cat}>
            <div className="layers-panel__category">{cat}</div>
            {filteredLayers
              .filter((l) => l.category === cat)
              .map((layer) => {
                const isActive = activeLayers.has(layer.id);
                return (
                  <div
                    key={layer.id}
                    className="layer-item"
                    onClick={() => toggleLayer(layer.id)}
                  >
                    <div
                      className={`layer-item__checkbox ${isActive ? 'layer-item__checkbox--active' : ''}`}
                      style={isActive ? { borderColor: layer.color, background: layer.color } : {}}
                    >
                      {isActive ? '✓' : ''}
                    </div>
                    <span className="layer-item__icon">{layer.icon}</span>
                    <span className="layer-item__name">{layer.name}</span>
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </aside>
  );
}
