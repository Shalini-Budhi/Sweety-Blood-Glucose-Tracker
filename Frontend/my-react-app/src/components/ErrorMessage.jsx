import '../styles/ErrorMessage.css';

export default function ErrorMessage({ message }) {
  return message ? <p className="error" role="alert">{message}</p> : null;
}