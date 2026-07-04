import { useState, useCallback } from 'react';
import TopBar from './components/TopBar';
import StatusBar from './components/StatusBar';
import LayersPanel from './components/LayersPanel';
import GlobalMap from './components/GlobalMap';
import MapLegend from './components/MapLegend';
import LiveNews from './components/LiveNews';
import AIInsights from './components/AIInsights';
import Footer from './components/Footer';
import './index.css';

const DEFAULT_LAYERS = new Set([
  'conflicts', 'bases', 'hotspots', 'nuclear', 'iranAttacks',
]);

export default function App() {
  const [activeLayers, setActiveLayers] = useState(DEFAULT_LAYERS);
  const [timeRange, setTimeRange] = useState('7d');
  const [mapMode, setMapMode] = useState('2D');

  const toggleLayer = useCallback((layer) => {
    setActiveLayers((prev) => {
      const next = new Set(prev);
      if (next.has(layer)) next.delete(layer);
      else next.add(layer);
      return next;
    });
  }, []);

  return (
    <div className="app-container">
      <TopBar />
      <StatusBar mapMode={mapMode} setMapMode={setMapMode} />
      <div className="main-content">
        <LayersPanel
          activeLayers={activeLayers}
          toggleLayer={toggleLayer}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
        />
        <div className="map-area">
          <GlobalMap activeLayers={activeLayers} mapMode={mapMode} />
          <MapLegend />
        </div>
      </div>
      <div className="bottom-panels">
        <LiveNews />
        <AIInsights />
      </div>
      <Footer />
    </div>
  );
}