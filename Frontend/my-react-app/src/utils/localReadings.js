export const getReadings = () =>
  JSON.parse(localStorage.getItem('sweety_readings') || '[]');

export const saveReadings = (items) =>
  localStorage.setItem('sweety_readings', JSON.stringify(items));

export const today = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const prettyDate = (s) =>
  s
    ? new Date(`${s}T00:00:00`).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

export const slotNames = {
  fasting: 'Morning (Fasting)',
  breakfast: 'After Breakfast',
  lunch: 'After Lunch',
  dinner: 'After Dinner',
};