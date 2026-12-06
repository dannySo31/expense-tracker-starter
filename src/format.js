const wholeDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const withCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });

export const formatMoney = (value) =>
  (Number.isInteger(value) ? wholeDollars : withCents).format(value);

// Dates are stored as YYYY-MM-DD; build them in local time so the day doesn't shift.
export const formatDate = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
