class BankAccount{//  example of encapsulation  
constructor(balance){
    this.balance=balance
}
deposit(amount){
    this.balance+=amount
}
}

const acc= new BankAccount(1000)
acc.deposit(500)
console.log(acc.balance)


// Inheritance 

class Animal{
    eat(){
    console.log(`eating`)
    }
}

class Dog extends Animal{
    bark(){
        console.log(`barking`)
    }
}

const dog= new Dog();
dog.bark()
dog.eat()

//Abstraction
class Vehicle{
    start(){
        console.log('vehicle started')
    }

}

class Car extends Vehicle{
 start(){
    console.log(`car started`)
 }
}

const car1=new Car();
car1.start();

//Polymorphism

class  Shape{
    behaviour(){
        console.log(`any shape`)
    }
}

class Circle{
    behaviour(){
        console.log(`starting and ending point is same`)
    }
}

const s=new Shape();
const c= new Circle();

s.behaviour();
c.behaviour();