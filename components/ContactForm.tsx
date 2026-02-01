import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { generateContactConfirmation } from '../services/geminiService';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // 1️⃣ Submit to Netlify Forms
      const res = await fetch('/', {
        method: 'POST',
        body: data,
      });

      if (!res.ok) throw new Error('Failed to submit form to Netlify.');

      // 2️⃣ Optional: AI confirmation
      if (process.env.API_KEY) {
        const confirmation = await generateContactConfirmation(formData);
        setSuccessMessage(confirmation);
      } else {
        setSuccessMessage('Thank you! Your inquiry has been received.');
      }

      // 3️⃣ Reset form
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setError('Failed to send message. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClasses =
    'w-full p-4 rounded-sm bg-[#052e22]/50 border border-fahm-primary/20 text-white placeholder-gray-500 focus:ring-1 focus:ring-fahm-primary focus:border-fahm-primary focus:outline-none transition-all';

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto text-left space-y-6"
    >
      {/* Netlify hidden fields */}
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Name / Organization"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputClasses}
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            placeholder="Official Email"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputClasses}
          />
        </div>
      </div>

      <textarea
        name="message"
        rows={5}
        placeholder="Strategic Inquiry..."
        value={formData.message}
        onChange={handleChange}
        required
        className={inputClasses}
      />

      <div className="text-center">
        <button
          type="submit"
          disabled={isLoading}
          className="bg-fahm-primary text-fahm-bg py-4 px-12 rounded-sm font-bold w-full sm:w-auto hover:bg-white hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
        >
          {isLoading ? 'Processing...' : 'Initiate Partnership'}
        </button>
      </div>

      {error && <p className="text-red-400 mt-4 text-center bg-red-900/20 p-2 rounded">{error}</p>}
      {successMessage && <p className="text-fahm-primary mt-4 text-center bg-fahm-primary/10 p-4 border border-fahm-primary/30 rounded">{successMessage}</p>}
    </form>
  );
};

export default ContactForm;
