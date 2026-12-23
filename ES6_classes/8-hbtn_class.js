export default class HolbertonClass{
  constructor(size, location){
    this._size = size;
    this._location = location;
  };
  
  [Symbol.toPrimitive](hint){
    if (hint === 'number'){
      return this._size;
    };
    if (hint === 'string'){
      return this._location;
    };
  };
}


const hc = new HolbertonClass(12, "Mezzanine")
console.log(Number(hc));
console.log(String(hc));
