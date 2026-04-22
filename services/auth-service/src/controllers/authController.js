const crypto = require("crypto");
const usersModel = require("../models/usersModel");
const doctorsModel = require("../models/doctorsModel");
const physiotherapistsModel = require("../models/physiotherapistsModel");
const receptionistsModel = require("../models/receptionistsModel");

function safeUser(user) {
  if (!user) return null;
  const { password_hash, ...rest } = user;
  return rest;
}

function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function createUser(req, res) {
  const { username, email, password, role, phone_number } = req.body;
  if (!username || !email || !password || !role) {
    return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "username, email, password and role are required" } });
  }

  if (usersModel.findUserByEmail(email)) {
    return res.status(409).json({ error: { code: "EMAIL_EXISTS", message: "email already registered" } });
  }

  const user = usersModel.createUser({
    username,
    email,
    phone_number,
    role,
    password_hash: hashPassword(password)
  });

  return res.status(201).json({ data: safeUser(user) });
}

function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "email and password are required" } });
  }

  const user = usersModel.findUserByEmail(email);
  if (!user || user.password_hash !== hashPassword(password)) {
    return res.status(401).json({ error: { code: "INVALID_CREDENTIALS", message: "invalid email or password" } });
  }

  usersModel.updateUser(user.user_id, { last_login: new Date().toISOString() });
  return res.json({
    data: {
      token: `dev-token-user-${user.user_id}`,
      user: safeUser(user)
    }
  });
}

function getUserById(req, res) {
  const user = usersModel.findUserById(req.params.userId);
  if (!user) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "user not found" } });
  }
  return res.json({ data: safeUser(user) });
}

function listUsers(req, res) {
  return res.json({ data: usersModel.listUsers().map(safeUser) });
}

function patchUser(req, res) {
  const patch = { ...req.body };
  if (patch.password) {
    patch.password_hash = hashPassword(patch.password);
    delete patch.password;
  }
  const user = usersModel.updateUser(req.params.userId, patch);
  if (!user) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: "user not found" } });
  }
  return res.json({ data: safeUser(user) });
}

function createDoctor(req, res) {
  const doctor = doctorsModel.createDoctor(req.body);
  return res.status(201).json({ data: doctor });
}

function createPhysiotherapist(req, res) {
  const physiotherapist = physiotherapistsModel.createPhysiotherapist(req.body);
  return res.status(201).json({ data: physiotherapist });
}

function createReceptionist(req, res) {
  const receptionist = receptionistsModel.createReceptionist(req.body);
  return res.status(201).json({ data: receptionist });
}

module.exports = {
  createUser,
  login,
  getUserById,
  listUsers,
  patchUser,
  createDoctor,
  createPhysiotherapist,
  createReceptionist
};
