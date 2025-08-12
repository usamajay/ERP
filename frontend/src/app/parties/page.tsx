'use client';

import { useState, useEffect } from 'react';

const API = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000/v1';

export default function PartiesPage() {
  const [parties, setParties] = useState([]);
  const [form, setForm] = useState({ code: '', name: '', type: '', contact: '', address: '' });
  const [loading, setLoading] = useState(false);

  // Fetch list of parties
  async function loadParties() {
    const res = await fetch(`${API}/parties`);
    const data = await res.json();
    setParties(data.parties);
  }

  // Create a new party
  async function createParty(e: any) {
    e.preventDefault();
    setLoading(true);
    await fetch(`${API}/parties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ code: '', name: '', type: '', contact: '', address: '' });
    setLoading(false);
    await loadParties(); // Reload parties list after adding a new party
  }

  // Form change handler
  function handleChange(e: any) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  // Load parties on component mount
  useEffect(() => {
    loadParties();
  }, []);

  return (
    <div>
      <h1>Manage Parties</h1>
      
      <form onSubmit={createParty}>
        <input
          type="text"
          name="code"
          placeholder="Code"
          value={form.code}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="type"
          placeholder="Type"
          value={form.type}
          onChange={handleChange}
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={form.contact}
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Add Party'}
        </button>
      </form>

      <h2>Existing Parties</h2>
      <ul>
        {parties.map((party: any) => (
          <li key={party.id}>
            {party.name} ({party.type}) - {party.contact}
          </li>
        ))}
      </ul>
    </div>
  );
}
