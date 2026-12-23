import ClassRoom from './0-classroom.js';

export function initializeRooms() {
  const numbers = [19, 20, 34];
  const ans = [];
  for (const number of numbers) {
    ans.push(new ClassRoom(number));
  }
  return ans;
}
