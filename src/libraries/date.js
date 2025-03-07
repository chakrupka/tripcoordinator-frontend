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

const isValidFlightDateFormat = (dateString) => {
  // help from https://regex-generator.olafneumann.org/
  const regex = /[0-9]{4}-[0-9]{2}-[0-9]{2}/i;
  if (!regex.test(dateString)) {
    return false;
  }
  const [year, month, day] = dateString
    .split('-')
    .map((str) => parseInt(str, 10));
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() + 1 !== month ||
    date.getDate() !== day
  ) {
    return false;
  }
  return true;
};

export default {
  monthString,
  yearString,
  formatDateTime,
  isValidFlightDateFormat,
};
