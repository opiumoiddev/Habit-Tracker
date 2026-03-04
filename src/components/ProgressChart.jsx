import { getWeeklyProgress } from '../utils/helpers';
import './ProgressChart.css';

export default function ProgressChart({ habits }) {
  const week = getWeeklyProgress(habits);
  const isEmpty = habits.length === 0;

  return (
    <div className="chart-card">
      <h3 className="chart-title">📊 Weekly Progress</h3>

      {isEmpty ? (
        <div className="chart-empty">
          <p>Add your first habit to start tracking weekly progress</p>
        </div>
      ) : (
        <>
          <div className="chart-bars">
            {week.map((day) => (
              <div key={day.date} className="chart-col">
                <span className="chart-pct">{day.pct}%</span>
                <div className="chart-bar-track">
                  <div
                    className="chart-bar-fill"
                    style={{
                      height: `${day.pct}%`,
                      background:
                        day.pct === 100
                          ? 'var(--success)'
                          : day.pct >= 50
                          ? 'var(--accent)'
                          : day.pct > 0
                          ? 'var(--warning)'
                          : 'var(--border)',
                    }}
                  />
                </div>
                <span className="chart-day">{day.day}</span>
              </div>
            ))}
          </div>

          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot" style={{ background: 'var(--success)' }} />
              100%
            </span>
            <span className="legend-item">
              <span className="legend-dot" style={{ background: 'var(--accent)' }} />
              50%+
            </span>
            <span className="legend-item">
              <span className="legend-dot" style={{ background: 'var(--warning)' }} />
              &lt;50%
            </span>
          </div>
        </>
      )}
    </div>
  );
}
