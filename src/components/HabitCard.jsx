import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { isCompletedToday, getStreak } from '../utils/helpers';
import './HabitCard.css';

export default function HabitCard({ habit, index, onToggle, onEdit, onDelete, onDragStart, onDragEnd, isDragging }) {
  const [showActions, setShowActions] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0, openUp: false });
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);
  const completed = isCompletedToday(habit);
  const streak = getStreak(habit);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < 120;

    setDropdownPos({
      top: openUp ? rect.top : rect.bottom + 4,
      left: rect.right,
      openUp,
    });
  }, []);

  const openMenu = (e) => {
    e.stopPropagation();
    if (showActions) {
      setShowActions(false);
      return;
    }
    updatePosition();
    setShowActions(true);
  };

  const closeMenu = () => setShowActions(false);

  /* Close on scroll / resize */
  useEffect(() => {
    if (!showActions) return;
    window.addEventListener('scroll', closeMenu, true);
    window.addEventListener('resize', closeMenu);
    return () => {
      window.removeEventListener('scroll', closeMenu, true);
      window.removeEventListener('resize', closeMenu);
    };
  }, [showActions]);

  /* Close on outside click */
  useEffect(() => {
    if (!showActions) return;
    const handler = (e) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        triggerRef.current && !triggerRef.current.contains(e.target)
      ) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showActions]);

  return (
    <div
      className={`habit-card ${completed ? 'habit-card--done' : ''}${isDragging ? ' habit-card--dragging' : ''}`}
      style={{ '--habit-color': habit.color, animationDelay: `${index * 0.06}s` }}
      draggable
      onDragStart={(e) => onDragStart?.(e, index)}
      onDragEnd={onDragEnd}
    >
      {/* Drag handle */}
      <div className="drag-handle" title="Drag to reorder">
        <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
          <circle cx="2" cy="2" r="1.5" />
          <circle cx="8" cy="2" r="1.5" />
          <circle cx="2" cy="8" r="1.5" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="2" cy="14" r="1.5" />
          <circle cx="8" cy="14" r="1.5" />
        </svg>
      </div>

      {/* Custom checkbox */}
      <button
        className={`habit-check ${completed ? 'habit-check--active' : ''}`}
        onClick={() => onToggle(habit.id)}
        aria-label={`Mark "${habit.name}" as ${completed ? 'incomplete' : 'complete'}`}
      >
        {completed && (
          <svg className="check-svg" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Emoji + info */}
      <span className="habit-emoji">{habit.emoji}</span>
      <div className="habit-info">
        <span className="habit-name">{habit.name}</span>
        <span className="habit-category">{habit.category}</span>
      </div>

      {/* Streak badge */}
      {streak > 0 && (
        <div className="habit-streak">
          <span className="streak-fire">🔥</span>
          <span className="streak-num">{streak}</span>
        </div>
      )}

      {/* Actions trigger */}
      <button
        ref={triggerRef}
        className={`actions-trigger ${showActions ? 'actions-trigger--active' : ''}`}
        onClick={openMenu}
        aria-label="Habit actions"
      >
        ⋮
      </button>

      {/* Portal-based dropdown — renders at body root so nothing clips it */}
      {showActions &&
        createPortal(
          <>
            <div className="actions-backdrop" onClick={closeMenu} />
            <div
              ref={dropdownRef}
              className={`actions-dropdown ${dropdownPos.openUp ? 'actions-dropdown--up' : ''}`}
              style={{
                position: 'fixed',
                top: dropdownPos.openUp ? 'auto' : `${dropdownPos.top}px`,
                bottom: dropdownPos.openUp
                  ? `${window.innerHeight - dropdownPos.top + 4}px`
                  : 'auto',
                left: `${dropdownPos.left}px`,
                transform: 'translateX(-100%)',
              }}
            >
              <button
                className="action-item"
                onClick={() => { onEdit(habit); closeMenu(); }}
              >
                <span className="action-icon">✏️</span> Edit
              </button>
              <div className="action-divider" />
              <button
                className="action-item action-item--danger"
                onClick={() => { onDelete(habit.id); closeMenu(); }}
              >
                <span className="action-icon">🗑️</span> Delete
              </button>
            </div>
          </>,
          document.body
        )}
    </div>
  );
}
