import StaffRow from "./StaffRow";
import StaffTableHeader from "./StaffTableHeader";

const StaffTable = ({
  staff,
  currentPage,
  itemsPerPage,
  sortConfig,
  onSort,
  onEdit,
  onDeactivate,
  onReactivate,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <StaffTableHeader sortConfig={sortConfig} onSort={onSort} />

        <tbody>
          {staff.length === 0 ? (
            <tr>
              <td colSpan={10} className="p-6 text-center text-gray-500">
                No staff available
              </td>
            </tr>
          ) : (
            staff.map((staffItem, index) => (
              <StaffRow
                key={staffItem.staff_id}
                staff={staffItem}
                index={index}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
                onEdit={onEdit}
                onDeactivate={onDeactivate}
                onReactivate={onReactivate}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StaffTable;