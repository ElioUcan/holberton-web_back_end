export default function createInt8TypedArray(length, position, value){
  if (length < position || position > length){
    throw new Error('Position outside range');
  }
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  const res = view.setInt8(position, value);
  return res;
}
