const a = 5;
const arr = [1, 2, 3];

a = 10; //Sẽ gây lỗi


arr.push(4); // không lỗi

console.log(a);  //Sẽ không in ra
console.log(arr);  // [1, 2, 3, 4]