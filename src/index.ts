// // BASIC TYPES IN TYPESCRIPT
// let firstname:string = "Tahaaaaaaa"
// let age:number = 23;
// let opentowork:boolean = false;
// let xyz:any = 1;

// let ids:number[] = [1,2,3,4,5]
// // ids.push("Hello");

// interface User {
//     id:number,
//     name: string,
//     age:number,
//     gender:string
// }

// const objUser: User = {
//     id: 12,
//     name:"Taha",
//     age: 32,
//     gender:"male"
// }

// // TUPLE
// let person: [number,string,boolean] = [1,"taha",true]

// // TUPLE ARRAY
// let persons:[number,string][] = [
//     [1,"tahaaaaa"],
//     [2,"adil"],
//     [3,"bilal"]
// ]

// // UNION
// let username: string | number = "tahaansari76";

// enum direction1 {
//     up=100,
//     down,
//     left,
//     right
// }

// console.log(direction1.left)



// const MyUser: {id:number,name:string} = {
//     id:1,
//     name: "taha"
// }

// // OBJECT
// const user:{id:number,name:string} = {
//     id:12,
//     name:"Taha Ansari"
// }

// type userType = {id:number,name:string};
// const user1:userType = {
//     id:12,
//     name:"Taha Ansari"
// }

// console.log(user1.name)

// // TYPE ASSERTION
// let cid:any = 1;
// // let customerid = <number>cid;
// let customerid = cid as number;
// customerid = 1;
// cid = true

// //FUNCTION

// function addNum(x:number,y:number):number{
//     return x+y;
// }

// function subNum(x:number,y:number):number{
//     return x-y
// }


// interface MyPerson {
//     id:number,
//     name: string,
//     age: number
// }

// const newperson : MyPerson = {
//     id:1,
//     name:"Taha",
//     age: 32
// }


// console.log(addNum(12,12))
// console.log(subNum(12,12))

// // NO RETURN VALUE FUNCTION THEN VOID

// function message(x:string|number):void{
//     console.log(x)
// }
// message("Hello World");

// // INTERFACE

// interface userType1 {
//     id:number, // readonly
//     name:string,
//     age?:number
//  }

// const myuser:userType1 = {id:1,name:"Taha"}
// myuser.id = 100

// console.log(myuser.id)

// interface MathsFunction{
//     (x:number,y:number):number
// }
// const add:MathsFunction = (x:number,y:number):number => x+y
// console.log(`The result of adition is ${add(100,100)}`);

// // INTERFACE FUNCTION
// interface MathFun{(x:number,y:number,z:string):number}

// const addData:MathFun = (x:number,y:number,z:string):number => x+y;

// class Person{
//     id:number;
//     name:string;
//     constructor(id:number,name:string){
//         // console.log("constructor function called")    
//         this.id = id;
//         this.name = name;
//     }
//     register(){
//         return `${this.name} is registered!!`
//     }
// }

// const brad = new Person(5,"Taha Ansari");
// console.log(brad.register());
// // console.log(brad)


// class TestPerson {
//     id:number;
//     name:string;
//     constructor(id:number,name:string){
//         console.log("constructor called")
//         this.id = id
//         this.name = name
//     }
//     printName(){
//         console.log(`My name is ${this.name}`)
//     }
// }

// const taha = new TestPerson(1,"Taha");
// const adil = new TestPerson(2,"adil");

// console.log(taha,adil)

// // brad.id=5
// // console.log(brad.id);


// // INTERFACE IN CLASS

// interface carInterface{
//     make:string,
//     model:number,
//     purchase():string
// }

// class Car implements carInterface{
//     make:string
//     model:number
//     constructor(make:string, model:number){
//         this.make=make
//         this.model=model
//     }
//     purchase(){
//         return `congratulation!! you have successfully purchased ${this.make} ${this.model} car.`
//     }
// }

// const caruser1 = new Car("Maruti",2008)
// console.log(caruser1.purchase())


// // GENERICS
// function getArray<T>(items:T[]):T[]{
//     return new Array().concat(items);
//     // return items;
// }
// let numArray = getArray<number>([1,2,3,4,5])
// // console.log(numArray)

// let stringArray = getArray<string>(["one","two","three","four","five"])
// console.log(stringArray)

// let id:number = 5;
// id=6;
// console.log(id)



// function greet(name: string): string {
//   return `Hello, ${name}`;
// }

// console.log(greet("Adil"));

// const funAdd = (a: number, b: number): number => a + b;

// console.log(funAdd(10,20))

// for (let i = 0; i < 3; i++) {
//     console.log('outside settimeout '+i)
//   setTimeout(() => console.log('inside settimeout '+i), 100);
// }

const name = "Global";

const person = {
    name:"taha",
    greetNormal(){
        console.log(this);
        return `Hello, My name is ${this.name}`
    },
    greetArrow : () => {
        console.log(this);
        return `Hello, My name is ${this.name}`
    }
}


// const person2 = person.greetNormal.bind(person);
// console.log(person2())
// console.log(person.greetNormal())


// const testNormal = person.greetNormal.bind(person);
// console.log(testNormal())


console.log(person.greetArrow())