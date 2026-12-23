import classRoom from './0-classroom.js'

export function initializeRooms() {
  const numbers = [19, 20, 34];
  const ans = [];
  for (number of numbers){
    ans.push(classRoom(number))
  }
  return ans
}
