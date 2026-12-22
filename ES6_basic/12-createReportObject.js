export default function createReportObject(employeesList) {
  const ans = {
    getNumberOfDepartments(employeesList) {
      return Object.keys(employeesList).length;
    },
    allEmployees: employeesList,
  };

  return ans;
}
