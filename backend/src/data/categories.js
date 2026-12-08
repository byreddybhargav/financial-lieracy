export const categories = [
  { name: "Housing", limitPaise: 1450000 },
  { name: "Groceries", limitPaise: 800000 },
  { name: "Transport", limitPaise: 350000 },
  { name: "Bills", limitPaise: 300000 },
  { name: "Health", limitPaise: 250000 },
  { name: "Other", limitPaise: 350000 }
];

export const categoryNames = categories.map((category) => category.name);