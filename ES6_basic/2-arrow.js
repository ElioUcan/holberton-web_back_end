export default function getNeighborhoodsList() {
  this.sanFranciscoNeighboorhoods = ['SOMA', 'Union Square'];

  const self = this;
  this.addNeighborhood = (newNeighborhood) => {
    self.sanFranciscoNeighboorhoods.push(newNeighborhood);
    return self.sanFranciscoNeighboorhoods;
  };
}
