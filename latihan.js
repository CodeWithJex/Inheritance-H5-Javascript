// Part 1
// class Animal {
//     constructor(name) {
//         this.name = name;
//     }

//     speak() {
//         console.log(`${this.name} Bersuara.`);
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log(`${this.name} mengonggong.`);
//     }
// }

// class Bird extends Animal {
//     fly() {
//         console.log(`${this.name} Sedang Terbang`);
//     }
// }

// const animal = new Animal("M.Sumbul The Cat");
// animal.speak();

// const dog = new Dog("Helly");
// dog.bark();

// const bird = new Bird("Floppy");
// bird.fly();

// Part 2
// class Employee {
//     constructor(name, position, salary) {
//         this.name = name;
//         this.position = position;
//         this.salary = salary;
//     }
// }

// class Manager extends Employee {
//     constructor(name, position, salary, departement) {
//         super(name, position, salary);
//         this.departement = departement;
//     }

//     leads() {
//         console.log(`${this.name} memimpin department ${this.departement}`);
//     }
// }

// const manager = new Manager("John", "IT Infrastructure", "50.000 dollar","Kesehatan");
// manager.leads();
