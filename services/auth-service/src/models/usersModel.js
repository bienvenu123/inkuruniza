const users = [];
let userIdSeq = 1;

function nowIso() {
  return new Date().toISOString();
}

function createUser(payload) {
  const row = {
    user_id: userIdSeq++,
    username: payload.username,
    email: payload.email,
    password_hash: payload.password_hash,
    phone_number: payload.phone_number || null,
    role: payload.role,
    is_active: payload.is_active ?? true,
    created_at: nowIso(),
    updated_at: nowIso(),
    last_login: null
  };
  users.push(row);
  return row;
}

function findUserByEmail(email) {
  return users.find((u) => u.email === email);
}

function findUserById(userId) {
  return users.find((u) => u.user_id === Number(userId));
}

function listUsers() {
  return users;
}

function updateUser(userId, patch) {
  const row = findUserById(userId);
  if (!row) return null;
  Object.assign(row, patch, { updated_at: nowIso() });
  return row;
}

module.exports = { createUser, findUserByEmail, findUserById, listUsers, updateUser };
