// // // // function sayHell() {
// // // //   console.log("Hello, World!");
// // // // }

// // // // sayHell();

// // // // const sayHell = () => {
// // // //   console.log("hello, world!");
// // // // };
// // // // sayHell();

// // // const add = (a, b) => {
// // //   return a + b;
// // // };
// // // console.log(add(5, 3));

// // // function addNumber() {
// // //   console.log(arguments);
// // // }

// // // addNumber(1, 2, 3);

// // // const addNumber = (arguments) => {
// // //   console.log(arguments);
// // // };

// // // addNumber(1, 2, 3);

// // // const adddnumber = (...arguments) => {
// // //   console.log(...arguments);
// // // };
// // // adddnumber(1, 2, 3, 4, 5);

// // // sayhay();
// // // function sayhay() {
// // //   console.log("hay");
// // // }

// // const obj = {
// //   value: 20,
// //   myfunction: function () {
// //     console.log("value is " + this.value);
// //     console.log(this);
// //   },
// // };
// // obj.myfunction();

// // const obj1 = {
// //   value: 20,
// //   myfunction1: () => {
// //     console.log("value is " + this.value);
// //     console.log(this);
// //   },
// // };
// // obj1.myfunction1();

// const student = ["John", "Doe", "Jane"];
// // student.reverse();
// // // console.log(student);
// // student.forEach((name, index) => {
// //   console.log(`Name: ${name}, Index: ${index}`);
// // });

// function print(n) {
//   console.log(n);
// }

// student.forEach(print);
// student.forEach((val) => console.log(val));
// student.map((val) => console.log(val));

const num = [1, 2, 3, 4, 5, 40, 50];
// function double(n) {
//   return n * 2;
// }
// // var newArr = num.forEach(double);
// var newArr = num.map(double);
// console.log(newArr);
let ans = num.find((nums) => nums === 4 * 10);
console.log(ans);
let a = num.findIndex((nums) => nums === 4 * 10);
console.log(a);
