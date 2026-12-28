import '../styles/ReadingTable.css';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/date';
import { SLOTS } from '../utils/slots';

export default function ReadingTable({ readings, onDelete }) {
  if (!readings.length) {
    return <p className="card">No readings yet. <Link to="/add-reading">Add one</Link>.</p>;
  }
  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr><th>Date</th><th>Time slot</th><th>Value (mg/dl)</th>{onDelete && <th>Actions</th>}</tr>
        </thead>
        <tbody>
          {readings.map((r) => (
            <tr key={r.id}>
              <td>{formatDate(r.date)}</td>
              <td>{SLOTS[r.slot]}</td>
              <td>{r.value}</td>
              {onDelete && (
                <td>
                  <Link to="/add-reading" state={{ reading: r }}>Edit</Link>{' '}
                  <button className="danger" onClick={() => onDelete(r.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
