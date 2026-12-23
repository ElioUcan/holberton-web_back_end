import Building from './5-building'



class SkyHighBuilding extends Building{
  constructor(sqft, floors){
    this._floors = floors;
    super(sqft);
  };
  get sqft(){ return  this._floors; };

  evacuationWarningMessage(){
    return `Evacuate slowly the ${this._floors} floors`;
  };

};
