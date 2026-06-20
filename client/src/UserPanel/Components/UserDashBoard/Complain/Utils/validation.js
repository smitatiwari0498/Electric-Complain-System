export const validateName = (value) => {
  const regex = /^[A-Z][a-zA-Z]+$/;
  return regex.test(value);
};

export const validateMobile = (value) => {
  return /^(?:\+91)?[6-9]\d{9}$/.test(value);
};

export const validateEmail = (value) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};
