// calculate days until next birthday
export const calculateDaysUntilBirthday = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);

  const thisYearBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );

  // if birthday has passed this year, calculate for next year
  if (thisYearBirthday < today) {
    thisYearBirthday.setFullYear(today.getFullYear() + 1);
  }

  // days difference
  const timeDifference = thisYearBirthday.getTime() - today.getTime();
  const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

  return daysDifference;
};

export const isTodayBirthday = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);

  return (
    today.getMonth() === birthDate.getMonth() &&
    today.getDate() === birthDate.getDate()
  );
};
