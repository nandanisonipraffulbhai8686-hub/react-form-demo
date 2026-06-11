import React, { useState } from 'react';

export default function fromDemo() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dept: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Form Demo</h2>
      <form onSubmit={handleSubmit} style={styles.form}>

        <div style={styles.field}>
          <label style={styles.label}>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Department:</label>
          <input
            type="text"
            name="dept"
            value={formData.dept}
            onChange={handleChange}
            placeholder="Enter your department"
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    padding: '30px',
    backgroundColor: '#1a1a2e',
    borderRadius: '10px',
    color: '#fff',
    marginTop: '20px',
  },
  title: {
    marginBottom: '20px',
    fontSize: '22px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  label: {
    fontSize: '14px',
    color: '#ccc',
  },
  input: {
    padding: '8px 12px',
    borderRadius: '5px',
    border: '1px solid #555',
    backgroundColor: '#2a2a4a',
    color: '#fff',
    fontSize: '14px',
  },
  button: {
    padding: '10px',
    backgroundColor: '#e94560',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '15px',
    marginTop: '5px',
  },
};
