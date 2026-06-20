export const getComplaints = () => {
  return JSON.parse(localStorage.getItem("complaints")) || [];
};

export const saveComplaints = (data) => {
  localStorage.setItem("complaints", JSON.stringify(data));
};
