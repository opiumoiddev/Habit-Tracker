import { useState, useEffect } from 'react';
import { CATEGORIES, EMOJI_OPTIONS, COLORS } from '../utils/constants';
import './AddHabit.css';

export default function AddHabit({ onAdd, onUpdate, onClose, editingHabit }) {
  const isEditing = !!editingHabit;

  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(EMOJI_OPTIONS[0]);
  const [color, setColor] = useState(COLORS[0]);
  const [category, setCategory] = useState(CATEGORIES[0].name);

  /* Pre-fill form when editing */
  useEffect(() => {
    if (editingHabit) {
      setName(editingHabit.name);
      setEmoji(editingHabit.emoji);
      setColor(editingHabit.color);
      setCategory(editingHabit.category);
    }
  }, [editingHabit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (isEditing) {
      onUpdate({ ...editingHabit, name: name.trim(), emoji, color, category });
    } else {
      onAdd({ name: name.trim(), emoji, color, category });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditing ? '✏️ Edit Habit' : '✨ New Habit'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label className="form-label">Habit Name</label>
            <input
              className="form-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Drink 8 glasses of water"
              maxLength={40}
              autoFocus
            />
          </div>

          {/* Emoji picker */}
          <div className="form-group">
            <label className="form-label">Icon</label>
            <div className="emoji-grid">
              {EMOJI_OPTIONS.map((em) => (
                <button
                  key={em}
                  type="button"
                  className={`emoji-option ${emoji === em ? 'emoji-option--active' : ''}`}
                  onClick={() => setEmoji(em)}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div className="form-group">
            <label className="form-label">Colour</label>
            <div className="color-grid">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-option ${color === c ? 'color-option--active' : ''}`}
                  style={{ '--swatch': c }}
                  onClick={() => setColor(c)}
                  aria-label={c}
                />
              ))}
            </div>
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <div className="category-grid">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  className={`category-chip ${category === cat.name ? 'category-chip--active' : ''}`}
                  onClick={() => setCategory(cat.name)}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="habit-preview">
            <span className="preview-emoji">{emoji}</span>
            <span className="preview-name" style={{ color: color }}>
              {name || 'Your habit'}
            </span>
            <span className="preview-cat">{category}</span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="submit-btn"
            disabled={!name.trim()}
          >
            {isEditing ? 'Save Changes' : 'Create Habit'}
          </button>
        </form>
      </div>
    </div>
  );
}
