export const mockMenu = {
  breakfast: {
    monday: [
      { name: "Idli with Sambar", calories: 250 },
      { name: "Dosa", calories: 300 },
      { name: "Poha", calories: 200 },
      { name: "Tea/Coffee", calories: 50 }
    ],
    tuesday: [
      { name: "Paratha with Curd", calories: 350 },
      { name: "Aloo Sabzi", calories: 150 },
      { name: "Milk", calories: 100 }
    ],
    wednesday: [
      { name: "Upma", calories: 250 },
      { name: "Chutney", calories: 50 },
      { name: "Tea/Coffee", calories: 50 }
    ],
    thursday: [
      { name: "Puri with Chole", calories: 400 },
      { name: "Pickle", calories: 20 },
      { name: "Tea/Coffee", calories: 50 }
    ],
    friday: [
      { name: "Bread Butter", calories: 200 },
      { name: "Jam", calories: 80 },
      { name: "Milk", calories: 100 }
    ],
    saturday: [
      { name: "Pancakes", calories: 300 },
      { name: "Syrup", calories: 100 },
      { name: "Tea/Coffee", calories: 50 }
    ],
    sunday: [
      { name: "Aloo Paratha", calories: 350 },
      { name: "Curd", calories: 80 },
      { name: "Tea/Coffee", calories: 50 }
    ]
  },
  lunch: {
    monday: [
      { name: "Rice", calories: 200 },
      { name: "Dal", calories: 150 },
      { name: "Vegetable Curry", calories: 120 },
      { name: "Roti", calories: 100 },
      { name: "Salad", calories: 30 }
    ],
    tuesday: [
      { name: "Biryani", calories: 500 },
      { name: "Raita", calories: 80 },
      { name: "Pickle", calories: 20 }
    ],
    wednesday: [
      { name: "Rice", calories: 200 },
      { name: "Rajma", calories: 200 },
      { name: "Roti", calories: 100 },
      { name: "Salad", calories: 30 }
    ],
    thursday: [
      { name: "Rice", calories: 200 },
      { name: "Chicken Curry", calories: 250 },
      { name: "Roti", calories: 100 },
      { name: "Salad", calories: 30 }
    ],
    friday: [
      { name: "Rice", calories: 200 },
      { name: "Fish Curry", calories: 200 },
      { name: "Roti", calories: 100 },
      { name: "Salad", calories: 30 }
    ],
    saturday: [
      { name: "Rice", calories: 200 },
      { name: "Mutton Curry", calories: 300 },
      { name: "Roti", calories: 100 },
      { name: "Salad", calories: 30 }
    ],
    sunday: [
      { name: "Rice", calories: 200 },
      { name: "Mixed Vegetable Curry", calories: 150 },
      { name: "Roti", calories: 100 },
      { name: "Salad", calories: 30 }
    ]
  },
  dinner: {
    monday: [
      { name: "Rice", calories: 200 },
      { name: "Dal", calories: 150 },
      { name: "Vegetable Curry", calories: 120 },
      { name: "Roti", calories: 100 }
    ],
    tuesday: [
      { name: "Khichdi", calories: 300 },
      { name: "Papad", calories: 50 },
      { name: "Pickle", calories: 20 }
    ],
    wednesday: [
      { name: "Rice", calories: 200 },
      { name: "Chole", calories: 180 },
      { name: "Roti", calories: 100 }
    ],
    thursday: [
      { name: "Rice", calories: 200 },
      { name: "Egg Curry", calories: 200 },
      { name: "Roti", calories: 100 }
    ],
    friday: [
      { name: "Rice", calories: 200 },
      { name: "Paneer Curry", calories: 250 },
      { name: "Roti", calories: 100 }
    ],
    saturday: [
      { name: "Rice", calories: 200 },
      { name: "Chicken Curry", calories: 250 },
      { name: "Roti", calories: 100 }
    ],
    sunday: [
      { name: "Rice", calories: 200 },
      { name: "Mixed Dal", calories: 180 },
      { name: "Roti", calories: 100 }
    ]
  }
};

export const mockAnnouncements = [
  {
    id: 1,
    title: "Mess Timings Update",
    content: "Please note that mess timings have been updated. Breakfast: 7:00 AM - 9:00 AM, Lunch: 12:00 PM - 2:00 PM, Dinner: 7:00 PM - 9:00 PM",
    date: "2024-01-15",
    priority: "high"
  },
  {
    id: 2,
    title: "Special Menu for Republic Day",
    content: "We will be serving a special menu on Republic Day (26th January) including traditional Indian dishes and sweets.",
    date: "2024-01-20",
    priority: "medium"
  },
  {
    id: 3,
    title: "Maintenance Notice",
    content: "The mess will be closed for maintenance on Sunday, 28th January from 2:00 PM to 6:00 PM. Please plan your meals accordingly.",
    date: "2024-01-22",
    priority: "high"
  }
];

export const mockUser = {
  name: "John Doe",
  studentId: "2024001",
  roomNumber: "A-101",
  messPlan: "Full Board"
};
