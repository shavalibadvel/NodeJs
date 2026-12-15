const UserModel=require("../Models/user");
const UserService=require("../Services/UserService");

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

// Since `id` is a plain Number (not Mongo's _id), we have to generate it
// ourselves. Simplest approach: take the highest existing id and +1.
const getNextId = async () => {
  const lastUser = await UserModel.findOne({}, { id: 1 })
    .sort({ id: -1 })
    .lean();
  return lastUser && typeof lastUser.id === "number" ? lastUser.id + 1 : 1;
};

// Parse & validate the :id param
const parseId = (raw) => {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
};

/* ------------------------------------------------------------------ */
/* GET /  ->  getUsers                                                 */
/* ------------------------------------------------------------------ */
exports.getUsers = async (req, res) => {
  try {
    const users = await UserModel.find().sort({ id: 1 }).lean();
    return res.status(200).json(users);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Failed to fetch users", error: err.message });
  }
};

/* ------------------------------------------------------------------ */
/* GET /:id  ->  getUserById                                           */
/* ------------------------------------------------------------------ */
exports.getUserById = async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const user = await UserModel.findOne({ id }).lean();
    if (!user) {
      return res.status(404).json({ message: `User with id ${id} not found` });
    }

    return res.status(200).json(user);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Failed to fetch user", error: err.message });
  }
};

/* ------------------------------------------------------------------ */
/* POST /  ->  addUser                                                 */
/* ------------------------------------------------------------------ */
exports.addUser = async (req, res) => {
  try {
    const userData = req.body;
    const savedUser = await UserService.AddUser(userData);
    return res.status(201).json(savedUser);
  } catch (err) {
    // Duplicate key (unique email or id clash under concurrency)
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0] || "field";
      return res
        .status(409)
        .json({ message: `A user with this ${field} already exists` });
    }

    // Mongoose validation (required fields, wrong types, etc.)
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: "Validation failed", errors });
    }

    return res
      .status(500)
      .json({ message: "Failed to create user", error: err.message });
  }
};

/* ------------------------------------------------------------------ */
/* PUT /:id  ->  updateUserById                                        */
/* ------------------------------------------------------------------ */
exports.updateUserById = async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    // Never allow the id to be changed
    const { id: _ignored, ...updates } = req.body;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No fields provided to update" });
    }

    const updatedUser = await UserModel.findOneAndUpdate({ id }, updates, {
      new: true,          // return the updated document
      runValidators: true, // enforce schema rules (email format, required, etc.)
    });

    if (!updatedUser) {
      return res.status(404).json({ message: `User with id ${id} not found` });
    }

    return res.status(200).json(updatedUser);
  } catch (err) {
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0] || "field";
      return res
        .status(409)
        .json({ message: `A user with this ${field} already exists` });
    }

    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: "Validation failed", errors });
    }

    return res
      .status(500)
      .json({ message: "Failed to update user", error: err.message });
  }
};

/* ------------------------------------------------------------------ */
/* DELETE /:id  ->  deleteById                                         */
/* ------------------------------------------------------------------ */
exports.deleteById = async (req, res) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const deletedUser = await UserModel.findOneAndDelete({ id });
    if (!deletedUser) {
      return res.status(404).json({ message: `User with id ${id} not found` });
    }

    return res
      .status(200)
      .json({ message: `User with id ${id} deleted`, user: deletedUser });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Failed to delete user", error: err.message });
  }
};

