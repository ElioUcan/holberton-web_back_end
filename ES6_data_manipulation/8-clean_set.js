export default function cleanSet(set, startString){
  const length = startString.length;
  let s = []
  if (typeof startString === 'undefined'){
    return '';
  }
  if (length === 0 || ){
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
