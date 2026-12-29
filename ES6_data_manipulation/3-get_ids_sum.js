export default function getStudentIdsSum(array){
  return array.reduce((acc, n) => acc + n.id, 0);
}
