export default function getListStudentIds(array) {
  if (array.isArray === false) {
    return [];
  }

  return array.map((dic) => dic.id);
}
