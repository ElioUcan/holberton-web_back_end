import ClassRoom from './0-classroom';

export default function initializeRooms() {
  const numbers = [19, 20, 34];
  const ans = [];
  for (const number of numbers) {
    ans.push(new ClassRoom(number));
  }
  return ans;
}
