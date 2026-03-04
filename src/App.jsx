import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  isCompletedToday,
  getStreak,
  getCompletionRate,
  generateId,
  getTodayString,
} from './utils/helpers';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import HabitList from './components/HabitList';
import AddHabit from './components/AddHabit';
import ProgressChart from './components/ProgressChart';
import Calendar from './components/Calendar';
import Quote from './components/Quote';
import Confetti from './components/Confetti';
import './App.css';

export default function App() {
  const [habits, setHabits] = useLocalStorage('habits-v2', []);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  /* ─── Actions ─── */
  const toggleHabit = useCallback(
    (id) => {
      setHabits((prev) => {
        const updated = prev.map((h) => {
          if (h.id !== id) return h;
          const today = getTodayString();
          const done = h.completedDates.includes(today);
          return {
            ...h,
            completedDates: done
              ? h.completedDates.filter((d) => d !== today)
              : [...h.completedDates, today],
          };
        });

        /* Check if ALL habits completed today → confetti! */
        const allDone = updated.every((h) => isCompletedToday(h));
        if (allDone && updated.length > 0) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 3000);
        }

        return updated;
      });
    },
    [setHabits]
  );

  const addHabit = useCallback(
    (habit) => {
      setHabits((prev) => [
        ...prev,
        {
          ...habit,
          id: generateId(),
          completedDates: [],
          createdAt: new Date().toISOString(),
        },
      ]);
      setShowAddModal(false);
    },
    [setHabits]
  );

  const updateHabit = useCallback(
    (updated) => {
      setHabits((prev) =>
        prev.map((h) => (h.id === updated.id ? { ...h, ...updated } : h))
      );
      setEditingHabit(null);
      setShowAddModal(false);
    },
    [setHabits]
  );

  const deleteHabit = useCallback(
    (id) => {
      setHabits((prev) => prev.filter((h) => h.id !== id));
    },
    [setHabits]
  );

  const reorderHabits = useCallback(
    (fromIndex, toIndex) => {
      setHabits((prev) => {
        const updated = [...prev];
        const [moved] = updated.splice(fromIndex, 1);
        updated.splice(toIndex, 0, moved);
        return updated;
      });
    },
    [setHabits]
  );

  const handleEdit = useCallback((habit) => {
    setEditingHabit(habit);
    setShowAddModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowAddModal(false);
    setEditingHabit(null);
  }, []);

  /* ─── Computed stats ─── */
  const stats = useMemo(() => {
    const total = habits.length;
    const completedToday = habits.filter((h) => isCompletedToday(h)).length;
    const bestStreak = habits.length
      ? Math.max(...habits.map((h) => getStreak(h)))
      : 0;
    const overallRate = habits.length
      ? Math.round(
          habits.reduce((sum, h) => sum + getCompletionRate(h), 0) /
            habits.length
        )
      : 0;
    return { total, completedToday, bestStreak, overallRate };
  }, [habits]);

  return (
    <div className="app">
      <Header />

      <main className="main">
        <Dashboard stats={stats} />

        <HabitList
          habits={habits}
          onToggle={toggleHabit}
          onAdd={() => setShowAddModal(true)}
          onEdit={handleEdit}
          onDelete={deleteHabit}
          onReorder={reorderHabits}
        />

        <div className="charts-row">
          <ProgressChart habits={habits} />
          <Calendar habits={habits} />
        </div>

        <Quote />
      </main>

      {showAddModal && (
        <AddHabit
          onAdd={addHabit}
          onUpdate={updateHabit}
          onClose={handleCloseModal}
          editingHabit={editingHabit}
        />
      )}

      {showConfetti && <Confetti />}
    </div>
  );
}
