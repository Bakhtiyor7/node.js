// models/userModel.js
//
// In-memory "database" — replace these functions with real DB calls
// (e.g. mongoose, pg, prisma) without touching the controllers.
//
// Every function returns a Promise to simulate real async I/O.

const users = [
  { id: 1, name: "Alice", role: "admin" },
  { id: 2, name: "Bob", role: "user" },
];

let nextId = users.length + 1;

export function findAll() {
  return Promise.resolve(users);
}

export function findById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((u) => u.id === id);
      // Resolve with null so the controller decides what error to throw
      resolve(user ?? null);
    }, 100);
  });
}

export function create(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = { id: nextId++, ...data };
      users.push(user);
      resolve(user);
    }, 100);
  });
}

export function remove(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = users.findIndex((u) => u.id === id);
      if (index === -1) {
        resolve(false); // not found — controller handles the error
      } else {
        users.splice(index, 1);
        resolve(true);
      }
    }, 100);
  });
}
