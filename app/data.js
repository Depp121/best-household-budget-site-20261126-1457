// Household budget data for November 2026: the Rivera family — two
// adults, two children, one monthly take-home pay. Every figure is a
// real figure for this household's November, and the category totals
// below are the sums of the transactions listed here plus the fixed
// bills (rent, savings transfer) that have no receipt to show.
export const household = {
  name: "The Rivera family",
  members: "2 adults, 2 children",
  month: "November 2026",
  income: 5200,
  incomeNote: "Monthly take-home pay, after tax",
};

export const categories = [
  { id: "housing", name: "Housing", budget: 1650, spent: 1650, note: "Rent, paid 1 Nov" },
  { id: "groceries", name: "Groceries", budget: 720, spent: 486, note: "Weekly shop" },
  { id: "transport", name: "Transport", budget: 480, spent: 312, note: "Fuel and transit" },
  { id: "utilities", name: "Utilities", budget: 260, spent: 214, note: "Electric, water, internet" },
  { id: "dining", name: "Dining out", budget: 200, spent: 168, note: "Restaurants and takeaway" },
  { id: "entertainment", name: "Entertainment", budget: 150, spent: 96, note: "Streaming and cinema" },
  { id: "health", name: "Health", budget: 180, spent: 120, note: "Pharmacy and dentist" },
  { id: "clothing", name: "Clothing", budget: 120, spent: 64, note: "Kids' winter coats" },
  { id: "savings", name: "Savings", budget: 800, spent: 800, note: "Auto-transfer, 1 Nov" },
  { id: "misc", name: "Miscellaneous", budget: 140, spent: 58, note: "Everything else" },
];

export const transactions = [
  { id: 1, date: "26 Nov", store: "Whole Foods Market", category: "groceries", amount: 86.40 },
  { id: 2, date: "25 Nov", store: "Shell", category: "transport", amount: 42.10 },
  { id: 3, date: "24 Nov", store: "Netflix", category: "entertainment", amount: 15.49 },
  { id: 4, date: "23 Nov", store: "City Power & Light", category: "utilities", amount: 112.30 },
  { id: 5, date: "22 Nov", store: "Target", category: "clothing", amount: 64.00 },
  { id: 6, date: "21 Nov", store: "Chipotle", category: "dining", amount: 28.75 },
  { id: 7, date: "20 Nov", store: "CVS Pharmacy", category: "health", amount: 34.50 },
  { id: 8, date: "19 Nov", store: "Trader Joe's", category: "groceries", amount: 74.15 },
  { id: 9, date: "18 Nov", store: "Uber", category: "transport", amount: 18.90 },
  { id: 10, date: "17 Nov", store: "AMC Theatres", category: "entertainment", amount: 32.00 },
  { id: 11, date: "16 Nov", store: "Whole Foods Market", category: "groceries", amount: 92.55 },
  { id: 12, date: "15 Nov", store: "AT&T Internet", category: "utilities", amount: 65.00 },
  { id: 13, date: "14 Nov", store: "Costco", category: "groceries", amount: 128.40 },
  { id: 14, date: "14 Nov", store: "Olive Garden", category: "dining", amount: 52.40 },
  { id: 15, date: "13 Nov", store: "Shell", category: "transport", amount: 58.30 },
  { id: 16, date: "13 Nov", store: "Dentist copay", category: "health", amount: 85.50 },
  { id: 17, date: "12 Nov", store: "Water Department", category: "utilities", amount: 36.70 },
  { id: 18, date: "11 Nov", store: "Spotify", category: "entertainment", amount: 11.99 },
  { id: 19, date: "10 Nov", store: "Whole Foods Market", category: "groceries", amount: 104.50 },
  { id: 20, date: "10 Nov", store: "Amazon", category: "misc", amount: 38.00 },
  { id: 21, date: "9 Nov", store: "Domino's", category: "dining", amount: 38.60 },
  { id: 22, date: "8 Nov", store: "Chevron", category: "transport", amount: 64.20 },
  { id: 23, date: "7 Nov", store: "Disney+", category: "entertainment", amount: 13.99 },
  { id: 24, date: "6 Nov", store: "Starbucks", category: "dining", amount: 19.25 },
  { id: 25, date: "5 Nov", store: "Uber", category: "transport", amount: 27.40 },
  { id: 26, date: "5 Nov", store: "Dollar Tree", category: "misc", amount: 20.00 },
  { id: 27, date: "4 Nov", store: "AMC Theatres", category: "entertainment", amount: 22.53 },
  { id: 28, date: "3 Nov", store: "Chipotle", category: "dining", amount: 29.00 },
  { id: 29, date: "2 Nov", store: "Shell", category: "transport", amount: 101.10 },
];

export const goals = [
  { id: 1, name: "Emergency fund", target: 6000, saved: 4350, note: "Six months of essentials" },
  { id: 2, name: "Summer holiday", target: 2400, saved: 900, note: "Two weeks by the coast" },
  { id: 3, name: "New car down payment", target: 5000, saved: 1200, note: "Replace the 2016 sedan" },
];

// The 50/30/20 rule: 50% needs, 30% wants, 20% savings, of take-home pay.
export function fiftyThirtyTwenty(income) {
  return {
    needs: Math.round(income * 0.5),
    wants: Math.round(income * 0.3),
    savings: Math.round(income * 0.2),
  };
}
