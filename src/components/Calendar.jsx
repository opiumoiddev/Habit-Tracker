import { useMemo } from 'react';
import { getMonthCalendar } from '../utils/helpers';
import './Calendar.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar({ habits }) {
  const calendar = useMemo(() => getMonthCalendar(habits), [habits]);
  const isEmpty = habits.length === 0;

  const monthName = new Date().toLocaleDateString('en', {
    month: 'long',
    year: 'numeric',
  });

  function cellClass(cell) {
    if (!cell) return '';
    if (cell.isFuture) return 'cal-future';
    if (cell.pct === 100) return 'cal-full';
    if (cell.pct >= 50) return 'cal-half';
    if (cell.pct > 0) return 'cal-low';
    return 'cal-empty';
  }

  return (
    <div className="calendar-card">
      <h3 className="calendar-title">📅 {monthName}</h3>

      {isEmpty ? (
        <div className="chart-empty">
          <p>Your monthly activity will appear here once you add habits</p>
        </div>
      ) : (
        <>
          <div className="calendar-grid">
            {WEEKDAYS.map((d) => (
              <span key={d} className="cal-header">
                {d}
              </span>
            ))}

            {calendar.map((cell, i) =>
              cell === null ? (
                <span key={`empty-${i}`} className="cal-cell" />
              ) : (
                <span
                  key={cell.date}
                  className={`cal-cell cal-day ${cellClass(cell)} ${
                    cell.isToday ? 'cal-today' : ''
                  }`}
                  title={`${cell.date}: ${cell.completed}/${cell.total} completed`}
                >
                  {cell.day}
                </span>
              )
            )}
          </div>

          <div className="cal-legend">
            <span className="cal-legend-item"><span className="cal-dot cal-dot--full" /> All done</span>
            <span className="cal-legend-item"><span className="cal-dot cal-dot--half" /> 50%+</span>
            <span className="cal-legend-item"><span className="cal-dot cal-dot--low" /> &lt;50%</span>
            <span className="cal-legend-item"><span className="cal-dot cal-dot--empty" /> None</span>
          </div>
        </>
      )}
    </div>
  );
}
