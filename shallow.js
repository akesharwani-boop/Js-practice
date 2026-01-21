// JavaScript me Shallow Copy aur Deep Copy bahut important concept hai, especially objects, arrays, API data, Redux, React wagairah me 👍
// Chalo step-by-step, simple Hindi + examples ke saath samajhte hain.

// 🔹 Copy ka basic rule

// Primitive values (number, string, boolean) → value copy hoti hai
// Non-primitive (object, array) → reference copy hoti hai

// Isi wajah se shallow vs deep copy ka concept aata hai.

// 1️⃣ Shallow Copy kya hota hai?

// 👉 Shallow copy sirf top-level copy banata hai
// 👉 Nested object/array ka reference same rehta hai

let obj1 = {
  name: "Aditi",
  address: {
    city: "Delhi"
  }
};

// Shallow Copy using spread operator
let obj2 = { ...obj1 };

obj2.address.city='mumbai'
console.log(obj2.address.city)
console.log(obj1.address.city)
// 📌 Problem:
// Nested object shared reference use kar raha hai

let copy = Object.assign({}, obj1)//shallow copy can be created by using spread operator as well as assign 

console.log(copy)

