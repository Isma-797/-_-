// class User {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// let user = new User("Иван", 26);
// let user2 = new User("Maga", 27);
// let user3 = new User("Alex", 25);
// console.log(user);
// console.log(user2);
// console.log(user3);


// class Car {
//     constructor(marka, model,year, color) {
//         this.marka = marka;
//         this.model = model;
//         this.year = year;
//         this.color = color;
//     }
// }

// let car = new Car("AMG", "s500",2020, "black");
// let car2 = new Car("BMW", "f90",2021, "black");
// let car3 = new Car("Lada", "FL",2023, "black");
// let car4 = new Car("AUDI", "a6",2025, "black");
// console.log(car);
// console.log(car2);
// console.log(car3);
// console.log(car4);



// class User {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     getName() {
//         return this.name;
//     }
// }

// let user = new User("Иван", 26);
// console.log(user.getName());

// let user2 = new User("Maga", 27);
// let user3 = new User("Alex", 25);
// console.log(user);
// console.log(user2);
// console.log(user3);


class Car {
    constructor(marka, model,year, color) {
        this.marka = marka;
        this.model = model;
        this.year = year;
        this.color = color;
    }
    getMarka(){
        return this.marka
    }

    getModel(){
        return this.model
    }

    getInfo(){
        return (this.marka,this.model,this.year,this.color)
    }
    
}

let car = new Car("AMG", "s500",2020, "black");
console.log(car.getMarka());


let car2 = new Car("BMW", "f90",2021, "black");
let car3 = new Car("Lada", "FL",2023, "black");
let car4 = new Car("AUDI", "a6",2025, "black");
console.log(car.getInfo());

console.log(car);
console.log(car2);
console.log(car3);
console.log(car4);




