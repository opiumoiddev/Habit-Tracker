import { useState, useRef, useCallback } from 'react';
import HabitCard from './HabitCard';
import EmptyState from './EmptyState';
import './HabitList.css';

export default function HabitList({ habits, onToggle, onAdd, onEdit, onDelete, onReorder }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const dragNode = useRef(null);

  const handleDragStart = useCallback((e, index) => {
    setDragIndex(index);
    dragNode.current = e.target.closest('.habit-card');
    /* Required for Firefox */
    e.dataTransfer.effectAllowed = 'move';
    /* Make the default ghost semi-transparent */
    if (dragNode.current) {
      e.dataTransfer.setDragImage(dragNode.current, 20, 20);
    }
    /* Delay adding the dragging class so the ghost image captures clean state */
    setTimeout(() => {
      if (dragNode.current) dragNode.current.classList.add('habit-card--dragging');
    }, 0);
  }, []);

  const handleDragOver = useCallback((e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setOverIndex(index);
  }, []);

  const handleDragEnd = useCallback(() => {
    if (dragIndex !== null && overIndex !== null && dragIndex !== overIndex) {
      onReorder(dragIndex, overIndex);
    }
    if (dragNode.current) dragNode.current.classList.remove('habit-card--dragging');
    setDragIndex(null);
    setOverIndex(null);
    dragNode.current = null;
  }, [dragIndex, overIndex, onReorder]);

  return (
    <section className="habit-section">
      <div className="habit-section-header">
        <div>
          <h2 className="habit-section-title">Today&apos;s Habits</h2>
          <p className="habit-section-sub">
            {habits.length > 0
              ? 'Tap to mark complete · Drag to reorder'
              : 'Start building your routine'}
          </p>
        </div>
        <button className="add-btn" onClick={onAdd}>
          <span className="add-btn-icon">+</span>
          <span className="add-btn-text">New Habit</span>
        </button>
      </div>

      {habits.length === 0 ? (
        <EmptyState onAdd={onAdd} />
      ) : (
        <div className="habit-list">
          {habits.map((habit, i) => (
            <div
              key={habit.id}
              className={`habit-drop-zone${
                overIndex === i && dragIndex !== null && dragIndex !== i
                  ? i < dragIndex
                    ? ' habit-drop-zone--above'
                    : ' habit-drop-zone--below'
                  : ''
              }`}
              onDragOver={(e) => handleDragOver(e, i)}
            >
              <HabitCard
                habit={habit}
                index={i}
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                isDragging={dragIndex === i}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
