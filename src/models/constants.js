const freeze = Object.freeze;

export const COLLECTIONS = freeze({
  SCHEDULES: 'schedules', OCCURRENCES: 'occurrences', ACADEMIC_PERIODS: 'academicPeriods', SUBJECTS: 'subjects',
  WORKOUTS: 'workouts', EXERCISE_HISTORY: 'exerciseHistory', DESTINATIONS: 'destinations',
  REMINDERS: 'reminders', SYNC_METADATA: 'syncMetadata',
});

export const MODULE = freeze({ SCHEDULER: 'scheduler', FITNESS: 'fitness', MAP: 'map' });
export const USER_TYPES = freeze(['Student', 'Professional', 'Other']);

export const CATEGORIES = freeze(['School', 'Personal', 'Exercise', 'Projects', 'Travel']);
export const SCHEDULE_COLORS = freeze(['primary', 'slate', 'cobalt', 'indigo', 'cyan']);
export const CATEGORY_COLOR = freeze({
  School: 'primary',
  Personal: 'slate',
  Exercise: 'cobalt',
  Projects: 'indigo',
  Travel: 'cyan',
});
export const PRIORITY = freeze(['low', 'medium', 'high']);
export const REPEAT_TYPE = freeze({ NONE: 'none', DAILY: 'daily', WEEKLY: 'weekly', SELECTED_DAYS: 'selectedDays', CUSTOM: 'custom' });
export const OCCURRENCE_STATUS = freeze({ SCHEDULED: 'scheduled', DONE: 'done', SKIPPED: 'skipped', CANCELLED: 'cancelled' });
export const REMINDER_OFFSETS = freeze([0, 5, 10, 15, 30, 60]);
export const PERIOD_TYPES = freeze(['semester', 'schoolYear', 'custom']);
export const SUBJECT_SOURCE = freeze({ MANUAL: 'manual', COR: 'cor' });

export const EXERCISE_CATEGORIES = freeze(['Cardio', 'Strength', 'Core', 'Flexibility', 'Mobility', 'Recovery']);
export const DIFFICULTY = freeze(['Beginner', 'Intermediate', 'Advanced']);
export const SESSION_STATUS = freeze({ IN_PROGRESS: 'in_progress', PAUSED: 'paused', COMPLETED: 'completed' });
export const ENTRY_STATUS = freeze({ PENDING: 'pending', COMPLETED: 'completed', SKIPPED: 'skipped' });

export const TRAVEL_MODES = freeze(['driving', 'walking', 'cycling']);
export const SYNC_STATUS = freeze({ LOCAL: 'local', PENDING: 'pending', SYNCING: 'syncing', SYNCED: 'synced' });
export const ACTIVITY_TYPE = freeze({ SCHEDULE: 'schedule', WORKOUT: 'workout', TRIP: 'trip', REMINDER: 'reminder' });
export const ACTIVITY_STATUS = freeze({ SCHEDULED: 'scheduled', IN_PROGRESS: 'in_progress', DONE: 'done', SKIPPED: 'skipped', CANCELLED: 'cancelled' });
