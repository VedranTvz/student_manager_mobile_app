export const getSubjectStatus = (examDate) => {
  const today = new Date();
  const exam = new Date(examDate.split(".").reverse().join("-"));
  const difference = exam - today;
  const daysLeft = Math.ceil(difference / (1000 * 60 * 60 * 24));

  if (daysLeft > 14) return '#4CAF50';
  if (daysLeft > 7) return '#FF9800';
  return '#F44336';
};