// Import Schema and model from Mongoose
const { Schema, model } = require('mongoose');

// Define the schema for a User
const userSchema = new Schema({
  // User's full name (required, trimmed of whitespace)
  name:     { type: String, required: true, trim: true },

  // User's email (required, stored in lowercase, must be unique)
  email:    { type: String, required: true, trim: true, lowercase: true, unique: true },

  // User's password (required)
  password: { type: String, required: true }
}, { 
  // Enable automatic timestamps: createdAt → "created", updatedAt → "updated"
  timestamps: { createdAt: 'created', updatedAt: 'updated' }
});

// ---------- TRANSFORM OUTPUT ----------
// Ensure that when converting documents to JSON (e.g., sending in an API response),
// the "created" and "updated" fields are formatted as "YYYY-MM-DD" (date only, no time).
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    if (ret.created) ret.created = ret.created.toISOString().split('T')[0];
    if (ret.updated) ret.updated = ret.updated.toISOString().split('T')[0];
    return ret;
  }
});

// Export the User model so it can be imported elsewhere in the app
module.exports = model('User', userSchema);
