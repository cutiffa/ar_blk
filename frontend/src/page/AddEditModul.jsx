import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/modul'; // Adjust the port if needed

const AddEditModul = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    judul: '',
    deskripsi: '',
    tgl: '',
    dokumen: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchModul(id);
    }
  }, [id]);

  const fetchModul = async (modulId) => {
    try {
      setLoading(true);
      const response = await fetch(API_URL + '/' + modulId);
      if (!response.ok) throw new Error('Failed to fetch modul data');
      const data = await response.json();
      setForm({
        judul: data.judul,
        deskripsi: data.deskripsi,
        tgl: data.tgl ? data.tgl.split('T')[0] : '',
        dokumen: data.dokumen || '',
      });
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (id) {
        // Update existing modul
        const response = await fetch(API_URL + '/' + id, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!response.ok) throw new Error('Failed to update modul');
      } else {
        // Create new modul
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!response.ok) throw new Error('Failed to create modul');
      }
      setLoading(false);
      navigate('/moduls');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto', backgroundColor: '#f0f8ff', borderRadius: '10px' }}>
      <h1 style={{ textAlign: 'center', color: '#1e40af', marginBottom: '30px' }}>{id ? 'Edit Modul' : 'Add New Modul'}</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>Judul:</label>
          <input
            type="text"
            name="judul"
            value={form.judul}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '5px', fontSize: '16px' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>Deskripsi:</label>
          <textarea
            name="deskripsi"
            value={form.deskripsi}
            onChange={handleChange}
            required
            rows="4"
            style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '5px', fontSize: '16px', resize: 'vertical' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>Tanggal:</label>
          <input
            type="date"
            name="tgl"
            value={form.tgl}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '5px', fontSize: '16px' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>Dokumen (URL):</label>
          <input
            type="text"
            name="dokumen"
            value={form.dokumen}
            onChange={handleChange}
            style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '5px', fontSize: '16px' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            style={{ padding: '10px 20px', backgroundColor: '#1e40af', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}
          >
            {id ? 'Update' : 'Create'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/moduls')}
            style={{ padding: '10px 20px', backgroundColor: '#6b7280', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditModul;
