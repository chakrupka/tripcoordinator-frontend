const getColorForUser = (userId) => {
  const hash = Array.from(userId).reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0,
  );
  const hue = (hash * 137) % 360;
  return `hsl(${hue}, 80%, 50%)`;
};

export default { getColorForUser };
