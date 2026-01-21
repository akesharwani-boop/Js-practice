// 1️⃣ String kya hoti hai?

// 👉 String text data ko represent karti hai
// 👉 Quotes me likhi jati hai

// let name = "Aditi";
// let city = 'Delhi';
// let msg = `Hello World`;


// 📌 Backticks (`) → template literals (ES6)

// 2️⃣ String Important Point (VERY IMPORTANT ⚠️)
// ❗ Strings are IMMUTABLE

// 👉 Matlab string change nahi hoti, new string banti hai

// let str = "hello";
// str[0] = "H";

// console.log(str); // "hello" ❌ change nahi hua

// 3️⃣ String Length
// let str = "JavaScript";
// console.log(str.length); // 10

// 🔥 String Methods (Category-wise)
// 🔹 A. Access / Extract
// 1️⃣ charAt()
// let str = "Hello";
// console.log(str.charAt(1)); // "e"

// 2️⃣ at() (modern)
// str.at(-1); // "o"

// 3️⃣ slice()
// let str = "JavaScript";

// str.slice(0,4); // "Java"


// 🧠 Negative index allowed

// 4️⃣ substring()
// str.substring(0,4); // "Java"


// ❌ Negative index allowed nahi

// 5️⃣ substr() ❌ (DEPRECATED)
// str.substr(0,4);

// 🔹 B. Search / Check
// 6️⃣ includes()
// let msg = "I love JavaScript";

// msg.includes("love"); // true

// 7️⃣ indexOf()
// msg.indexOf("Java"); // 7

// 8️⃣ lastIndexOf()
// msg.lastIndexOf("a");

// 9️⃣ startsWith()
// msg.startsWith("I"); // true

// 🔟 endsWith()
// msg.endsWith("Script"); // true

// 🔹 C. Modify String (returns NEW string)
// 1️⃣1️⃣ toUpperCase()
// "hello".toUpperCase(); // "HELLO"

// 1️⃣2️⃣ toLowerCase()
// "HELLO".toLowerCase(); // "hello"

// 1️⃣3️⃣ replace()
// let text = "Hello World";
// text.replace("World", "JS");

// 1️⃣4️⃣ replaceAll()
// "ha ha ha".replaceAll("ha", "ho");

// 1️⃣5️⃣ trim()
// let name = "  Aditi  ";
// name.trim(); // "Aditi"


// Also:

// trimStart()

// trimEnd()

// 🔹 D. Convert String ↔ Array
// 1️⃣6️⃣ split()
// let str = "a,b,c";

// str.split(","); // ["a","b","c"]

// 1️⃣7️⃣ join() (array method)
// ["a","b"].join("-");

// 🔹 E. Compare Strings
// 1️⃣8️⃣ localeCompare()
// "a".localeCompare("b"); // -1

console.log(["a","b"].join("-"))