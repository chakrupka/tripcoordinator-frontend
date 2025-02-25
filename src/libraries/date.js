export const monthString = (dateString) => {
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

export const yearString = (dateString) => {
  const date = new Date(dateString);

  return date.getFullYear();
};
