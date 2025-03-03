const monthString = (dateString) => {
  const date = new Date(dateString);

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const monthIndex = date.getMonth();
  return monthNames[monthIndex];
};

const yearString = (dateString) => {
  const date = new Date(dateString);

  return date.getFullYear();
};

const formatDateTime = (isoString) => {
  return new Date(isoString).toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZoneName: 'short',
  });
};

export default { monthString, yearString, formatDateTime };
