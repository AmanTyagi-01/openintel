export default function MapLegend() {
  return (
    <div className="map-legend">
      <span className="map-legend__label">LEGEND</span>
      <div className="map-legend__items">
        <div className="map-legend__item">
          <span className="map-legend__dot" style={{ background: '#ff3c3c', borderColor: '#ff6b6b' }} />
          High Alert
        </div>
        <div className="map-legend__item">
          <span className="map-legend__dot" style={{ background: '#ff8c00', borderColor: '#ffb347' }} />
          Elevated
        </div>
        <div className="map-legend__item">
          <span className="map-legend__dot" style={{ background: '#ffd000', borderColor: '#ffe066' }} />
          Monitoring
        </div>
        <div className="map-legend__item">
          <span className="map-legend__dot" style={{ background: '#ff1a5e', borderColor: '#ff4d7f' }} />
          Conflict Zone
        </div>
        <div className="map-legend__item">
          <span className="map-legend__triangle" style={{ borderBottomColor: '#3b82f6' }} />
          Base
        </div>
        <div className="map-legend__item">
          <span className="map-legend__dot" style={{ background: '#a855f7', borderColor: '#c084fc' }} />
          Nuclear
        </div>
      </div>
      <span className="map-legend__mode">WebGL</span>
    </div>
  );
}
