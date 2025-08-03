function insertArrayAtPosition(arr1, arr2, position) {
  if (position < 0 || position > arr1.length) {
    console.log("Vị trí chèn không hợp lệ.");
    return arr1;
  }
  const result = arr1.slice();

  result.splice(position, 0, ...arr2);

  return result;
}

console.log(insertArrayAtPosition([1, 2, 3, 7, 8], [4, 5, 6], 3));

console.log(insertArrayAtPosition(['a', 'b', 'e', 'f'], ['c', 'd'], 2));

console.log(insertArrayAtPosition([1, 2], [3, 4], 10));
