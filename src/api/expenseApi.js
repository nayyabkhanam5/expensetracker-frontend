const BASE_URL = 'http://localhost:3000/api/expenses';

export async function getAllExpenses(filters = {}) {
  const queryString = new URLSearchParams(filters).toString();
  const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;
  const response = await fetch(url);
  return response.json();
}

export async function getStats() {
  const response = await fetch(`${BASE_URL}/stats`);
  return response.json();
}

export async function createExpense(data) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function updateExpense(id, data) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteExpense(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return response.json();
}