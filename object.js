// OBJECT   LITERAL => LESS USE

const Car={
    brand:'BMW',
    Price: 500000000
};

const User=new Object();
User.name='Aditi',
User.age=23


// CONSTRUUCTOR FUNCTION

function user(name,age){
    this.name=name
    this.age= age
}
const u1=new user('Aditi',23)

console.log(u1.name)
console.log(u1['name'])  // when to use brackets 
                         // Dynamic key
                          //Space wali key


const obj={
    'fullname':'Aditi'
}
console.log(obj['fullname'])


// Objects Methoeds 
// Function inside object


const normal={
    name:'Aditi',
    age:23,
    greet:function(){
        console.log('hello aditi')
    }
}

normal.greet();

// while using git 
const This ={
  name :'Aditi',
   greet(){
    console.log(`hi i am ${this.name}`)
   }
}
This.greet()

// Object methoeds 
const key={
    name:'Aditi',
    age: 23
};
console.log(Object.keys(key))

console.log(Object.values(key))

console.log(Object.entries(key))// best for loop

//  for in  loop 
for(let i in key){
    console.log(i,key[i])
}

// Object.entries + for...of

for (const [keyth,values] of Object.entries(key)){
console.log(keyth,values)
}

//object.assign =-> object ko merge karna 

const a={x:1}
const b={y:2}

const c= Object.assign({},a,b)
console.log(c)

// spread operator 
const merged={...a,...b}
console.log(merged)

Object.freeze(key)// we cn not change the value after that 
key.age=24

console.log(key.age)

// Object.seal(user) kya karta hai?

// 👉 Object.seal() object ko “sealed” bana deta hai.

// Sealed object ka matlab:

// ❌ Nayi property add nahi kar sakte

// ❌ Existing property delete nahi kar sakte

// ✅ Existing property ki value change kar sakte ho

// 📌 Object ka structure lock ho jata hai
// 📌 Data update allowed hota hai

Object.seal(key)

user.age = 25;      // ✅
user.city = "Delhi"; // ❌

// hasOwnProperty() kya karta hai?

// 👉 hasOwnProperty() check karta hai:

// Kya ye property object ki “apni” property hai
// ya prototype se aayi hai?

// 📌 Return:

// true → agar property directly object ke andar ho

// false → agar property prototype se mili ho ya exist hi na kare

console.log(key.hasOwnProperty('name'))

//Nested objects

const nested={
    nme:'iti',
    address:{
        city:'delhi',
        pincode:'5667788'
    }
}
console.log(nested.address.city)

const{name,age}=key // destruction
console.log(name,age)

