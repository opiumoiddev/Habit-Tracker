import './Dashboard.css';

const cards = [
  { key: 'total',          label: 'Total Habits',  icon: '📊', color: '#6366f1' },
  { key: 'completedToday', label: 'Done Today',     icon: '✅', color: '#22c55e' },
  { key: 'bestStreak',     label: 'Best Streak',    icon: '🔥', color: '#f59e0b' },
  { key: 'overallRate',    label: 'Success Rate',   icon: '📈', color: '#06b6d4' },
];

function formatValue(key, stats) {
  if (stats.total === 0) {
    switch (key) {
      case 'total':          return '0';
      case 'completedToday': return '—';
      case 'bestStreak':     return '—';
      case 'overallRate':    return '—';
      default:               return '—';
    }
  }
  switch (key) {
    case 'completedToday':
      return `${stats.completedToday}/${stats.total}`;
    case 'bestStreak':
      return `${stats.bestStreak}d`;
    case 'overallRate':
      return `${stats.overallRate}%`;
    default:
      return stats[key];
  }
}

export default function Dashboard({ stats }) {
  return (
    <div className="dashboard">
      {cards.map((card, i) => (
        <div
          key={card.key}
          className="stat-card"
          style={{
            '--card-accent': card.color,
            animationDelay: `${i * 0.08}s`,
          }}
        >
          <div className="stat-icon-wrap">
            <span className="stat-icon">{card.icon}</span>
          </div>
          <div className="stat-info">
            <span className="stat-value">{formatValue(card.key, stats)}</span>
            <span className="stat-label">{card.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
