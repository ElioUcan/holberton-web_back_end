import getListStudents from "./0-get_list_students.js";
export default function updateStudentGradeByCity(array, city, newGrades){
  //esto esta bien
  const arrayFiltered = array.filter((dic) => dic.location === city).map((k) => {
    const found = newGrades.find((g) => g.studentId === k.id);
    return { ...k, grade: found ? found.grade: 'N/A',};
  });
  return arrayFiltered;
}
