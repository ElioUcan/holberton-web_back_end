export default function cleanSet(set, startString){
  if (typeof startString === 'undefined'){
    return '';
  }
  let s = []
  const length = startString.length;
  if (length === 0) {
    return '';
  }
  for (let str of set){
    if (str.startsWith(startString)){
      s.push(str.slice(length));

    }
  }
  const f = s.join('-')
  return f;
}
