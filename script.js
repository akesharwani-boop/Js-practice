const mypromise=new Promise((resolve,reject)=>{
  let success=true;
  if(success){
    resolve('apna kaam hogaya')
  }
  else{
    reject('error')
  }

})
mypromise
.then((res)=> console.log(res))
.catch((error)=> console.log(error))


const asyncpromise=new Promise((resolve,reject)=>{
  setTimeout(()=>{
   resolve('data mil gaya hai ')
  },2000)
})
asyncpromise.then((result)=>console.log(result))


// promise chaining 
const promise= new Promise((resolve)=>{
  resolve(10)
})
promise
.then(num=>num+5)
.then(num=>num*2)
.then(res=>console.log(res))

// promise static methoeds

//static methoeds
//PROMISE.RESOLVE()
Promise.resolve('HELLO')
.then(data=>console.log(data))

//promise.reject

Promise.reject('error')
.catch(err=>console.log(err))

Promise.all([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)

]).then(values=>{
  console.log(values)
})

//Promise.allsettled
Promise.allSettled([
  Promise.resolve('success'),
  Promise.reject('fail')
]).then(res=> console.log(res))

//PROMISE.RACE()

Promise.race([
  new Promise(res=>setTimeout(()=>res('fast'),1000)),
  new Promise(res=> setTimeout(()=>res('slow'),2000))
                                                                                                                         
]).then(res=>console.log(res))

//PROMISE.ANY

Promise.any([
  Promise.reject('fail 1'),
  Promise.resolve('success'),
  Promise.reject('fail 2')
]).then(res=> console.log(res))

