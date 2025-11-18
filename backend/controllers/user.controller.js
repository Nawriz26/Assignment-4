const User = require('../models/user.model'); // Import User model

// ---------- CONTROLLERS ----------

// GET /api/users
// Fetch all users, sorted by newest first (descending by "created" field)
exports.getAll = async (_req, res) => {
  const items = await User.find().sort({ created: -1 });
  res.json(items);
};

// GET /api/users/:id
// Fetch a single user by its MongoDB _id
exports.getById = async (req, res) => {
  const item = await User.findById(req.params.id);

  // If no user is found, return 404
  if (!item) return res.status(404).json({ message: 'User not found' });

  res.json(item);
};

// POST /api/users
// Create a new user with name, email, and password from request body
exports.create = async (req, res) => {
  const { name, email, password } = req.body;

  // Insert a new document in the collection
  const item = await User.create({ name, email, password });

  // Respond with the created object and status 201 (Created)
  res.status(201).json(item);
};

// PUT /api/users/:id
// Update an existing user by ID
exports.updateById = async (req, res) => {
  const { name, email, password } = req.body;

  // findByIdAndUpdate updates a document and returns the new version (with { new: true })
  const item = await User.findByIdAndUpdate(
    req.params.id,
    { name, email, password },
    { new: true, runValidators: true } // validate schema rules during update
  );

  // If no user is found, return 404
  if (!item) return res.status(404).json({ message: 'User not found' });

  res.json(item);
};

// DELETE /api/users/:id
// Remove a single user by ID
exports.removeById = async (req, res) => {
  const out = await User.findByIdAndDelete(req.params.id);

  // If no user is found, return 404
  if (!out) return res.status(404).json({ message: 'User not found' });

  res.json({ message: 'User removed' });
};

// DELETE /api/users
// Remove ALL users from the collection
exports.removeAll = async (_req, res) => {
  const r = await User.deleteMany({}); // Deletes all documents

  // Respond with how many were deleted
  res.json({ message: `Removed ${r.deletedCount} user(s)` });
};
