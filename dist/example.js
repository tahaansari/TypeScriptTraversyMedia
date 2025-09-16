class Human {
	constructor(name,age){
		this.name = name;
		this.age = age;
	}
	greet(para1){
		console.log(`my name is ${this.name} and my age is ${this.age} ${para1}`)
	}
}

const taha = new Human("taha",33);
taha.greet("hello");

class Animal{
	constructor(name){
		this.name = name
	}
	makesound(){
		console.log(`${this.name} make sound`)
	}
}

class Dog extends Animal{
	hellomakesound(){
		console.log(`${this.name} barks`)
	}
}

const dog = new Dog("tommy");
dog.makesound();
