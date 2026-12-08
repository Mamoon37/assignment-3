// Run with: node loop-practice.js
// do...while always runs its body once, so an EMPTY array would read arr[0]
// (undefined) and give NaN. The guard prevents that.
function totalWithDoWhile(arr) {
  if (arr.length === 0) {
    console.log("Empty array: guard stopped the loop.");
    return 0;
  }
  let i = 0, sum = 0;
  do {
    console.log("Item " + i + " = " + arr[i]);
    sum += arr[i];
    i++;
  } while (i < arr.length);
  return sum;
}
console.log("Total:", totalWithDoWhile([45000, 3500, 2500]));   // 51000
console.log("Total:", totalWithDoWhile([]));                    // 0
