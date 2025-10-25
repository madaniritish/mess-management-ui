export const mockDashboardData = {
  headcount: {
    current: 87,
    total: 200,
    occupancy: 43.5
  },
  attendanceTrends: [
    { date: "2024-01-01", breakfast: 120, lunch: 150, dinner: 140 },
    { date: "2024-01-02", breakfast: 125, lunch: 155, dinner: 145 },
    { date: "2024-01-03", breakfast: 130, lunch: 160, dinner: 150 },
    { date: "2024-01-04", breakfast: 135, lunch: 165, dinner: 155 },
    { date: "2024-01-05", breakfast: 140, lunch: 170, dinner: 160 },
    { date: "2024-01-06", breakfast: 145, lunch: 175, dinner: 165 },
    { date: "2024-01-07", breakfast: 150, lunch: 180, dinner: 170 }
  ],
  mealPreferences: [
    { name: "Vegetarian", value: 65, color: "#3b82f6" },
    { name: "Non-Vegetarian", value: 30, color: "#ef4444" },
    { name: "Vegan", value: 5, color: "#10b981" }
  ],
  feedbackStats: {
    total: 156,
    resolved: 120,
    pending: 25,
    inProgress: 11
  },
  popularItems: [
    { name: "Biryani", orders: 45 },
    { name: "Dal Rice", orders: 42 },
    { name: "Chicken Curry", orders: 38 },
    { name: "Paneer Curry", orders: 35 },
    { name: "Fish Curry", orders: 30 }
  ]
};
