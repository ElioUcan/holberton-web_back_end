export default function getListStudentIds(array) {
  if (getListStudentIds.isArray === false) {
    return [];
  }

  return array.map((dict) => dict.id);
}
