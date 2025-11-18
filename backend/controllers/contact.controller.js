const Contact = require('../models/contact.model'); // Import Contact model

// ---------- CONTROLLERS ----------

// GET /api/contacts
// Fetch all contacts, sorted by newest first (descending by "createdAt")
exports.getAll = async (_req, res) => {
  const items = await Contact.find().sort({ createdAt: -1 });
  res.json(items);
};

// GET /api/contacts/:id
// Fetch a single contact by its MongoDB _id
exports.getById = async (req, res) => {
  const item = await Contact.findById(req.params.id);

  // If no contact is found, return 404
  if (!item) return res.status(404).json({ message: 'Contact not found' });

  res.json(item);
};

// POST /api/contacts
// Create a new contact with firstname, lastname, and email from request body
exports.create = async (req, res) => {
  const { firstname, lastname, email } = req.body;

  // Insert a new document into the contacts collection
  const item = await Contact.create({ firstname, lastname, email });

  // Respond with the created contact and status 201 (Created)
  res.status(201).json(item);
};

// PUT /api/contacts/:id
// Update an existing contact by ID
exports.updateById = async (req, res) => {
  const { firstname, lastname, email } = req.body;

  // findByIdAndUpdate updates the contact and returns the new version (with { new: true })
  const item = await Contact.findByIdAndUpdate(
    req.params.id,
    { firstname, lastname, email },
    { new: true, runValidators: true } // validate schema rules during update
  );

  // If no contact is found, return 404
  if (!item) return res.status(404).json({ message: 'Contact not found' });

  res.json(item);
};

// DELETE /api/contacts/:id
// Remove a single contact by ID
exports.removeById = async (req, res) => {
  const out = await Contact.findByIdAndDelete(req.params.id);

  // If no contact is found, return 404
  if (!out) return res.status(404).json({ message: 'Contact not found' });

  res.json({ message: 'Contact removed' });
};

// DELETE /api/contacts
// Remove ALL contacts from the collection
exports.removeAll = async (_req, res) => {
  const r = await Contact.deleteMany({}); // Deletes all documents

  // Respond with how many contacts were deleted
  res.json({ message: `Removed ${r.deletedCount} contact(s)` });
};
