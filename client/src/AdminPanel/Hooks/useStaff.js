import { useState } from "react";
import { getStaffFromStorage, saveStaffToStorage } from "../Component/StaffManagement/utils/staffStorage";

const useStaff = () => {
  const [staffList, setStaffList] = useState(getStaffFromStorage());

  const refreshStaff = () => {
    setStaffList(getStaffFromStorage());
  };

  const updateStaff = (updatedList) => {
    saveStaffToStorage(updatedList);
    setStaffList(updatedList);
  };

  return {
    staffList,
    refreshStaff,
    updateStaff,
  };
};

export default useStaff;