// 2️⃣ Array create karne ke tareeke
// ✅ Using literal (most common)
let arr = [1, 2, 3];

// ✅ Using constructor
let xyz= new Array(1,2, 3);

// 3️⃣ Important Array Properties
// 🔹 length
let mnp=[10,20, 30];
console.log(arr.length); // 3

// push - last me add hona 
// pop- last se remove hona

// unshift() – start me add

// shift() – start se remove

// 5️⃣ indexOf()
let ff=["a", "b", "c"];
console.log(ff.indexOf('b'))/ 1

// 6️⃣ includes()
arr.includes("a"); // true

// 7️⃣ find() – first matching value
let nums = [10, 20, 30];

let result = nums.find(n => n > 15);
console.log(result); // 20

nums.findIndex(n => n > 15); // 1

// forEach() – sirf loop, return nahi
arr.forEach(item => {
  console.log(item);
});

let squares = nums.map(n => n * n);
console.log(squares); // [1,4,9]

let sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 6  [1,2,3]

// 🔹 D. Modify / Extract
// 1️⃣3️⃣ slice() – copy part (non-destructive)
// let arr = [1,2,3,4];

// let part = arr.slice(1,3);
// console.log(part); // [2,3]

// 1️⃣4️⃣ splice() – add/remove (destructive)
// let arr = [1,2,3,4];

// arr.splice(1,2);
// console.log(arr); // [1,4]

// 1️⃣5️⃣ concat()
// let a = [1,2];
// let b = [3,4];

// let c = a.concat(b);

// 🔹 E. Sorting / Reversing
// 1️⃣6️⃣ sort()
// let nums = [10, 5, 20];

// nums.sort((a, b) => a - b);
// console.log(nums); // [5,10,20]

// 1️⃣7️⃣ reverse()
// nums.reverse();

// 🔹 F. Convert Array
// 1️⃣8️⃣ join()
// let arr = ["a","b","c"];
// console.log(arr.join("-")); // a-b-c

// 1️⃣9️⃣ toString()
// arr.toString(); // "a,b,c"

// 🔹 G. Check Type
// 2️⃣0️⃣ Array.isArray()
// Array.isArray([1,2]); // true


