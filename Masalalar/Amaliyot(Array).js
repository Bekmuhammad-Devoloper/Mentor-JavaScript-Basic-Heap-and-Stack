//Array
//1-misol
const products = [

    { name: "Phone", price: 500 },

    { name: "Laptop", price: 1500 },

    { name: "Watch", price: 250 },

];
const sortProduct = products.sort((a, b) => a.price - b.price)
console.log(sortProduct);

//2-misol
const numbers = [1, 2, 3, 4, 5];
const reverseNum = numbers.reverse()

console.log(reverseNum);

//3-misol
const prices = [500, 200, 1500, 700];
const toSortPrice = prices.sort((a, b) => a - b)
console.log(toSortPrice);

//4-misol
const products01 = [

    { name: "Game", ageLimit: 16 },

    { name: "Movie", ageLimit: 18 },

    { name: "Book", ageLimit: 12 }

];

const everyProducts01 = products01.every(product => product.ageLimit >= 18)
console.log(everyProducts01);

//5-misol
const products02 = [

    { name: "Game", ageLimit: 16 },

    { name: "Movie", ageLimit: 18 },

    { name: "Book", ageLimit: 12 }

];
const someProducts02=products02.some(product=>product.ageLimit>=18)
console.log(someProducts02);

//6-misol
const uniqueNumbers = new Set([1, 2, 3, 4]);
const newARR=Array.from(uniqueNumbers)

console.log(newARR);

//7-misol
const fruits = ["Apple", "Banana", "Cherry"];
const indexFruit=fruits.entries()

console.log([...indexFruit]);

//8-misol
const person = { name: "Ali", age: 25 };
const job = { title: "Developer", company: "TechCorp" };
const empolye={...person,job}

console.log(empolye);




