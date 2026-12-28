import '../styles/AuthForm.css';
import { useState } from 'react';
import ErrorMessage from './ErrorMessage';

export default function AuthForm({ title, fields, submitLabel, onSubmit, footer, className }) {
  const [values, setValues] = useState({});
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className={`auth ${className}`}>
      <section className="auth-intro">
        <strong className="brand">Sweety</strong>
        <h2>Track your blood glucose</h2>
      </section>
      <form className="card" onSubmit={handleSubmit}>
        <h1>{title}</h1>
        {fields.map(({ name, label, type = 'text' }) => (
          <label key={name}>{label}
            <input type={type} required value={values[name] ?? ''}
              onChange={(e) => setValues({ ...values, [name]: e.target.value })} />
          </label>
        ))}
        <ErrorMessage message={error} />
        <button type="submit">{submitLabel}</button>
        <p>{footer}</p>
      </form>
    </div>
  );
}
