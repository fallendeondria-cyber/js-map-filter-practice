function doubleValuesWithMap(arr) {
  return arr.map(num => num * 2);
}
function valTimesIndex(arr) {
  return arr.map((val, index) => val * index);
}
function extractKey(arr, key) {
  return arr.map(obj => obj[key]);
}
function filterByValue(arr, key) {
  return arr.filter(obj => obj[key] !== undefined);
}
