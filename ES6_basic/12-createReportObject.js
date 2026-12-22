export default function createReportObject(employeesList) {
  const ans = {
    getNumberOfDepartments(employeesList) {
      return employeesList.keys.length;
    },
    allEmployees: employeesList,
  };

  return ans;
}
