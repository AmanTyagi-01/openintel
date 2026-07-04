export const newsChannels = [
  { id: 'aljazeera', name: 'AL JAZEERA', embedUrl: 'https://www.youtube.com/embed/gCNeDWCI0vo', color: '#d4a843' },
  { id: 'skynews', name: 'SKY NEWS', embedUrl: 'https://www.youtube.com/embed/9Auq9mYxFEE', color: '#c41230' },
  { id: 'euronews', name: 'EURONEWS', embedUrl: 'https://www.youtube.com/embed/pykpO5kQJ98', color: '#003399' },
  { id: 'dw', name: 'DW', embedUrl: 'https://www.youtube.com/embed/GE_SfNVNyqk', color: '#0088ce' },
  { id: 'france24', name: 'FRANCE 24', embedUrl: 'https://www.youtube.com/embed/h3MuIUNCCzI', color: '#00a2e8' },
  { id: 'cna', name: 'CNA', embedUrl: 'https://www.youtube.com/embed/XWq5kBlakcQ', color: '#e31937' },
  { id: 'ndtv', name: 'NDTV', embedUrl: 'https://www.youtube.com/embed/MN8p-Lk3-NQ', color: '#e23d28' },
  { id: 'abc', name: 'ABC NEWS', embedUrl: 'https://www.youtube.com/embed/w_Ma8oQLmSM', color: '#0069aa' },
];

export const aiBriefs = [
  {
    id: 1,
    title: 'WORLD BRIEF',
    content: 'Naval activity intensifies in the South China Sea as satellite imagery confirms increased military deployments near contested reef formations. Multiple carrier groups detected repositioning across the Indo-Pacific theater.',
    timestamp: '2 min ago',
    focalPoints: ['South China Sea', 'Taiwan Strait', 'Indo-Pacific'],
  },
  {
    id: 2,
    title: 'ENERGY ALERT',
    content: 'Global oil supply chains face disruption as Red Sea shipping attacks force major carriers to reroute around the Cape of Good Hope. Transit times increased by 10-14 days, impacting European energy markets.',
    timestamp: '15 min ago',
    focalPoints: ['Red Sea', 'Suez Canal', 'Energy Markets'],
  },
  {
    id: 3,
    title: 'CONFLICT UPDATE',
    content: 'Eastern European front lines see intensified artillery exchanges as winter operations commence. Satellite analysis reveals new defensive fortifications along a 200km stretch of the contact line.',
    timestamp: '28 min ago',
    focalPoints: ['Ukraine', 'Eastern Europe', 'NATO'],
  },
];

export const strategicPostures = [
  { region: 'Eastern Europe', status: 'critical', emoji: '🔴', detail: 'Active conflict, NATO reinforcement' },
  { region: 'Middle East', status: 'elevated', emoji: '🟠', detail: 'Multi-front tensions, shipping disruption' },
  { region: 'Indo-Pacific', status: 'elevated', emoji: '🟠', detail: 'Naval buildup, territorial disputes' },
  { region: 'Africa - Sahel', status: 'elevated', emoji: '🟠', detail: 'Insurgency spread, governance crisis' },
  { region: 'South Asia', status: 'monitoring', emoji: '🟡', detail: 'Border tensions, nuclear posturing' },
  { region: 'Americas', status: 'stable', emoji: '🟢', detail: 'Standard operations, border concerns' },
  { region: 'Arctic', status: 'monitoring', emoji: '🟡', detail: 'Resource competition, military expansion' },
];
