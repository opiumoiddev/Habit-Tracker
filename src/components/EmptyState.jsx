import './EmptyState.css';

export default function EmptyState({ onAdd }) {
  return (
    <div className="empty">
      <div className="empty-icon">🌱</div>
      <h3 className="empty-title">No habits yet</h3>
      <p className="empty-text">
        Start building your routine by adding your first habit. Small steps lead
        to big changes!
      </p>
      <button className="empty-btn" onClick={onAdd}>
        + Create Your First Habit
      </button>
    </div>
  );
}
