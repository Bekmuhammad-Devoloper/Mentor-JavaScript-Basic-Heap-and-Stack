//Shallow copy
//1-misol
const numbers = [1, 2, 3, 4, 5];
const copiedNumbers = [...numbers]

console.log(copiedNumbers);

//2-misol
const person = {

    name: "Ali",

    age: 25,

    address: { city: "Toshkent", country: "Uzbekistan" }

};
const copiedPerson = Object.assign({}, person)
console.log(copiedPerson);

//3-misol
const students = [

    { name: "Ali", grade: 85 },

    { name: "Zarina", grade: 95 }

];
const copiedStudents = [...students]

console.log(copiedStudents);

//---------------------------------------------------------
//Deep copy 
//1-misol
const number = [1, 2, 3, 4, 5];
const copiedNumber = structuredClone(number)
copiedNumber.push(1, 2, 3, 4)

console.log(number);
console.log(copiedNumber);

//2-misol
const person01 = {

    name: "Ali",

    age: 25,

    address: { city: "Toshkent", country: "Uzbekistan" }

};

const copiedPerson01 = JSON.parse(JSON.stringify(person01))
copiedPerson01.name = 'Bek'

console.log(person01);
console.log(copiedPerson01);

//3-misol
const student02 = [

    { name: "Ali", grade: 85 },

    { name: "Zarina", grade: 95 }

];
const copiedStudent02 = structuredClone(student02)
copiedStudent02[0].grade = 0
console.log(student02);
console.log(copiedStudent02);

//4-misol
const company = {

    name: "TechCorp",

    employees: [

        { name: "Ali", role: "Developer" },

        { name: "Zarina", role: "Manager" }

    ]

};
const copiedCompany = structuredClone(company)
copiedCompany.employees[0].name = 'Bekmuhammad'

console.log(copiedCompany);
console.log(company);

//Array Methods
//1-misol
const students0 = [

    { name: "Ali", grade: 85 },

    { name: "Zarina", grade: 95 },

    { name: "Anvar", grade: 78 },

];
const studentGrade = students0.sort((a, b) => b.grade - a.grade)
console.log(students0);

//2-misol
const months = ["January", "February", "March", "April", "May"];
const reverseMounth = months.reverse()

console.log(reverseMounth);

//3-misol
const students1 = [

    { name: "Ali", readyForExam: true },

    { name: "Zarina", readyForExam: true },

    { name: "Anvar", readyForExam: false }

];

const everyStudents = students1.every(student => student.readyForExam === true)
console.log(everyStudents);

//4-misol
const students2 = [

    { name: "Ali", readyForExam: true },

    { name: "Zarina", readyForExam: false },

    { name: "Anvar", readyForExam: false }

];

const someStudents = students2.some(student => student.readyForExam === true)
console.log(someStudents);

//5-misol
const name = "Ali";
const nameArray = Array.from(name)

console.log(nameArray);

//6-misol
const students3 = [

    { name: "Ali", grade: 85 },

    { name: "Zarina", grade: 95 },

    { name: "Anvar", grade: 78 }

];
const st=students3.entries()
console.log(...st);

//7-misol
const numberss= [1, 2, 3, 4];
const copiedNumber01=[...numberss]

console.log(copiedNumber01);


