/* ───── Habit categories ───── */
export const CATEGORIES = [
  { name: 'Health',       emoji: '💪', color: '#22c55e' },
  { name: 'Learning',     emoji: '📚', color: '#6366f1' },
  { name: 'Productivity', emoji: '⚡', color: '#f59e0b' },
  { name: 'Mindfulness',  emoji: '🧘', color: '#06b6d4' },
  { name: 'Social',       emoji: '👥', color: '#ec4899' },
  { name: 'Creative',     emoji: '🎨', color: '#8b5cf6' },
];

/* ───── Emoji picker options ───── */
export const EMOJI_OPTIONS = [
  '💧', '📚', '🏋️', '🧘', '🎯', '✍️', '🏃', '🍎',
  '💤', '🎵', '🧹', '💊', '🚶', '📝', '🌱', '🎨',
  '🧑‍💻', '🚴', '🥗', '☕', '📖', '🎸', '🐕', '🌅',
];

/* ───── Colour palette for habits ───── */
export const COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#ef4444', '#f59e0b',
  '#22c55e', '#06b6d4', '#3b82f6', '#14b8a6', '#f97316',
];

/* ───── Motivational quotes ───── */
export const QUOTES = [
  { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { text: 'We are what we repeatedly do. Excellence is not an act, but a habit.', author: 'Aristotle' },
  { text: 'Success is the sum of small efforts repeated day in and day out.', author: 'Robert Collier' },
  { text: 'Motivation is what gets you started. Habit is what keeps you going.', author: 'Jim Ryun' },
  { text: 'Small daily improvements over time lead to stunning results.', author: 'Robin Sharma' },
  { text: "You'll never change your life until you change something you do daily.", author: 'John C. Maxwell' },
  { text: 'First forget inspiration. Habit is more dependable.', author: 'Octavia Butler' },
  { text: 'Habits are the compound interest of self-improvement.', author: 'James Clear' },
  { text: 'The chains of habit are too weak to be felt until they are too strong to be broken.', author: 'Samuel Johnson' },
  { text: 'Drop by drop is the water pot filled.', author: 'Buddha' },
];

/* ───── Demo habits (pre-populated so the app looks great on first load) ───── */
function daysAgoDate(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

export const DEFAULT_HABITS = [
  {
    id: 'demo-1',
    name: 'Drink Water',
    emoji: '💧',
    color: '#06b6d4',
    category: 'Health',
    completedDates: [
      daysAgoDate(0), daysAgoDate(1), daysAgoDate(2), daysAgoDate(3),
      daysAgoDate(4), daysAgoDate(5), daysAgoDate(6),
      daysAgoDate(8), daysAgoDate(9), daysAgoDate(10), daysAgoDate(12),
    ],
    createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: 'demo-2',
    name: 'Read 30 Minutes',
    emoji: '📚',
    color: '#6366f1',
    category: 'Learning',
    completedDates: [
      daysAgoDate(0), daysAgoDate(1), daysAgoDate(2),
      daysAgoDate(4), daysAgoDate(5), daysAgoDate(7),
      daysAgoDate(8), daysAgoDate(10), daysAgoDate(11),
    ],
    createdAt: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
  {
    id: 'demo-3',
    name: 'Exercise',
    emoji: '🏋️',
    color: '#22c55e',
    category: 'Health',
    completedDates: [
      daysAgoDate(1), daysAgoDate(2), daysAgoDate(3),
      daysAgoDate(4), daysAgoDate(5), daysAgoDate(6), daysAgoDate(7),
      daysAgoDate(8), daysAgoDate(9), daysAgoDate(10), daysAgoDate(11),
      daysAgoDate(12),
    ],
    createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: 'demo-4',
    name: 'Meditate',
    emoji: '🧘',
    color: '#8b5cf6',
    category: 'Mindfulness',
    completedDates: [
      daysAgoDate(0), daysAgoDate(2), daysAgoDate(4),
      daysAgoDate(6), daysAgoDate(9),
    ],
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 'demo-5',
    name: 'Practice Coding',
    emoji: '🧑‍💻',
    color: '#f59e0b',
    category: 'Learning',
    completedDates: [
      daysAgoDate(0), daysAgoDate(1), daysAgoDate(2), daysAgoDate(3),
      daysAgoDate(4), daysAgoDate(6), daysAgoDate(7),
      daysAgoDate(9), daysAgoDate(10), daysAgoDate(11),
    ],
    createdAt: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
];
