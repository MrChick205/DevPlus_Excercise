export const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function fetchUsers() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("HTTP status " + res.status);
  const data = await res.json();
  return data.map((u) => ({
    id: u.id,
    name: u.name,
    username: u.username,
    email: u.email,
    phone: u.phone,
    website: u.website,
  }));
}

export async function postUser(userData) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(userData),
  });
  if (!res.ok) throw new Error("HTTP status " + res.status);
  return res.json();
}
