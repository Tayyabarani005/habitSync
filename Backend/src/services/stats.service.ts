import { getHabitsRepo } from "../repositories/habit.repository";
import { getLogsByHabitRepo } from "../repositories/log.repository";

interface HabitStats {
  id: string;
  title: string;
  category: string;
  frequency: string;
  currentStreak: number;
  longestStreak: number;
  completedToday: boolean;
}

export const getDashboardStats = async (userId: string) => {
  const habits = await getHabitsRepo(userId);
  const habitsWithStats: HabitStats[] = [];

  const todayStr = new Date().toISOString().slice(0, 10);
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);

  let totalHabits = habits.length;
  let completedTodayCount = 0;

  // Track weekly activity counts (last 7 days)
  const last7Days: string[] = [];
  const weeklyActivityMap: Record<string, { completed: number; total: number }> = {};

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dStr = d.toISOString().slice(0, 10);
    last7Days.push(dStr);
    weeklyActivityMap[dStr] = { completed: 0, total: 0 };
  }

  for (const habit of habits) {
    // Fetch logs for this habit
    const logs = await getLogsByHabitRepo(habit.id);
    
    // Format completed dates to YYYY-MM-DD
    const completedDates = logs
      .filter((l) => l.status === "Completed")
      .map((l) => {
        const dateObj = new Date(l.completed_date);
        return dateObj.toISOString().slice(0, 10);
      });

    // Check if completed today
    const completedToday = completedDates.includes(todayStr);
    if (completedToday) {
      completedTodayCount++;
    }

    // Update weekly activity total counts (if habit existed on those days)
    const habitCreatedDate = new Date(habit.created_at).toISOString().slice(0, 10);
    for (const dStr of last7Days) {
      if (dStr >= habitCreatedDate) {
        weeklyActivityMap[dStr].total++;
        if (completedDates.includes(dStr)) {
          weeklyActivityMap[dStr].completed++;
        }
      }
    }

    // Calculate Streaks
    // Sort unique dates in descending order for current streak
    const descDates = Array.from(new Set(completedDates)).sort((a, b) => b.localeCompare(a));
    
    let currentStreak = 0;
    if (descDates.includes(todayStr)) {
      currentStreak = 1;
      let checkDate = new Date(todayStr);
      while (true) {
        checkDate.setDate(checkDate.getDate() - 1);
        const checkStr = checkDate.toISOString().slice(0, 10);
        if (descDates.includes(checkStr)) {
          currentStreak++;
        } else {
          break;
        }
      }
    } else if (descDates.includes(yesterdayStr)) {
      currentStreak = 1;
      let checkDate = new Date(yesterdayStr);
      while (true) {
        checkDate.setDate(checkDate.getDate() - 1);
        const checkStr = checkDate.toISOString().slice(0, 10);
        if (descDates.includes(checkStr)) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    // Longest Streak
    const ascDates = Array.from(new Set(completedDates)).sort((a, b) => a.localeCompare(b));
    let longestStreak = 0;
    let tempStreak = 0;
    let prevTime: number | null = null;

    for (const dStr of ascDates) {
      const currTime = new Date(dStr).getTime();
      if (prevTime === null) {
        tempStreak = 1;
      } else {
        const diffDays = Math.round((currTime - prevTime) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          tempStreak++;
        } else if (diffDays > 1) {
          if (tempStreak > longestStreak) {
            longestStreak = tempStreak;
          }
          tempStreak = 1;
        }
      }
      prevTime = currTime;
    }
    if (tempStreak > longestStreak) {
      longestStreak = tempStreak;
    }

    habitsWithStats.push({
      id: habit.id,
      title: habit.title,
      category: habit.category,
      frequency: habit.frequency,
      currentStreak,
      longestStreak,
      completedToday,
    });
  }

  // Calculate overall adherence rate (percentage of habits completed overall)
  // Let's do simple average adherence across all habits
  let totalAdherence = 0;
  for (const h of habitsWithStats) {
    // Fetch logs count for this habit
    const logs = await getLogsByHabitRepo(h.id);
    const completedCount = logs.filter(l => l.status === "Completed").length;
    // Calculate total days since habit was created (minimum 1 day)
    const habitObj = habits.find(hab => hab.id === h.id);
    const createdTime = new Date(habitObj.created_at).getTime();
    const daysSinceCreation = Math.max(
      1,
      Math.ceil((Date.now() - createdTime) / (1000 * 60 * 60 * 24))
    );
    const adherence = Math.min(100, Math.round((completedCount / daysSinceCreation) * 100));
    totalAdherence += adherence;
  }
  const averageAdherence = totalHabits > 0 ? Math.round(totalAdherence / totalHabits) : 0;

  // Maximum streak among all habits
  const maxStreak = habitsWithStats.reduce((max, h) => Math.max(max, h.currentStreak), 0);

  // Category counts
  const categoryMap: Record<string, number> = {};
  for (const h of habits) {
    categoryMap[h.category] = (categoryMap[h.category] || 0) + 1;
  }
  const categories = Object.keys(categoryMap).map((cat) => ({
    category: cat,
    count: categoryMap[cat],
  }));

  // Weekly Activity Array
  const weeklyActivity = last7Days.map((date) => ({
    date,
    completed: weeklyActivityMap[date].completed,
    total: weeklyActivityMap[date].total,
  }));

  return {
    totalHabits,
    completedToday: completedTodayCount,
    adherenceRate: averageAdherence,
    currentStreak: maxStreak,
    categories,
    weeklyActivity,
    habits: habitsWithStats,
  };
};
