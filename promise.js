// fetch('https://jsonplaceholder.typicode.com/users')
// .then((response)=> {return response.json()})
// .then ((data)=>{console.log(data)})
// .catch((err)=>{console.log(err)})


//json promise return karta hai isliye return karna compulsory hai


//API + Promise Chaining (Dependent API Calls)

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{return response.json()})
.then((users)=>{console.log('users',users)

    const userId=users[0].id
    return fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );

}).then ((res)=> res.json())
.then((posts)=>{
    console.log('posts of first user',posts)
}).catch((error)=>{console.log('err',error)})

// PROMISE.all

Promise.all([
    fetch("https://jsonplaceholder.typicode.com/users").then(res=>res.json()),
    fetch("https://jsonplaceholder.typicode.com/posts").then(res=>res.json())

]).then(([users,posts])=>{
    console.log('users',users.length),
    console.log('posts',posts.length)
})
.catch(err=>console.log(err))

//PROMISE.ANY
Promise.any([
    fetch('https://jsonplaceholder.typicode.com/users'),
    fetch('wrong')
    
]).then(res=>res.json())
.then(data=>console.log(data))
.catch(err=>console.log(err))

//PROMISE.ALL SETTLED
Promise.allSettled([
   fetch('https://jsonplaceholder.typicode.com/users') ,
     fetch('wrong')
]) .then(res=>console.log(res))

//ASYNC/AWAIT

async function getUsersAndPosts() {
  try {
    const usersRes = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );
    const users = await usersRes.json();

    const postsRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${users[0].id}`
    );
    const posts = await postsRes.json();

    console.log(users);
    console.log(posts);
  } catch (error) {
    console.log(error);
  }
}

getUsersAndPosts();
