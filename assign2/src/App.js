import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [form, setForm] = useState({
    name: '',
    rollno: '',
    gender: '',
    skills: ''
  });

  const [message, setMessage] = useState('');
  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/student');
      setStudents(res.data);
    } catch (error) {
      console.error('Failed to fetch students:', error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://localhost:5000/api/student', form);
      setMessage(`Student saved: ${res.data.name}`);
      setForm({ name: '', rollno: '', gender: '', skills: '' });
      fetchStudents();
    } catch (error) {
      setMessage(`Error: ${error.response?.data?.error || error.message}`);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Student Registration</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            style={styles.input}
            placeholder="Enter full name"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="rollno">Roll No:</label>
          <input
            id="rollno"
            name="rollno"
            value={form.rollno}
            onChange={handleChange}
            required
            style={styles.input}
            placeholder="Enter roll number"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="gender">Gender:</label>
          <select
            id="gender"
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            style={styles.select}
          >
            <option value="">-- Select Gender --</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="skills">Skills:</label>
          <input
            id="skills"
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="Comma separated (e.g. JavaScript, React)"
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>Submit</button>
      </form>

      {message && <p style={styles.message}>{message}</p>}

      <h2 style={styles.subTitle}>Registered Students</h2>
      <ul style={styles.list}>
        {students.length === 0 && <li>No students registered yet.</li>}
        {students.map((student) => (
          <li key={student._id} style={styles.listItem}>
            <strong>{student.name}</strong> ({student.rollno}) - {student.gender} <br />
            Skills: {student.skills.length ? student.skills.join(', ') : 'None'}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '600px',
    margin: '2rem auto',
    padding: '1.5rem',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '1.5rem'
  },
  form: {
    marginBottom: '2rem'
  },
  formGroup: {
    marginBottom: '1rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.3rem',
    fontWeight: '600',
    color: '#555'
  },
  input: {
    width: '100%',
    padding: '0.5rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    boxSizing: 'border-box'
  },
  select: {
    width: '100%',
    padding: '0.5rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
    boxSizing: 'border-box'
  },
  button: {
    padding: '0.7rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '4px',
    color: '#fff',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease'
  },
  message: {
    fontWeight: '600',
    color: '#28a745',
    marginBottom: '1rem'
  },
  subTitle: {
    color: '#333',
    marginBottom: '1rem'
  },
  list: {
    listStyleType: 'none',
    paddingLeft: 0,
    color: '#444'
  },
  listItem: {
    marginBottom: '0.8rem',
    padding: '0.5rem',
    backgroundColor: '#fff',
    borderRadius: '4px',
    boxShadow: '0 0 5px rgba(0,0,0,0.05)'
  }
};

export default App;
