// Import Schema and model from Mongoose
const { Schema, model } = require('mongoose');

// Define the schema for a Contact
const contactSchema = new Schema({
  // Contact's first name (required, trimmed of whitespace)
  firstname: { type: String, required: true, trim: true },

  // Contact's last name (required, trimmed of whitespace)
  lastname:  { type: String, required: true, trim: true },

  // Contact's email (required, trimmed, stored in lowercase)
  email:     { type: String, required: true, trim: true, lowercase: true }
}, { 
  // Enable automatic timestamps:
  // createdAt → when the document was first created
  // updatedAt → when the document was last modified
  timestamps: true 
});

// Export the Contact model so it can be used in controllers/routes
module.exports = model('Contact', contactSchema);
