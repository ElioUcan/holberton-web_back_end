export default function getStudentsByLocation(array, city){
  return array.filter((dic) => dic.location === city);
}
