
import groceriesList from "./9-groceries_list.js";
export default function updateUniqueItems(map){
  if (!(map instanceof Map)){
    throw new Error('Cannot process');
  }
  const size = map.size;
  const iteratorV = map.values();
  const iteratorK = map.keys();
  for (let i = 0; i < size; i++){
    const v = iteratorV.next().value;
    const k = iteratorK.next().value;
    if (v === 1){
      map.set(k, 100);
    }
  }
}
