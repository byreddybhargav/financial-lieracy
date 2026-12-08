const apiBaseUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function currentMonth() {
  return new Date().toISOString().slice(0, 7);
}

export function currentDate() {
  return new Date().toISOString().slice(0, 10);
}

export function toUiTransaction(transaction) {
  const [year, month, day] = transaction.transactionDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  // The API stores whole paise; the dashboard displays rupees.
  return {
    id: transaction.id,
    title: transaction.note || transaction.category,
    category: transaction.category,
    amount: transaction.amountPaise / 100,
    date: transaction.transactionDate === currentDate()
      ? "Today"
      : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(date)
  };
}

export async function apiRequest(path, { token, method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${apiBaseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    const error = new Error(data?.error || "The service is unavailable. Please try again.");
    error.status = response.status;
    throw error;
  }

  return data;
}