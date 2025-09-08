//Shellow Copy
//1-misol
const arr = [1, 2, 3, 4];
const arrCopied = [...arr]

console.log(arrCopied);

//2-misol
const obj = { a: 1, b: 2, c: 3 };
const objCopied = Object.assign({}, obj)

console.log(objCopied);

//3-misol
const person = { name: "Ali", age: 25 };
const personCopied = { ...person }

console.log(personCopied);

//4-misol
const user = { name: "Bek", address: { city: "Toshkent" } };
const copiedUser = { ...user }
copiedUser.address.city = "Samarqand";

console.log(user.address.city);
console.log(copiedUser);

//5-misol
const products = [

    { id: 1, name: "Telefon", price: 500 },

    { id: 2, name: "Laptop", price: 1000 },

];
const copiedProducts = [...products]
copiedProducts[0].price = 600;
console.log(products[0].price);
console.log(copiedProducts);


//--------------------------------------------------------------------------------------------------------------------
//Deep Copy
//1-misol 
const student = {
    name: "Bek",
    subjects: ["Math", "Physics", "Chemistry"],
    address: { city: "Toshkent", country: "Uzbekistan" },
};

const deepCopy = structuredClone(student);

deepCopy.address.city = "Samarkand";
console.log(deepCopy);

console.log(student.address.city);

//2-misol
const products0 = [

    { name: "Laptop", price: 1000, specs: { processor: "Intel i7", ram: "16GB" } },

    { name: "Phone", price: 500, specs: { processor: "Snapdragon", ram: "8GB" } }

];
const deepCopyProduct = JSON.parse(JSON.stringify(products0));
deepCopyProduct[0].specs.ram = '32GB'
console.log(deepCopyProduct);

//3-misol
const user0 = {
    id: 1,
    name: "Ali",
    preferences: {
        theme: "dark",
        language: "uzbek"
    }
};
const deepCopyUser=structuredClone(user0)
deepCopyUser.preferences.language='English'
console.log(user0);

//4-misol
const students = [

    { name: "Anvar", grades: { math: 90, physics: 85 } },
    
    { name: "Zarina", grades: { math: 95, physics: 90 } }
    
    ];
const deepCopyStudents=JSON.parse(JSON.stringify(students))
deepCopyStudents[0].name='Ali'
console.log(students);
console.log(deepCopyStudents);
