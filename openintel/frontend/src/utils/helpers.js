export function formatUTCTime(date) {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const d = days[date.getUTCDay()];
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const m = months[date.getUTCMonth()];
  const y = date.getUTCFullYear();
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${d}, ${dd} ${m} ${y} ${hh}:${mm}:${ss} UTC`;
}

export function getThreatLevel(percent) {
  if (percent >= 80) return { label: 'CRITICAL', color: '#ff3c3c', bg: 'rgba(255,60,60,0.15)' };
  if (percent >= 60) return { label: 'HIGH', color: '#ff8c00', bg: 'rgba(255,140,0,0.15)' };
  if (percent >= 40) return { label: 'ELEVATED', color: '#ffd000', bg: 'rgba(255,208,0,0.15)' };
  if (percent >= 20) return { label: 'GUARDED', color: '#00d4ff', bg: 'rgba(0,212,255,0.15)' };
  return { label: 'LOW', color: '#00ff88', bg: 'rgba(0,255,136,0.15)' };
}

export function getTimeAgo(dateStr) {
  return dateStr || 'Recently';
}
