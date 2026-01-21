let obj1 = {
  name: "Aditi",
  address: {
    city: "Delhi"
  }
};

// deep copy 
let obj2=JSON.parse(JSON.stringify(obj1))
obj2.address.city='mumbai'
console.log(obj2.address.city)
console.log(obj1.address.city)

// limitations in of making deep copy usingt json methoed
// ❌ Limitations

// function copy nahi hota

// undefined skip ho jata

// Date, Map, Set ka issue

// ✅ 2. structuredClone (Modern & Best)
let copy = structuredClone(obj1)
console.log(copy)

// ✔ Handles nested objects
// ✔ Safe for API data
// ❌ Old browsers me support nahi