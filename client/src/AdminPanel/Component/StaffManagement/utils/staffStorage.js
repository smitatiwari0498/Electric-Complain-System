export const getStaffFromStorage = () => {
  try {
    const data = localStorage.getItem("staffData");
    return data ? JSON.parse(data) : []; 
  } catch (error) {
    console.error("Error loading from local storage", error);
    return [];
  }
};

export const saveStaffToStorage = (data) => {
  localStorage.setItem("staffData", JSON.stringify(data));
};