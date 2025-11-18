/*
  File: Contact.js
  Student: Nawriz Ibrahim
  StudentID: 301161181
  Date: 2025-09-25
  Description: Contact info + interactive form that captures and redirects to Home.
*/
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '', message: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.lastName.trim()) e.lastName = 'Last name is required';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.message.trim()) e.message = 'Please enter a message';
    return e;
  }

  function handleChange(ev) {
    setForm(f => ({ ...f, [ev.target.name]: ev.target.value }));
  }
  // (contact): interactive form with redirect
  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    // Capture the info (for now just log it)
    console.log('Contact form submission:', form);

    // Redirect back to Home with a toast message (spec requirement)
    navigate('/', { state: { toast: 'Thanks! Your message was captured.' } });
  }

  return (
    <section>
      <h2>Contact Me</h2>

      <div className="contact-panel">
        <p><strong>Email:</strong> nawriz@hotmail.com</p>
        <p><strong>Phone:</strong> +1 (226) 519-6158</p>
        <p><strong>GitHub:</strong> github.com/Nawriz26</p>
        <p><strong>LinkedIn:</strong> linkedin.com/in/nawriz-ibrahim1663</p>
      </div>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="row">
          <label>
            First Name
            <input name="firstName" value={form.firstName} onChange={handleChange} />
            {errors.firstName && <span className="error">{errors.firstName}</span>}
          </label>
          <label>
            Last Name
            <input name="lastName" value={form.lastName} onChange={handleChange} />
            {errors.lastName && <span className="error">{errors.lastName}</span>}
          </label>
        </div>

        <div className="row">
          <label>
            Contact Number
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Email Address
            <input name="email" type="email" value={form.email} onChange={handleChange} />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>
        </div>

        <label>
          Message
          <textarea name="message" rows="5" value={form.message} onChange={handleChange} />
          {errors.message && <span className="error">{errors.message}</span>}
        </label>

        <button className="btn" type="submit">Send</button>
      </form>
    </section>
  );
}
