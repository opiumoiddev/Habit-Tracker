/* ───── Date helpers ───── */

export function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

export function isCompletedToday(habit) {
  return habit.completedDates.includes(getTodayString());
}

/* ───── Streak calculations ───── */

export function getStreak(habit) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  let date = new Date(today);

  /* If not completed today, start checking from yesterday */
  if (!habit.completedDates.includes(date.toISOString().split('T')[0])) {
    date.setDate(date.getDate() - 1);
  }

  while (habit.completedDates.includes(date.toISOString().split('T')[0])) {
    streak++;
    date.setDate(date.getDate() - 1);
  }

  return streak;
}

export function getBestStreak(habit) {
  if (habit.completedDates.length === 0) return 0;

  const sorted = [...habit.completedDates].sort();
  let best = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    const diffDays = Math.round((curr - prev) / 86400000);

    if (diffDays === 1) {
      current++;
      best = Math.max(best, current);
    } else if (diffDays > 1) {
      current = 1;
    }
  }

  return best;
}

/* ───── Progress / stats ───── */

export function getWeeklyProgress(habits) {
  const today = new Date();
  const week = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const total = habits.length;
    const completed = habits.filter((h) =>
      h.completedDates.includes(dateStr)
    ).length;

    week.push({
      date: dateStr,
      day: date.toLocaleDateString('en', { weekday: 'short' }),
      completed,
      total,
      pct: total > 0 ? Math.round((completed / total) * 100) : 0,
    });
  }

  return week;
}

export function getCompletionRate(habit) {
  if (habit.completedDates.length === 0) return 0;

  const created = new Date(habit.createdAt);
  created.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const totalDays = Math.max(
    1,
    Math.ceil((today - created) / 86400000) + 1
  );

  return Math.min(100, Math.round((habit.completedDates.length / totalDays) * 100));
}

/* ───── Calendar grid for current month ───── */

export function getMonthCalendar(habits) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendar = [];

  for (let i = 0; i < firstDay; i++) calendar.push(null);

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateStr = date.toISOString().split('T')[0];
    const total = habits.length;
    const completed = habits.filter((h) =>
      h.completedDates.includes(dateStr)
    ).length;

    calendar.push({
      day,
      date: dateStr,
      completed,
      total,
      pct: total > 0 ? Math.round((completed / total) * 100) : 0,
      isToday: dateStr === getTodayString(),
      isFuture: date > today,
    });
  }

  return calendar;
}

/* ───── Misc ───── */

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}
