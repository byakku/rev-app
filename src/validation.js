export const isValidUsername = (username) => {
  return /^[A-Za-z]+$/.test(username);
};

export const isValidDateOfBirth = (dateString) => {
  // Check format YYYY-MM-DD
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    return false;
  }

  const date = new Date(dateString);
  const today = new Date();

  // Check if date is valid and before today
  if (isNaN(date.getTime()) || date >= today) {
    return false;
  }

  return true;
};
